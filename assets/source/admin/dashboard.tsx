import { Button, Notice } from '@wordpress/components';
import { __, _n, sprintf } from '@wordpress/i18n';
import { integrationTone } from './model';
import {
	ActionButton,
	connectionStatus,
	integrationStatusLabel,
	Panel,
	Status,
	type Tone,
	useAdmin,
} from './shared';
import type { AdminData } from './types';

type Step = {
	tone: Tone;
	label: string;
	text: string;
	action?: [string, string];
};

function GetStarted() {
	return (
		<Panel
			id="inth-connection-heading"
			title={__('Get started with Inth', 'inth-com')}
			className="inth-welcome"
		>
			<p className="inth-lede">
				{__(
					'Sign in or create an Inth account, choose a project, then return here to enable your banner.',
					'inth-com'
				)}
			</p>
			<ol className="inth-steps">
				<li data-state="current">
					<strong>{__('Connect your Inth project', 'inth-com')}</strong>
					<span>
						{__('Inth registers this website address for you.', 'inth-com')}
					</span>
				</li>
				<li>
					<strong>
						{__('Review consent and integration settings', 'inth-com')}
					</strong>
					<span>
						{__(
							'Turn on the banner and add the tools your site uses.',
							'inth-com'
						)}
					</span>
				</li>
				<li>
					<strong>{__('Test a visitor choice', 'inth-com')}</strong>
					<span>
						{__(
							'Make a choice on your website and find its saved record in Inth.',
							'inth-com'
						)}
					</span>
				</li>
			</ol>
			<ActionButton action="connect" variant="primary">
				{__('Connect to Inth', 'inth-com')}
			</ActionButton>
		</Panel>
	);
}

/** The setup checklist: three tracked steps, then a manual check */
function setupSteps(data: AdminData, projectName: string): Step[] {
	const { settings, integrations, urls } = data;
	const count = integrations.length;
	return [
		data.siteChanged
			? {
					tone: 'urgent',
					label: __('Action needed', 'inth-com'),
					text: __(
						'Your website address has changed. Reconnect to Inth.',
						'inth-com'
					),
				}
			: {
					tone: 'done',
					label: __('Done', 'inth-com'),
					text: data.connected
						? /* translators: %s: Inth project name */
							sprintf(__('Connected to %s.', 'inth-com'), projectName)
						: /* translators: %s: Inth project name */
							sprintf(
								__(
									'Set up with %s. The account is disconnected, so saved settings stay in use.',
									'inth-com'
								),
								projectName
							),
				},
		data.siteChanged && settings.enabled
			? {
					tone: 'paused',
					label: __('Paused', 'inth-com'),
					text: __(
						'The consent banner is paused until you reconnect this address.',
						'inth-com'
					),
				}
			: settings.enabled
				? {
						tone: 'done',
						label: __('Done', 'inth-com'),
						text: __('The consent banner is on.', 'inth-com'),
					}
				: {
						tone: 'todo',
						label: __('To do', 'inth-com'),
						text: __(
							'Turn on the consent banner so visitors can make a choice.',
							'inth-com'
						),
						action: [urls.settings, __('Open Settings', 'inth-com')],
					},
		count
			? {
					tone: 'done',
					label: __('Done', 'inth-com'),
					text: sprintf(
						/* translators: %d: Number of added integrations */
						_n(
							'%d integration waits for consent.',
							'%d integrations wait for consent.',
							count,
							'inth-com'
						),
						count
					),
				}
			: {
					tone: 'optional',
					label: __('Optional', 'inth-com'),
					text: __(
						'Add the analytics and ad tools your site uses so they wait for consent.',
						'inth-com'
					),
					action: [
						`${urls.integrations}&add-integration=1`,
						__('Add integration', 'inth-com'),
					],
				},
		{
			tone: 'check',
			label: __('Check', 'inth-com'),
			text: __(
				'Test reject, accept and withdrawal on your website, then find the record in Inth.',
				'inth-com'
			),
			action: [urls.home, __('Visit site', 'inth-com')],
		},
	];
}

export function DashboardPage() {
	const data = useAdmin();
	const { project, settings, integrations, catalogue, urls } = data;
	if (!project) return <GetStarted />;
	const count = integrations.length;
	const steps = setupSteps(data, project.projectName);
	const done = steps.slice(0, 3).filter((step) => step.tone === 'done').length;
	const status = connectionStatus(data);
	return (
		<div className="inth-grid">
			<Panel
				id="inth-progress-heading"
				title={__('Setup', 'inth-com')}
				className="inth-span-8"
				aside={
					<span className="inth-count">
						{
							/* translators: 1: Completed setup steps. 2: Total setup steps. */
							sprintf(__('%1$d of %2$d done', 'inth-com'), done, 3)
						}
					</span>
				}
			>
				<div
					className="inth-meter"
					role="progressbar"
					aria-valuemin={0}
					aria-valuemax={3}
					aria-valuenow={done}
					aria-label={__('Setup progress', 'inth-com')}
				>
					<span style={{ width: `${(done / 3) * 100}%` }} />
				</div>
				<ul className="inth-tasks">
					{steps.map((step) => (
						<li key={step.text}>
							<Status tone={step.tone}>{step.label}</Status>
							<span className="inth-task-text">{step.text}</span>
							{step.action && (
								<Button variant="link" href={step.action[0]}>
									{step.action[1]}
								</Button>
							)}
						</li>
					))}
				</ul>
			</Panel>
			<Panel
				id="inth-connection-heading"
				title={__('Connection', 'inth-com')}
				className="inth-span-4"
				aside={<Status tone={status[0]}>{status[1]}</Status>}
			>
				{data.siteChanged && (
					<div role="alert">
						<Notice status="error" isDismissible={false}>
							<p>
								{__(
									'Your website address has changed. Consent controls and configured integrations will stay off here until you reconnect to Inth.',
									'inth-com'
								)}
							</p>
							<p>
								{__('Current website:', 'inth-com')}{' '}
								<code>{data.currentSiteUrl}</code>
							</p>
						</Notice>
					</div>
				)}
				<dl className="inth-facts">
					<div>
						<dt>{__('Website', 'inth-com')}</dt>
						<dd>{project.siteUrl}</dd>
					</div>
					<div>
						<dt>{__('Inth project', 'inth-com')}</dt>
						<dd>{project.projectName}</dd>
					</div>
				</dl>
				{!data.siteChanged && (
					<p className="inth-help">
						{data.connected
							? __(
									'Check connection verifies account access. It does not test the visitor banner.',
									'inth-com'
								)
							: __(
									'Your saved consent settings remain available. Reconnect to update the project configuration.',
									'inth-com'
								)}
					</p>
				)}
				{data.connected && !data.siteChanged ? (
					<ActionButton action="refresh">
						{__('Check connection', 'inth-com')}
					</ActionButton>
				) : (
					<ActionButton
						action="connect"
						variant={data.siteChanged ? 'primary' : 'secondary'}
					>
						{__('Reconnect to Inth', 'inth-com')}
					</ActionButton>
				)}
			</Panel>
			<Panel
				id="inth-integrations-summary-heading"
				title={__('Integrations', 'inth-com')}
				className="inth-span-6"
				aside={
					<span className="inth-count">
						{sprintf(
							/* translators: %d: Number of added integrations */
							_n('%d added', '%d added', count, 'inth-com'),
							count
						)}
					</span>
				}
			>
				{!settings.enabled && count > 0 && (
					<Notice status="warning" isDismissible={false}>
						{__(
							'Integrations stay off until you enable the banner in Settings.',
							'inth-com'
						)}
					</Notice>
				)}
				{count ? (
					<ul className="inth-rows">
						{integrations.map((integration) => {
							const tone = integrationTone(
								integration,
								settings.enabled,
								data.siteChanged
							);
							return (
								<li key={integration.vendor}>
									<span className="inth-row-name">
										{catalogue[integration.vendor]?.label ?? integration.vendor}
									</span>
									<Status tone={tone}>{integrationStatusLabel(tone)}</Status>
								</li>
							);
						})}
					</ul>
				) : (
					<p className="inth-empty">
						{__(
							'No integrations yet. Add analytics, ads and chat tools so they load only after visitors agree.',
							'inth-com'
						)}
					</p>
				)}
				<Button
					variant="secondary"
					href={urls.integrations}
					__next40pxDefaultSize
				>
					{__('Manage integrations', 'inth-com')}
				</Button>
			</Panel>
			<Panel
				id="inth-verify-heading"
				title={__('Verify your setup', 'inth-com')}
				className="inth-span-6"
			>
				<ol className="inth-checklist">
					<li>{__('Save settings and purge your page cache.', 'inth-com')}</li>
					<li>
						{__(
							'Visit your site in a private window. Test reject, accept and withdrawal.',
							'inth-com'
						)}
					</li>
					<li>
						{__(
							'Check that visitors can reopen choices via the footer Privacy settings link or a custom #inth-preferences menu link.',
							'inth-com'
						)}
					</li>
					<li>
						{__(
							'Open Inth and check that the visitor choice was saved.',
							'inth-com'
						)}
					</li>
				</ol>
				<p className="inth-help">
					{__(
						'Exclude Inth scripts and consent-gated tags from JavaScript delay, combination and optimization.',
						'inth-com'
					)}
				</p>
			</Panel>
		</div>
	);
}
