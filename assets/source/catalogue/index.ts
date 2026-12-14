import analytics from './analytics.json';
import { analyticsFactories } from './analytics';
import functional from './functional.json';
import { functionalFactories } from './functional';
import growth from './growth.json';
import { growthFactories } from './growth';
import type {
	ConsentRequirement,
	IntegrationDefinition,
	IntegrationFactory,
	IntegrationValues,
} from './types';

export const integrationCatalogue =
	// SAFETY: The build validates this reviewed JSON and tests every entry through PHP and browser validation
	[...analytics, ...growth, ...functional] as IntegrationDefinition[];

export const integrationFactories = {
	...analyticsFactories,
	...growthFactories,
	...functionalFactories,
} satisfies Record<string, IntegrationFactory>;

export function integrationRequirement(
	definition: IntegrationDefinition,
	values: IntegrationValues
): ConsentRequirement {
	if (definition.key === 'gtag')
		return String(values.id).startsWith('G-') ? 'analytics' : 'marketing';
	return definition.category;
}
