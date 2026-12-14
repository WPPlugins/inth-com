import { createRoot } from '@wordpress/element';
import { AdminApp } from './app';
import type { AdminData } from './types';

declare global {
	interface Window {
		inthConsentAdmin?: AdminData;
	}
}

/** Entry point: renders the page PHP prepared into its server-rendered root */
function mount() {
	const root = document.getElementById('inth-consent-admin-app');
	const data = window.inthConsentAdmin;
	if (!root || !data) return;
	root.replaceChildren();
	createRoot(root).render(<AdminApp data={data} />);
}

mount();
