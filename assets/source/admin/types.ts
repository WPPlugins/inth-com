/** Data the PHP admin pages hand to the React app as window.inthConsentAdmin */
export type AdminPage = 'dashboard' | 'settings' | 'integrations';

export type ConsentCategory =
	| 'necessary'
	| 'analytics'
	| 'marketing'
	| 'functionality'
	| 'experience';
export type ConsentRequirement = ConsentCategory | { and: ConsentCategory[] };
export type FieldValue = string | boolean;
export type FieldValues = Record<string, FieldValue>;

export type IntegrationField = {
	kind: 'text' | 'choice' | 'toggle';
	name: string;
	label: string;
	help: string;
	placeholder?: string;
	htmlPattern?: string;
	emptyError?: string;
	formatError?: string;
	format?: 'url' | 'integer';
	required?: boolean;
	maxLength?: number;
	identifies?: boolean;
	uppercase?: boolean;
	defaultValue?: FieldValue;
	options?: { value: string; label: string; help?: string }[];
};

export type Vendor = {
	key: string;
	label: string;
	hint: string;
	category: ConsentRequirement;
	role?: 'consent-sync';
	loadNote: string;
	fields: IntegrationField[];
};

export type SavedIntegration = {
	vendor: string;
	enabled: boolean;
	values: FieldValues;
};

export type AdminAction =
	| 'connect'
	| 'refresh'
	| 'disconnect'
	| 'save'
	| 'save_integration'
	| 'remove_integration'
	| 'undo_integration';

export type AdminNotice = { message: string; error: boolean; undo?: string };

export type IntegrationDraft = {
	vendor: string;
	values: FieldValues;
	enabled: boolean;
	errors: Record<string, string>;
};

export type AdminData = {
	page: AdminPage;
	urls: {
		adminPost: string;
		dashboard: string;
		settings: string;
		integrations: string;
		home: string;
	};
	nonces: Record<AdminAction, string>;
	notice: AdminNotice | null;
	project: { siteUrl: string; projectName: string } | null;
	currentSiteUrl: string;
	siteChanged: boolean;
	connected: boolean;
	settings: { enabled: boolean; footerLink: boolean; showCreditLink: boolean };
	integrations: SavedIntegration[];
	catalogue: Record<string, Vendor>;
	view: { editing: string; picking: boolean; focus: string };
	draft: IntegrationDraft | null;
};
