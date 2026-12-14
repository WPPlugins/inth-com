import {
	Button,
	CheckboxControl,
	Notice,
	RadioControl,
	SearchControl,
	TextControl,
	ToggleControl,
} from '@wordpress/components';
import { useEffect, useRef, useState } from '@wordpress/element';
import { __, _n, sprintf } from '@wordpress/i18n';
import type { FormEvent, KeyboardEvent } from 'react';
import {
	categoryLabel,
	filterVendors,
	initialValues,
	integrationTone,
	needsConfirmation,
	editorErrors,
	editorFields,
	normalizeText,
	summarize,
	validateField,
	vendorRequirement,
} from './model';
import {
	ActionForm,
	integrationStatusLabel,
	Panel,
	Status,
	useAdmin,
} from './shared';
import type {
	FieldValue,
	FieldValues,
	IntegrationDraft,
	IntegrationField,
	SavedIntegration,
	Vendor,
} from './types';

const coarsePointer = () => window.matchMedia('(pointer: coarse)').matches;

function categoryLabels() {
	return {
		necessary: __('Consent sync', 'inth-com'),
		analytics: __('Analytics', 'inth-com'),
		marketing: __('Marketing', 'inth-com'),
		functionality: __('Functionality', 'inth-com'),
		experience: __('Experience', 'inth-com'),
		either: __('Analytics or Marketing', 'inth-com'),
		and: __(' and ', 'inth-com'),
	};
}

function vendorCategory(vendor: Vendor, values: FieldValues = {}) {
	return categoryLabel(vendorRequirement(vendor, values), categoryLabels());
}

/** Keeps ?integration= and ?add-integration= in step with the open view */
function syncUrl(editing: string, picking: boolean) {
	const url = new URL(window.location.href);
	for (const key of [
		'integration',
		'add-integration',
		'add',
		'focus-integration',
	])
		url.searchParams.delete(key);
	if (editing) url.searchParams.set('integration', editing);
	else if (picking) url.searchParams.set('add-integration', '1');
	window.history.replaceState(window.history.state, '', url);
}

function focusById(id: string) {
	window.requestAnimationFrame(() => document.getElementById(id)?.focus());
}

function fieldId(vendor: Vendor, field: IntegrationField) {
	return `inth-field-${vendor.key}-${field.name}`;
}

function FieldControl({
	vendor,
	field,
	value,
	error,
	readOnly,
	onChange,
	onBlur,
}: {
	vendor: Vendor;
	field: IntegrationField;
	value: FieldValue;
	error: string;
	readOnly: boolean;
	onChange: (value: FieldValue) => void;
	onBlur: () => void;
}) {
	const id = fieldId(vendor, field);
	const errorText = error ? (
		<p id={`${id}-error`} className="inth-field-error" data-inth-error>
			{error}
		</p>
	) : null;
	if (field.kind === 'toggle') {
		return (
			<div className="inth-field">
				<ToggleControl
					__nextHasNoMarginBottom
					label={field.label}
					help={field.help}
					checked={value === true}
					disabled={readOnly}
					onChange={(checked: boolean) => onChange(checked)}
				/>
			</div>
		);
	}
	if (field.kind === 'choice') {
		return (
			<div className="inth-field">
				<RadioControl
					label={field.label}
					help={field.help}
					selected={String(value)}
					options={(field.options ?? []).map((option) => ({
						label: option.label,
						value: option.value,
					}))}
					disabled={readOnly}
					onChange={(next: string) => onChange(next)}
				/>
				{errorText}
			</div>
		);
	}
	return (
		<div className="inth-field">
			<TextControl
				__nextHasNoMarginBottom
				__next40pxDefaultSize
				id={id}
				label={field.label}
				help={field.help}
				value={String(value)}
				type={field.format === 'url' ? 'url' : 'text'}
				inputMode={field.format === 'integer' ? 'numeric' : undefined}
				placeholder={field.placeholder}
				required={field.required !== false}
				pattern={field.htmlPattern}
				maxLength={field.maxLength ?? 512}
				autoComplete="off"
				autoCapitalize="off"
				spellCheck={false}
				readOnly={readOnly}
				aria-invalid={error ? 'true' : 'false'}
				aria-describedby={`${error ? `${id}-error ` : ''}${id}__help`}
				onChange={(next: string) => onChange(next)}
				onBlur={onBlur}
			/>
			{errorText}
		</div>
	);
}

/** Labels for one editor; consent-sync tools like Zaraz use their own wording */
function editorCopy(vendor: Vendor, saved: boolean) {
	const sync = vendor.role === 'consent-sync';
	return {
		title: saved
			? /* translators: %s: Name of the integration */
				sprintf(__('Edit %s', 'inth-com'), vendor.label)
			: /* translators: %s: Name of the integration */
				sprintf(__('Add %s', 'inth-com'), vendor.label),
		load: sync
			? /* translators: %s: Name of the consent platform */
				sprintf(__('Sync choices with %s', 'inth-com'), vendor.label)
			: /* translators: %s: Name of the integration */
				sprintf(__('Load %s', 'inth-com'), vendor.label),
		loadHelp: sync
			? __(
					'Turn off to stop syncing choices. Your existing Zaraz installation still follows its own configuration.',
					'inth-com'
				)
			: __('Turn off to keep these settings without loading it.', 'inth-com'),
		confirmation: sync
			? __(
					'I mapped optional tools to their consent purposes and disabled automatic pageviews in my existing Zaraz installation.',
					'inth-com'
				)
			: /* translators: %s: Name of the integration */
				sprintf(
					__(
						'I removed any other %s code from my theme, plugins and tag manager.',
						'inth-com'
					),
					vendor.label
				),
		confirmationHelp: sync
			? __(
					'Keep Zaraz installed. This bridge forwards visitor choices to the purposes you configured there.',
					'inth-com'
				)
			: undefined,
		confirmationError: sync
			? __(
					'Confirm the purpose mapping and automatic pageview settings in Zaraz.',
					'inth-com'
				)
			: __('Confirm that you removed the other installation.', 'inth-com'),
	};
}

/** The "removed the old install" checkbox an editor asks for before saving */
function ConfirmationField({
	label,
	help,
	error,
	checked,
	disabled,
	onChange,
}: {
	label: string;
	help?: string;
	error: string;
	checked: boolean;
	disabled: boolean;
	onChange: (checked: boolean) => void;
}) {
	return (
		<div className="inth-field inth-confirmation">
			<CheckboxControl
				__nextHasNoMarginBottom
				label={label}
				checked={checked}
				disabled={disabled}
				required
				aria-invalid={error ? 'true' : 'false'}
				/* Our own help and error ids, so the description does not depend on how each WordPress version names its help element */
				aria-describedby={
					[help ? 'inth-confirm-help' : '', error ? 'inth-confirm-error' : '']
						.filter(Boolean)
						.join(' ') || undefined
				}
				onChange={onChange}
			/>
			{help && (
				<p id="inth-confirm-help" className="inth-help">
					{help}
				</p>
			)}
			{error && (
				<p id="inth-confirm-error" className="inth-field-error" data-inth-error>
					{error}
				</p>
			)}
		</div>
	);
}

function IntegrationEditor({
	vendor,
	saved,
	draft,
	onCancel,
}: {
	vendor: Vendor;
	saved?: SavedIntegration;
	draft: IntegrationDraft | null;
	onCancel: () => void;
}) {
	const ownDraft = draft?.vendor === vendor.key ? draft : null;
	const [values, setValues] = useState<FieldValues>(() =>
		initialValues(vendor, saved, ownDraft)
	);
	const [enabled, setEnabled] = useState(
		ownDraft ? ownDraft.enabled : (saved?.enabled ?? true)
	);
	const [confirmed, setConfirmed] = useState(false);
	const [errors, setErrors] = useState<Record<string, string>>(
		ownDraft?.errors ?? {}
	);
	const [submitting, setSubmitting] = useState(false);
	const formRef = useRef<HTMLFormElement>(null);
	const copy = editorCopy(vendor, Boolean(saved));
	const confirm = needsConfirmation(vendor, values, saved);

	useEffect(() => {
		const form = formRef.current;
		if (!form) return;
		const invalid = form.querySelector<HTMLElement>('[aria-invalid="true"]');
		const first = form.querySelector<HTMLElement>(
			'input[type="text"], input[type="url"]'
		);
		const target =
			invalid ??
			(coarsePointer()
				? document.getElementById(`inth-name-${vendor.key}`)
				: first);
		target?.focus();
	}, [vendor.key]);

	useEffect(() => {
		const onPageShow = (event: PageTransitionEvent) => {
			if (event.persisted && submitting) window.location.reload();
		};
		window.addEventListener('pageshow', onPageShow);
		return () => window.removeEventListener('pageshow', onPageShow);
	}, [submitting]);

	const setValue = (field: IntegrationField, value: FieldValue) => {
		setValues((current) => ({ ...current, [field.name]: value }));
		if (errors[field.name]) {
			setErrors((current) => ({
				...current,
				[field.name]: validateField(field, value),
			}));
		}
	};

	const blur = (field: IntegrationField) => {
		if (field.kind !== 'text') return;
		const value = normalizeText(field, String(values[field.name] ?? ''));
		setValues((current) => ({ ...current, [field.name]: value }));
		if (value)
			setErrors((current) => ({
				...current,
				[field.name]: validateField(field, value),
			}));
	};

	const submit = (event: FormEvent<HTMLFormElement>) => {
		if (submitting) {
			event.preventDefault();
			return;
		}
		const next = editorErrors(
			vendor,
			values,
			confirm && !confirmed ? copy.confirmationError : ''
		);
		setErrors(next);
		if (Object.keys(next).length) {
			event.preventDefault();
			window.requestAnimationFrame(() =>
				formRef.current
					?.querySelector<HTMLElement>('[aria-invalid="true"]')
					?.focus()
			);
			return;
		}
		setSubmitting(true);
	};

	const hidden = editorFields(vendor, values, enabled, confirm && confirmed);

	return (
		<div className="inth-editor">
			<ActionForm
				action="save_integration"
				label={copy.title}
				fields={hidden}
				onSubmit={submit}
				busy={submitting}
				noValidate
				formRef={formRef}
				className="inth-editor-form"
			>
				<p className="inth-help">{vendor.hint}</p>
				{errors.form && (
					<div role="alert">
						<Notice status="error" isDismissible={false}>
							{errors.form}
						</Notice>
					</div>
				)}
				{vendor.fields.map((field) => (
					<FieldControl
						key={field.name}
						vendor={vendor}
						field={field}
						value={values[field.name] ?? ''}
						error={errors[field.name] ?? ''}
						readOnly={submitting}
						onChange={(value) => setValue(field, value)}
						onBlur={() => blur(field)}
					/>
				))}
				<div className="inth-category">
					<p>
						<strong>{__('Consent category:', 'inth-com')}</strong>{' '}
						<span>{vendorCategory(vendor, values)}</span>
					</p>
					<p className="inth-help">{vendor.loadNote}</p>
				</div>
				<div className="inth-field">
					<ToggleControl
						__nextHasNoMarginBottom
						label={copy.load}
						help={copy.loadHelp}
						checked={enabled}
						disabled={submitting}
						onChange={setEnabled}
					/>
				</div>
				{confirm && (
					<ConfirmationField
						label={copy.confirmation}
						help={copy.confirmationHelp}
						error={errors.tracker_confirmed ?? ''}
						checked={confirmed}
						disabled={submitting}
						onChange={(checked) => {
							setConfirmed(checked);
							if (checked)
								setErrors((current) => ({
									...current,
									tracker_confirmed: '',
								}));
						}}
					/>
				)}
				<div className="inth-form-actions">
					<Button
						variant="primary"
						type="submit"
						disabled={submitting}
						accessibleWhenDisabled
						__next40pxDefaultSize
					>
						{submitting
							? __('Saving…', 'inth-com')
							: saved
								? __('Save changes', 'inth-com')
								: copy.title}
					</Button>
					<Button
						variant="secondary"
						disabled={submitting}
						onClick={onCancel}
						__next40pxDefaultSize
					>
						{__('Cancel', 'inth-com')}
					</Button>
				</div>
			</ActionForm>
			{saved && (
				<ActionForm
					action="remove_integration"
					fields={[['vendor', vendor.key]]}
					className="inth-remove-form"
				>
					<Button
						variant="link"
						isDestructive
						type="submit"
						disabled={submitting}
						aria-label={
							/* translators: %s: Name of the integration */
							sprintf(__('Remove %s', 'inth-com'), vendor.label)
						}
					>
						{__('Remove', 'inth-com')}
					</Button>
				</ActionForm>
			)}
		</div>
	);
}

function VendorPicker({
	vendors,
	configured,
	onChoose,
	onClose,
}: {
	vendors: Vendor[];
	configured: Set<string>;
	onChoose: (key: string) => void;
	onClose: () => void;
}) {
	const [query, setQuery] = useState('');
	const ref = useRef<HTMLDivElement>(null);
	const matches = filterVendors(
		vendors,
		query,
		(vendor) => `${vendor.hint} ${vendorCategory(vendor)}`
	);
	useEffect(() => {
		const target = coarsePointer()
			? document.getElementById('inth-picker-heading')
			: ref.current?.querySelector<HTMLElement>('input[type="search"]');
		target?.focus();
	}, []);
	const keydown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (event.key === 'Escape') {
			event.preventDefault();
			onClose();
			return;
		}
		if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
		const root = ref.current;
		if (!root) return;
		const search = root.querySelector<HTMLElement>('input[type="search"]');
		const tools = [
			...root.querySelectorAll<HTMLElement>(
				'[data-inth-tool]:not([aria-disabled="true"])'
			),
		];
		if (!tools.length) return;
		event.preventDefault();
		const index = tools.findIndex((tool) => tool === document.activeElement);
		if (event.key === 'ArrowDown')
			tools[Math.min(index + 1, tools.length - 1)]?.focus();
		else if (index <= 0) search?.focus();
		else tools[index - 1]?.focus();
	};
	return (
		<div
			ref={ref}
			className="inth-picker"
			role="group"
			aria-labelledby="inth-picker-heading"
			onKeyDown={keydown}
		>
			<h3 id="inth-picker-heading" tabIndex={-1}>
				{__('Add an integration', 'inth-com')}
			</h3>
			<SearchControl
				__nextHasNoMarginBottom
				label={__('Search tools', 'inth-com')}
				value={query}
				onChange={setQuery}
			/>
			<p className="inth-help" aria-live="polite" data-inth-count>
				{matches.length === 0
					? __(
							'No tools match your search. Try a different name or category.',
							'inth-com'
						)
					: sprintf(
							/* translators: %d: Number of tools matching the search */
							_n('%d tool', '%d tools', matches.length, 'inth-com'),
							matches.length
						)}
			</p>
			{matches.length > 0 && (
				<ul className="inth-tools" aria-label={__('Tools', 'inth-com')}>
					{matches.map((vendor) => {
						const added = configured.has(vendor.key);
						return (
							<li key={vendor.key}>
								<Button
									className="inth-tool"
									data-inth-tool
									disabled={added}
									accessibleWhenDisabled
									onClick={() => onChoose(vendor.key)}
								>
									<span className="inth-tool-name">{vendor.label}</span>
									<span className="inth-help">
										{vendor.hint} · {vendorCategory(vendor)}
									</span>
									{added && (
										<span className="inth-tool-added">
											{__('Added', 'inth-com')}
										</span>
									)}
								</Button>
							</li>
						);
					})}
				</ul>
			)}
			<p className="inth-help">
				{__(
					'Inth does not control tools that are not listed here. Remove them from your site, or make sure they wait for consent another way.',
					'inth-com'
				)}
			</p>
			<Button variant="secondary" onClick={onClose} __next40pxDefaultSize>
				{__('Close', 'inth-com')}
			</Button>
		</div>
	);
}

function IntegrationRow({
	vendor,
	integration,
	bannerEnabled,
	siteChanged,
	canEdit,
	open,
	onEdit,
}: {
	vendor: Vendor;
	integration?: SavedIntegration;
	bannerEnabled: boolean;
	siteChanged: boolean;
	canEdit: boolean;
	open: boolean;
	onEdit: () => void;
}) {
	const tone = integration
		? integrationTone(integration, bannerEnabled, siteChanged)
		: 'off';
	return (
		<div className="inth-integration-row">
			<div className="inth-integration-summary">
				<h3 id={`inth-name-${vendor.key}`} tabIndex={-1}>
					{vendor.label}
				</h3>
				<p className="inth-help">
					{vendorCategory(vendor, integration?.values)} ·{' '}
					{(integration && summarize(vendor, integration.values)) ||
						__('Not saved yet', 'inth-com')}
				</p>
			</div>
			<Status tone={tone}>
				{integration ? integrationStatusLabel(tone) : __('New', 'inth-com')}
			</Status>
			{integration && (
				<Button
					id={`inth-edit-${vendor.key}`}
					variant="secondary"
					size="compact"
					disabled={!canEdit}
					accessibleWhenDisabled
					aria-expanded={open}
					aria-label={
						/* translators: %s: Name of the integration */
						sprintf(__('Edit %s', 'inth-com'), vendor.label)
					}
					onClick={onEdit}
				>
					{__('Edit', 'inth-com')}
				</Button>
			)}
		</div>
	);
}

function initialEditing(data: ReturnType<typeof useAdmin>) {
	if (data.catalogue[data.view.editing]) return data.view.editing;
	if (data.draft && data.catalogue[data.draft.vendor]) return data.draft.vendor;
	return '';
}

export function IntegrationsPage() {
	const data = useAdmin();
	const { catalogue, integrations, settings, view, draft, urls } = data;
	const [editing, setEditing] = useState(() => initialEditing(data));
	const [picking, setPicking] = useState(
		() => !initialEditing(data) && view.picking
	);
	const vendors = Object.values(catalogue).sort((a, b) =>
		a.label.localeCompare(b.label)
	);
	const configured = new Set(integrations.map((item) => item.vendor));
	const byVendor = new Map(integrations.map((item) => [item.vendor, item]));

	useEffect(() => {
		if (view.focus === 'add') focusById('inth-add-integration');
		else if (view.focus) focusById(`inth-edit-${view.focus}`);
	}, [view.focus]);

	useEffect(() => syncUrl(editing, picking), [editing, picking]);

	if (!data.project) {
		return (
			<div className="inth-grid">
				<Panel
					id="inth-integrations-heading"
					title={__('Integrations', 'inth-com')}
					className="inth-span-12"
				>
					<p>
						{__('Connect to Inth before adding an integration.', 'inth-com')}
					</p>
					<Button variant="primary" href={urls.dashboard} __next40pxDefaultSize>
						{__('Go to Dashboard', 'inth-com')}
					</Button>
				</Panel>
			</div>
		);
	}

	const closeEditor = () => {
		const key = editing;
		setEditing('');
		focusById(byVendor.has(key) ? `inth-edit-${key}` : 'inth-add-integration');
	};
	const newVendor =
		editing && !byVendor.has(editing) ? catalogue[editing] : undefined;

	return (
		<div className="inth-grid">
			<Panel
				id="inth-integrations-heading"
				title={__('Integrations', 'inth-com')}
				className="inth-span-8 inth-integrations"
			>
				<p className="inth-lede">
					{__(
						'Add analytics, ads, chat and personalization tools here. Tracking tools load only after visitors allow their consent categories.',
						'inth-com'
					)}
				</p>
				{!settings.enabled && integrations.length > 0 && (
					<Notice status="warning" isDismissible={false}>
						{__(
							'Integrations stay off until you enable the banner in Consent settings.',
							'inth-com'
						)}{' '}
						<a href={urls.settings}>{__('Open Settings', 'inth-com')}</a>
					</Notice>
				)}
				{integrations.length === 0 && !newVendor ? (
					<p className="inth-empty">
						<strong>{__('No integrations yet.', 'inth-com')}</strong>{' '}
						{__(
							'Add a tool so it loads only after visitors agree.',
							'inth-com'
						)}
					</p>
				) : (
					<ul
						className="inth-integration-list"
						aria-label={__('Added integrations', 'inth-com')}
					>
						{integrations.map((integration) => {
							const vendor = catalogue[integration.vendor];
							if (!vendor) return null;
							const open = editing === vendor.key;
							return (
								<li key={vendor.key}>
									<IntegrationRow
										vendor={vendor}
										integration={integration}
										bannerEnabled={settings.enabled}
										siteChanged={data.siteChanged}
										canEdit={!editing && !picking}
										open={open}
										onEdit={() => setEditing(vendor.key)}
									/>
									{open && (
										<IntegrationEditor
											vendor={vendor}
											saved={integration}
											draft={draft}
											onCancel={closeEditor}
										/>
									)}
								</li>
							);
						})}
						{newVendor && (
							<li>
								<IntegrationRow
									vendor={newVendor}
									bannerEnabled={settings.enabled}
									siteChanged={data.siteChanged}
									canEdit={false}
									open
									onEdit={() => undefined}
								/>
								<IntegrationEditor
									vendor={newVendor}
									draft={draft}
									onCancel={closeEditor}
								/>
							</li>
						)}
					</ul>
				)}
				{picking ? (
					<VendorPicker
						vendors={vendors}
						configured={configured}
						onChoose={(key) => {
							setPicking(false);
							setEditing(key);
						}}
						onClose={() => {
							setPicking(false);
							focusById('inth-add-integration');
						}}
					/>
				) : editing ? (
					<p className="inth-help">
						{__(
							'Save or cancel this integration before editing another.',
							'inth-com'
						)}
					</p>
				) : (
					<Button
						id="inth-add-integration"
						variant="secondary"
						onClick={() => setPicking(true)}
						__next40pxDefaultSize
					>
						{__('Add integration', 'inth-com')}
					</Button>
				)}
			</Panel>
			<IntegrationsAside />
		</div>
	);
}

/** Banner status and setup tips beside the integration list */
function IntegrationsAside() {
	const { settings, siteChanged, urls } = useAdmin();
	return (
		<aside
			className="inth-span-4 inth-aside"
			aria-label={__('About integrations', 'inth-com')}
		>
			<Panel
				id="inth-banner-status-heading"
				title={__('Consent banner', 'inth-com')}
				aside={
					siteChanged ? (
						<Status tone="paused">{__('Paused', 'inth-com')}</Status>
					) : (
						<Status tone={settings.enabled ? 'on' : 'off'}>
							{settings.enabled ? __('On', 'inth-com') : __('Off', 'inth-com')}
						</Status>
					)
				}
			>
				<p className="inth-help">
					{siteChanged
						? __(
								'Your website address has changed. Integrations stay off until you reconnect on the Dashboard.',
								'inth-com'
							)
						: settings.enabled
							? __(
									'Integrations load after visitors allow their consent categories.',
									'inth-com'
								)
							: __(
									'Integrations stay off until you enable the banner.',
									'inth-com'
								)}
				</p>
				<Button
					variant="secondary"
					href={siteChanged ? urls.dashboard : urls.settings}
					__next40pxDefaultSize
				>
					{siteChanged
						? __('Open Dashboard', 'inth-com')
						: __('Open Settings', 'inth-com')}
				</Button>
			</Panel>
			<Panel
				id="inth-integration-tips-heading"
				title={__('Before you add a tool', 'inth-com')}
			>
				<ul className="inth-checklist">
					<li>
						{__(
							'Remove the same tool from your theme, other plugins or tag manager. Scripts added there keep running.',
							'inth-com'
						)}
					</li>
					<li>
						{__(
							'Inth does not control tools that are not listed. Make sure they wait for consent another way.',
							'inth-com'
						)}
					</li>
					<li>
						{__(
							'Purge your page cache after each change, then test in a private window.',
							'inth-com'
						)}
					</li>
				</ul>
			</Panel>
		</aside>
	);
}
