import {
	evaluateConsentRecord,
	type ConsentSnapshot,
	type ConsentState,
	type OptionalConsentCategory,
} from '@inth/sdk/engine';
import type { ConsentRequirement } from './catalogue/types';

const ISO_DURATION =
	/^P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?(?:T(?=\d)(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/u;

function daysInUtcMonth(year: number, monthIndex: number): number {
	return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
}

/**
 * Add an ISO-8601 period to a UTC epoch millisecond timestamp using calendar
 * arithmetic matching `@inth/policies/period` (years and months added first
 * with month-end clamping, e.g. Jan 31 + P1M = Feb 28/29, then weeks/days/time)
 */
export function addIsoDurationUtc(
	startMs: number,
	duration: string
): number | null {
	const match = ISO_DURATION.exec(duration);
	if (!match) return null;
	const [, years, months, weeks, days, hours, minutes, seconds] = match;
	if (!years && !months && !weeks && !days && !hours && !minutes && !seconds) {
		return null;
	}
	const start = new Date(startMs);
	if (Number.isNaN(start.getTime())) return null;

	const totalMonths =
		start.getUTCFullYear() * 12 +
		start.getUTCMonth() +
		Number(years ?? 0) * 12 +
		Number(months ?? 0);
	if (!Number.isSafeInteger(totalMonths)) return null;
	const targetYear = Math.floor(totalMonths / 12);
	const targetMonth = totalMonths - targetYear * 12;
	const targetDay = Math.min(
		start.getUTCDate(),
		daysInUtcMonth(targetYear, targetMonth)
	);

	const clamped = Date.UTC(
		targetYear,
		targetMonth,
		targetDay,
		start.getUTCHours(),
		start.getUTCMinutes(),
		start.getUTCSeconds(),
		start.getUTCMilliseconds()
	);
	const extraMs =
		((Number(weeks ?? 0) * 7 + Number(days ?? 0)) * 86_400 +
			Number(hours ?? 0) * 3_600 +
			Number(minutes ?? 0) * 60 +
			Number(seconds ?? 0)) *
		1_000;
	const result = clamped + extraMs;
	return Number.isFinite(result) ? result : null;
}

type RuntimePolicyWithSettings = NonNullable<ConsentSnapshot['policy']> & {
	readonly settings?: {
		readonly consentMax?: readonly string[];
		readonly invalidateGrantsBefore?: Readonly<Record<string, string>>;
	};
};

function earliestConsentMaxDeadline(
	snapshot: ConsentSnapshot,
	confirmedAt: number
): number | null {
	const policy: RuntimePolicyWithSettings | null | undefined = snapshot.policy;
	const durations = policy?.settings?.consentMax;
	if (!durations || durations.length === 0) return null;
	let earliest: number | null = null;
	for (const duration of durations) {
		const deadline = addIsoDurationUtc(confirmedAt, duration);
		if (
			deadline !== null &&
			Number.isFinite(deadline) &&
			(earliest === null || deadline < earliest)
		) {
			earliest = deadline;
		}
	}
	return earliest;
}

function invalidatedBeforeMs(
	snapshot: ConsentSnapshot,
	category: OptionalConsentCategory
): number | null {
	const policy: RuntimePolicyWithSettings | null | undefined = snapshot.policy;
	const raw = policy?.settings?.invalidateGrantsBefore?.[category];
	if (!raw) return null;
	const parsed = Date.parse(raw);
	return Number.isFinite(parsed) ? parsed : null;
}

export function permitsRequirement(
	requirement: ConsentRequirement,
	permissions: ConsentState
): boolean {
	switch (requirement) {
		case 'necessary':
		case 'analytics':
		case 'marketing':
		case 'functionality':
		case 'experience':
			return Boolean(permissions[requirement]);
		default:
			return requirement.and.every((category) => permissions[category]);
	}
}

const OPTIONAL_CATEGORIES: readonly OptionalConsentCategory[] = [
	'analytics',
	'marketing',
	'functionality',
	'experience',
];

/**
 * Earliest future timestamp when any active explicit optional-category grant
 * expires, so open tabs under opt-out policies reevaluate on time without
 * waiting for an SDK snapshot update
 */
export function nextWordPressExpiry(
	snapshot: ConsentSnapshot,
	now = Date.now()
): number | null {
	let earliest: number | null = null;
	const consider = (candidate: number | null | undefined) => {
		if (
			candidate !== null &&
			candidate !== undefined &&
			Number.isFinite(candidate) &&
			candidate > now &&
			(earliest === null || candidate < earliest)
		) {
			earliest = candidate;
		}
	};
	for (const category of OPTIONAL_CATEGORIES) {
		const decision = snapshot.explicitChoice?.categories[category];
		if (!decision || decision.value !== true) continue;
		consider(decision.expiresAt);
		if (snapshot.contract === 2) {
			consider(earliestConsentMaxDeadline(snapshot, decision.confirmedAt));
		} else if (snapshot.resolution.status === 'matched') {
			const choiceMs = snapshot.resolution.policy.validity?.choiceMs;
			if (choiceMs !== undefined && Number.isFinite(choiceMs)) {
				consider(decision.confirmedAt + choiceMs);
			}
		}
	}
	return earliest;
}

/** WordPress requires an explicit, current grant even under opt-out policies */
export function wordPressPermissions(
	snapshot: ConsentSnapshot,
	now = Date.now()
): ConsentState {
	const result = { ...snapshot.effectivePermissions };
	if (snapshot.contract === 2) {
		for (const category of OPTIONAL_CATEGORIES) {
			const decision = snapshot.explicitChoice?.categories[category];
			const cutoff = invalidatedBeforeMs(snapshot, category);
			const deadline =
				decision !== undefined
					? earliestConsentMaxDeadline(snapshot, decision.confirmedAt)
					: null;
			const expired =
				decision !== undefined &&
				((decision.expiresAt !== undefined && now >= decision.expiresAt) ||
					(cutoff !== null && decision.confirmedAt <= cutoff) ||
					(deadline !== null && now >= deadline));
			result[category] =
				!snapshot.policyPending &&
				Boolean(snapshot.effectivePermissions[category]) &&
				decision?.value === true &&
				!expired;
		}
		return result;
	}
	const evaluation = evaluateConsentRecord({
		policy: snapshot.evaluationPolicy,
		choice: snapshot.explicitChoice,
		noticeDismissal: snapshot.noticeDismissal,
		optOut: snapshot.optOut,
		gpc: snapshot.privacySignals.gpc.active,
		now,
	});
	for (const category of OPTIONAL_CATEGORIES) {
		result[category] =
			!snapshot.policyPending &&
			Boolean(snapshot.effectivePermissions[category]) &&
			evaluation.categories[category].permitted &&
			evaluation.categories[category].source === 'grant';
	}
	return result;
}
