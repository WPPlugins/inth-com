import type {
	ConsentCategory,
	ConsentRequirement,
	FieldValue,
	FieldValues,
	IntegrationDraft,
	IntegrationField,
	SavedIntegration,
	Vendor,
} from './types';

export type CategoryLabels = Record<ConsentCategory, string>;

/** Google tag IDs decide the category: G- is analytics, anything else marketing */
export function vendorRequirement(
	vendor: Vendor,
	values: FieldValues
): ConsentRequirement | 'either' {
	if (vendor.key !== 'gtag') return vendor.category;
	const id = String(values.id ?? '')
		.trim()
		.toUpperCase();
	if (!id) return 'either';
	return id.startsWith('G-') ? 'analytics' : 'marketing';
}

export function categoryLabel(
	requirement: ConsentRequirement | 'either',
	labels: CategoryLabels & { either: string; and: string }
) {
	if (requirement === 'either') return labels.either;
	if (requirement instanceof Object)
		return requirement.and.map((category) => labels[category]).join(labels.and);
	return labels[requirement];
}

export function fieldDefault(field: IntegrationField): FieldValue {
	if (field.defaultValue !== undefined) return field.defaultValue;
	return field.kind === 'toggle' ? false : '';
}

/** Saved values, then a rejected draft, fill the editor before field defaults */
export function initialValues(
	vendor: Vendor,
	saved: SavedIntegration | undefined,
	draft: IntegrationDraft | null
): FieldValues {
	const source =
		draft?.vendor === vendor.key ? draft.values : (saved?.values ?? {});
	return Object.fromEntries(
		vendor.fields.map((field) => [
			field.name,
			source[field.name] ?? fieldDefault(field),
		])
	);
}

export function normalizeText(field: IntegrationField, value: string) {
	const trimmed = value.trim();
	return field.uppercase ? trimmed.toUpperCase() : trimmed;
}

function isHttpsUrl(value: string) {
	try {
		const url = new URL(value);
		return url.protocol === 'https:' && !url.username && !url.password;
	} catch {
		return false;
	}
}

/** The same checks the server runs, so most mistakes show before a reload */
export function validateField(
	field: IntegrationField,
	value: FieldValue
): string {
	if (field.kind !== 'text') return '';
	const text = normalizeText(field, String(value));
	if (!text) {
		return field.required === false
			? ''
			: (field.emptyError ?? 'Enter a value.');
	}
	const formatError = field.formatError ?? 'Check this value.';
	if (text.length > (field.maxLength ?? 512)) return formatError;
	if (
		field.htmlPattern &&
		!new RegExp(`^(?:${field.htmlPattern})$`, 'u').test(text)
	)
		return formatError;
	if (field.format === 'url' && !isHttpsUrl(text)) return formatError;
	return '';
}

/** A new tool, or a changed ID or region, must confirm the old install is gone */
export function needsConfirmation(
	vendor: Vendor,
	values: FieldValues,
	saved: SavedIntegration | undefined
) {
	if (!saved) return true;
	return vendor.fields.some((field) => {
		if (!field.identifies) return false;
		const current =
			field.kind === 'text'
				? normalizeText(field, String(values[field.name] ?? ''))
				: String(values[field.name] ?? '');
		return current !== String(saved.values[field.name] ?? '');
	});
}

/** Text the integration row shows for its IDs and chosen options */
export function summarize(vendor: Vendor, values: FieldValues) {
	const parts: string[] = [];
	for (const field of vendor.fields) {
		const value = values[field.name];
		if (
			value === undefined ||
			value === true ||
			value === false ||
			value === ''
		)
			continue;
		if (field.kind === 'text' && field.identifies) parts.push(value);
		if (field.kind === 'choice') {
			parts.push(
				field.options?.find((option) => option.value === value)?.label ?? value
			);
		}
	}
	return parts.join(' · ');
}

export type StatusTone = 'on' | 'off' | 'waiting' | 'paused';

/** A moved site pauses every tool until it reconnects, whatever its switch says */
export function integrationTone(
	integration: SavedIntegration,
	bannerEnabled: boolean,
	siteChanged = false
): StatusTone {
	if (!integration.enabled) return 'off';
	if (siteChanged) return 'paused';
	return bannerEnabled ? 'on' : 'waiting';
}

/** Case-insensitive match on the tool name, description and category */
export function filterVendors(
	vendors: Vendor[],
	query: string,
	describe: (vendor: Vendor) => string
) {
	const needle = query.trim().toLocaleLowerCase();
	if (!needle) return vendors;
	return vendors.filter((vendor) =>
		`${vendor.label} ${describe(vendor)}`.toLocaleLowerCase().includes(needle)
	);
}

/** Hidden form inputs carry every value, so WordPress receives native POST data */
export function submittedValues(vendor: Vendor, values: FieldValues) {
	const entries: [string, string][] = [];
	for (const field of vendor.fields) {
		const value = values[field.name];
		if (field.kind === 'toggle') {
			if (value === true) entries.push([`values[${field.name}]`, '1']);
			continue;
		}
		const text = String(value ?? '');
		entries.push([
			`values[${field.name}]`,
			field.kind === 'text' ? normalizeText(field, text) : text,
		]);
	}
	return entries;
}

/** Field errors, plus the confirmation error when the old install is not confirmed */
export function editorErrors(
	vendor: Vendor,
	values: FieldValues,
	confirmationError: string
) {
	const errors: Record<string, string> = {};
	for (const field of vendor.fields) {
		const message = validateField(field, values[field.name] ?? '');
		if (message) errors[field.name] = message;
	}
	if (confirmationError) errors.tracker_confirmed = confirmationError;
	return errors;
}

/** Every hidden input the save form posts to admin-post.php */
export function editorFields(
	vendor: Vendor,
	values: FieldValues,
	enabled: boolean,
	confirmed: boolean
): [string, string][] {
	const fields: [string, string][] = [
		['vendor', vendor.key],
		...submittedValues(vendor, values),
	];
	if (enabled) fields.push(['enabled', '1']);
	if (confirmed) fields.push(['tracker_confirmed', '1']);
	return fields;
}
