import type { Script } from '@inth/sdk/engine';

export type ConsentCategory =
	| 'necessary'
	| 'analytics'
	| 'marketing'
	| 'functionality'
	| 'experience';
export type ConsentRequirement = ConsentCategory | { and: ConsentCategory[] };
export type IntegrationValues = Partial<Record<string, string | boolean>>;
export type IntegrationField = {
	kind: 'text' | 'choice' | 'toggle';
	name: string;
	label: string;
	help: string;
	placeholder?: string;
	pattern?: string;
	htmlPattern?: string;
	emptyError?: string;
	formatError?: string;
	format?: 'url' | 'integer';
	required?: boolean;
	maxLength?: number;
	identifies?: boolean;
	uppercase?: boolean;
	defaultValue?: string | boolean;
	options?: { value: string; label: string; help?: string }[];
};
export type IntegrationDefinition = {
	key: string;
	label: string;
	hint: string;
	category: ConsentRequirement;
	role?: 'consent-sync';
	exclusiveGroup?: string;
	loadNote: string;
	fields: IntegrationField[];
	cleanup: Partial<
		Record<'cookies' | 'localStorage' | 'sessionStorage', string[]>
	>;
	sampleValues: IntegrationValues;
};
export type IntegrationFactory = (values: IntegrationValues) => Script;
