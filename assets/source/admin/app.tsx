import { useState } from '@wordpress/element';
import { DashboardPage } from './dashboard';
import { IntegrationsPage } from './integrations';
import { SettingsPage } from './settings';
import { ActionNotice, AdminContext, Footer } from './shared';
import type { AdminData } from './types';

/** One Inth admin page. Exported for Storybook, which supplies its own data. */
export function AdminApp({ data }: { data: AdminData }) {
	const [noticeDismissed, setNoticeDismissed] = useState(false);
	return (
		<AdminContext.Provider value={data}>
			{data.notice && !noticeDismissed && (
				<ActionNotice
					notice={data.notice}
					onDismiss={() => setNoticeDismissed(true)}
				/>
			)}
			{data.page === 'dashboard' && <DashboardPage />}
			{data.page === 'settings' && <SettingsPage />}
			{data.page === 'integrations' && <IntegrationsPage />}
			<Footer />
		</AdminContext.Provider>
	);
}
