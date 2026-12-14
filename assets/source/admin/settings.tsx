import { Button, ToggleControl } from '@wordpress/components';
import { useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import {
	ActionButton,
	ActionForm,
	connectionStatus,
	Panel,
	Status,
	useAdmin,
} from './shared';

export function SettingsPage() {
	const data = useAdmin();
	const [enabled, setEnabled] = useState(data.settings.enabled);
	const [footerLink, setFooterLink] = useState(data.settings.footerLink);
	const [creditLink, setCreditLink] = useState(data.settings.showCreditLink);
	if (!data.project) {
		return (
			<div className="inth-grid">
				<Panel
					id="inth-settings-heading"
					title={__('Consent settings', 'inth-com')}
					className="inth-span-12"
				>
					<p>{__('Connect to Inth before enabling the banner.', 'inth-com')}</p>
					<Button
						variant="primary"
						href={data.urls.dashboard}
						__next40pxDefaultSize
					>
						{__('Go to Dashboard', 'inth-com')}
					</Button>
				</Panel>
			</div>
		);
	}
	const status = connectionStatus(data);
	const fields: [string, string][] = [['footer_link_present', '1']];
	if (enabled) fields.push(['enabled', '1']);
	if (footerLink) fields.push(['footer_link', '1']);
	if (creditLink) fields.push(['show_credit_link', '1']);
	return (
		<div className="inth-grid">
			<Panel
				id="inth-settings-heading"
				title={__('Consent settings', 'inth-com')}
				className="inth-span-8"
			>
				<ActionForm
					action="save"
					fields={fields}
					className="inth-settings-form"
				>
					<ToggleControl
						__nextHasNoMarginBottom
						label={__(
							'Enable the consent banner and privacy settings',
							'inth-com'
						)}
						help={__(
							'Shows the banner to visitors and loads integrations only after they agree.',
							'inth-com'
						)}
						checked={enabled}
						onChange={setEnabled}
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={__(
							'Show a Privacy settings link in the site footer',
							'inth-com'
						)}
						help={__(
							'Adds a #inth-preferences link so visitors can reopen choices at any time. Turn off if you add a #inth-preferences link to your own menu.',
							'inth-com'
						)}
						checked={footerLink}
						onChange={setFooterLink}
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={__(
							'Show the Inth credit link on the consent banner (optional)',
							'inth-com'
						)}
						checked={creditLink}
						onChange={setCreditLink}
					/>
					<div className="inth-form-actions">
						<Button variant="primary" type="submit" __next40pxDefaultSize>
							{__('Save settings', 'inth-com')}
						</Button>
					</div>
				</ActionForm>
			</Panel>
			<Panel
				id="inth-account-heading"
				title={__('Connection', 'inth-com')}
				className="inth-span-4"
				aside={<Status tone={status[0]}>{status[1]}</Status>}
			>
				<dl className="inth-facts inth-facts-stacked">
					<div>
						<dt>{__('Website', 'inth-com')}</dt>
						<dd>{data.project.siteUrl}</dd>
					</div>
					<div>
						<dt>{__('Inth project', 'inth-com')}</dt>
						<dd>{data.project.projectName}</dd>
					</div>
				</dl>
				<p className="inth-help">
					{data.siteChanged
						? __(
								'Your website address has changed. Visitor controls are paused until you reconnect this address.',
								'inth-com'
							)
						: data.connected
							? __(
									'Disconnecting removes account access from WordPress. Saved consent settings and visitor controls remain available.',
									'inth-com'
								)
							: __(
									'Your saved consent settings remain available. Reconnect to update the project configuration.',
									'inth-com'
								)}
				</p>
				<div className="inth-actions">
					<ActionButton action="connect">
						{__('Reconnect to Inth', 'inth-com')}
					</ActionButton>
					{data.connected && (
						<ActionButton action="disconnect" variant="tertiary" isDestructive>
							{__('Disconnect account', 'inth-com')}
						</ActionButton>
					)}
				</div>
			</Panel>
		</div>
	);
}
