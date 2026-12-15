import {
	connectInthGlobal,
	type InthBrowserClient,
	type InthGlobalHost,
} from '@inth/plugin-runtime/browser';
import type {
	ConsentKernel,
	ConsentSnapshot,
	ConsentState,
	OptionalConsentCategory,
	Script,
	ScriptCallbackInfo,
} from '@inth/sdk/engine';
import { createClearOnRevocation } from '@inth/sdk/modules/clear-on-revocation';
import { createScriptLoader } from '@inth/sdk/modules/script-loader';
import {
	integrationCatalogue,
	integrationFactories,
	integrationRequirement,
} from './catalogue';
import type {
	ConsentCategory,
	ConsentRequirement,
	IntegrationDefinition,
	IntegrationValues,
} from './catalogue/types';
import {
	nextWordPressExpiry,
	permitsRequirement,
	wordPressPermissions,
} from './consent-permission';

type ConsentClientWithKernel = InthBrowserClient<ConsentSnapshot> & {
	readonly kernel: ConsentKernel;
	readonly isVendorAllowed?: (vendorId: string) => boolean;
};

declare global {
	interface Window extends InthGlobalHost<ConsentSnapshot> {
		inthConsentIntegrations?: IntegrationSettings[];
		inthConsentIntegrationsStarted?: boolean;
		[key: `ga-disable-${string}`]: boolean;
	}
}

type IntegrationSettings = {
	vendor: string;
	enabled: boolean;
	values: IntegrationValues;
};

type Integration = {
	category: ConsentRequirement;
	cleanup: IntegrationDefinition['cleanup'];
	measurementId?: string;
	script: Script;
};

function integration({
	vendor,
	values,
}: IntegrationSettings): Integration | undefined {
	const definition = integrationCatalogue.find((entry) => entry.key === vendor);
	const factory = Object.entries(integrationFactories).find(
		([key]) => key === vendor
	)?.[1];
	if (!definition || !factory) return;
	const entry: Integration = {
		category: integrationRequirement(definition, values),
		cleanup: definition.cleanup,
		script: factory(values),
	};
	if (vendor === 'gtag') entry.measurementId = String(values.id);
	return entry;
}

function matchesStorage(pattern: string, name: string): boolean {
	return pattern.endsWith('*')
		? name.startsWith(pattern.slice(0, -1))
		: name === pattern;
}

function storageNames(
	storage: 'cookies' | 'localStorage' | 'sessionStorage'
): string[] {
	try {
		if (storage === 'cookies')
			return document.cookie.split(';').flatMap((cookie) => {
				const separator = cookie.indexOf('=');
				return separator < 0 ? [] : [cookie.slice(0, separator).trim()];
			});
		const source = window[storage];
		return Array.from({ length: source.length }, (_, index) =>
			source.key(index)
		).filter((name): name is string => name !== null);
	} catch {
		// Storage can be unavailable in a restricted browser context
		return [];
	}
}

function permitsIntegration(
	entry: Integration,
	client: ConsentClientWithKernel,
	snapshot: ConsentSnapshot,
	permissions: ConsentState
): boolean {
	if (!permitsRequirement(entry.category, permissions)) return false;
	// Under Contract 2, also enforce the live SDK's named service gate so a
	// category grant cannot admit a vendor whose service gate is closed
	if (snapshot.contract === 2 && client.isVendorAllowed) {
		const service = entry.script.service ?? entry.script.vendor;
		if (service && !client.isVendorAllowed(service)) return false;
	}
	return true;
}

function clearIntegrationStorage(
	kernel: ConsentKernel,
	client: ConsentClientWithKernel,
	snapshot: ConsentSnapshot,
	entries: Integration[],
	permissions: ConsentState
) {
	const allowed = entries.filter((entry) =>
		permitsIntegration(entry, client, snapshot, permissions)
	);
	const config: Partial<
		Record<OptionalConsentCategory, IntegrationDefinition['cleanup']>
	> = {};
	for (const entry of entries) {
		if (permitsIntegration(entry, client, snapshot, permissions)) continue;
		const targets: IntegrationDefinition['cleanup'] = {};
		for (const storage of [
			'cookies',
			'localStorage',
			'sessionStorage',
		] as const) {
			const protectedPatterns = allowed.flatMap(
				(owner) => owner.cleanup[storage] ?? []
			);
			const protectedName = (name: string) =>
				protectedPatterns.some((pattern) => matchesStorage(pattern, name));
			targets[storage] = (entry.cleanup[storage] ?? []).flatMap((pattern) =>
				pattern.endsWith('*')
					? storageNames(storage).filter(
							(name) => matchesStorage(pattern, name) && !protectedName(name)
						)
					: protectedName(pattern)
						? []
						: [pattern]
			);
		}
		let categories: ConsentCategory[];
		switch (entry.category) {
			case 'necessary':
			case 'analytics':
			case 'marketing':
			case 'functionality':
			case 'experience':
				categories = [entry.category];
				break;
			default:
				categories = entry.category.and;
		}
		for (const category of categories) {
			if (category === 'necessary') continue;
			const current = (config[category] ??= {});
			for (const storage of [
				'cookies',
				'localStorage',
				'sessionStorage',
			] as const) {
				current[storage] = [
					...(current[storage] ?? []),
					...(targets[storage] ?? []),
				];
			}
		}
	}
	const deniedCategories = Object.keys(config);
	if (deniedCategories.length === 0) return;
	// Clear every unguarded storage target belonging to denied integrations,
	// including vendors denied by a Contract-2 service gate while their parent
	// category remains granted for other tools
	const cleanupPermissions = { ...permissions };
	for (const category of deniedCategories) {
		if (
			category === 'analytics' ||
			category === 'marketing' ||
			category === 'functionality' ||
			category === 'experience'
		) {
			cleanupPermissions[category] = false;
		}
	}
	const cleanupKernel: ConsentKernel = {
		...kernel,
		getSnapshot: () => ({
			...kernel.getSnapshot(),
			contract: undefined,
			nextDeadline: null,
			effectivePermissions: cleanupPermissions,
		}),
	};
	// Inth owns cookie scopes, protected consent records and deletion failures
	createClearOnRevocation({ kernel: cleanupKernel, config }).dispose();
}

function callbackInfo(
	info: ScriptCallbackInfo,
	entry: Integration,
	client: ConsentClientWithKernel
): ScriptCallbackInfo {
	const snapshot = client.getSnapshot();
	const consents = wordPressPermissions(snapshot);
	const result = {
		...info,
		consents,
		hasConsent:
			info.hasConsent && permitsIntegration(entry, client, snapshot, consents),
	};
	// Helpers use these non-enumerable readers to recheck pending downloads
	for (const key of [
		'registration',
		'replacing',
		'afterReplacement',
	] as const) {
		const descriptor = Object.getOwnPropertyDescriptor(info, key);
		if (descriptor) Object.defineProperty(result, key, descriptor);
	}
	const currentConsent = info.getCurrentConsent;
	if (currentConsent) {
		Object.defineProperty(result, 'getCurrentConsent', {
			value: () => callbackInfo(currentConsent(), entry, client),
		});
	}
	return result;
}

function explicitCallbacks(
	entry: Integration,
	client: ConsentClientWithKernel
): Script {
	const result = {
		...entry.script,
		attributes: {
			...entry.script.attributes,
			'data-no-optimize': '1',
			'data-noptimize': '1',
			'data-cfasync': 'false',
		},
	};
	for (const name of [
		'onBeforeLoad',
		'onLoad',
		'onConsentChange',
		'onDispose',
		'onError',
	] as const) {
		const callback = entry.script[name];
		if (callback) {
			result[name] = (info) => callback(callbackInfo(info, entry, client));
		}
	}
	return result;
}

function explicitSnapshot(snapshot: ConsentSnapshot): ConsentSnapshot {
	return {
		...snapshot,
		contract: undefined,
		nextDeadline: null,
		effectivePermissions: wordPressPermissions(snapshot),
	};
}

function wordPressLoaderKernel(kernel: ConsentKernel): ConsentKernel {
	return {
		...kernel,
		getSnapshot: () => explicitSnapshot(kernel.getSnapshot()),
		subscribe: (listener) =>
			kernel.subscribe((snapshot) => listener(explicitSnapshot(snapshot))),
	};
}

const MAX_TIMEOUT_MS = 2_147_483_647;

function start(
	client: ConsentClientWithKernel,
	entries: Integration[],
	nonce: string
) {
	const configured = entries.map((entry) => ({
		...entry,
		script: explicitCallbacks(entry, client),
	}));
	// integrations.js bundles its own script loader separate from inth.js; we
	// pass wordPressLoaderKernel here while permitsIntegration() enforces both
	// WordPress's explicit-grant check and inth.js's live Contract-2 service gate
	const loaderKernel = wordPressLoaderKernel(client.kernel);
	const loader = createScriptLoader({
		kernel: loaderKernel,
		scripts: [],
		nonce,
	});
	let active: Integration[] = [];
	let expiryTimer: number | null = null;
	const clearExpiryTimer = () => {
		if (expiryTimer !== null) {
			window.clearTimeout?.(expiryTimer);
			expiryTimer = null;
		}
	};
	const reconcile = (snapshot: ConsentSnapshot, now: number) => {
		const permissions = wordPressPermissions(snapshot, now);
		for (const entry of configured) {
			if (entry.measurementId) {
				window[`ga-disable-${entry.measurementId}`] = !permitsIntegration(
					entry,
					client,
					snapshot,
					permissions
				);
			}
		}
		const next = configured.filter((entry) =>
			permitsIntegration(entry, client, snapshot, permissions)
		);
		if (
			active.length === next.length &&
			active.every((entry, index) => entry === next[index])
		)
			return;
		const expired = active.filter(
			(entry) =>
				!permitsIntegration(entry, client, snapshot, permissions) &&
				permitsRequirement(entry.category, snapshot.effectivePermissions)
		);
		for (const entry of expired) {
			entry.script.onConsentChange?.({
				id: entry.script.id,
				elementId: '',
				hasConsent: false,
				consents: permissions,
			});
		}
		active = next;
		loader.updateScripts(next.map((entry) => entry.script));
		// Native withdrawal reloads after persisting. Expired explicit grants can
		// still be effectively allowed under opt-out policies and need this reload
		if (expired.length > 0) window.location.reload();
	};
	let lastCleanupPermissions = '';
	const update = (snapshot: ConsentSnapshot) => {
		clearExpiryTimer();
		// Capture one timestamp so permission evaluation and deadline scheduling
		// cannot straddle the expiry millisecond boundary
		const now = Date.now();
		reconcile(snapshot, now);
		const deadline = nextWordPressExpiry(snapshot, now);
		if (deadline !== null) {
			const delay = Math.min(Math.max(1, deadline - now), MAX_TIMEOUT_MS);
			expiryTimer =
				window.setTimeout?.(() => {
					expiryTimer = null;
					update(client.getSnapshot());
				}, delay) ?? null;
		}
		if (
			snapshot.policyPending ||
			snapshot.userConsentPending === true ||
			snapshot.session?.held === true
		) {
			return;
		}
		const permissions = wordPressPermissions(snapshot, now);
		const allowedKeys = configured
			.filter((entry) =>
				permitsIntegration(entry, client, snapshot, permissions)
			)
			.map((entry) => entry.script.id);
		const signature = JSON.stringify([
			permissions,
			snapshot.effectivePermissions,
			allowedKeys,
		]);
		if (signature === lastCleanupPermissions) return;
		lastCleanupPermissions = signature;
		// Single-pass cleanup against WordPress's explicit-grant snapshot
		clearIntegrationStorage(
			loaderKernel,
			client,
			snapshot,
			configured,
			permissions
		);
	};
	client.subscribe(update);
	update(client.getSnapshot());
}

/** Starts the integrations once, when WordPress runs this script in the page */
function boot() {
	if (window.inthConsentIntegrationsStarted) return;
	window.inthConsentIntegrationsStarted = true;
	const seen = new Set<string>();
	const entries = (window.inthConsentIntegrations ?? []).flatMap((settings) => {
		if (!settings.enabled || seen.has(settings.vendor)) return [];
		seen.add(settings.vendor);
		const entry = integration(settings);
		return entry ? [entry] : [];
	});
	// The SDK calls onInit only after the first successful policy response
	// Start disabled even if initialization fails or the engine never loads
	for (const entry of entries) {
		if (entry.measurementId) window[`ga-disable-${entry.measurementId}`] = true;
	}
	const nonce =
		document.currentScript instanceof HTMLScriptElement
			? document.currentScript.nonce
			: '';
	connectInthGlobal<ConsentSnapshot>({
		host: window,
		config: {
			scripts: [],
			vendors: entries.map(({ script, category }) => ({
				id: script.vendor,
				category,
				...script.vendorDetails,
			})),
		},
		onInit: (client) => {
			if ('kernel' in client) {
				// SAFETY: inth.js passes the full ConsentClient carrying `kernel` to `onInit` listeners
				start(client as ConsentClientWithKernel, entries, nonce);
			}
		},
	});
}

boot();
