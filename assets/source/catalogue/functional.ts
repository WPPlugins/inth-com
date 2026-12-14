import { ada } from '@inth/integrations/ada';
import { adobeTarget } from '@inth/integrations/adobe-target';
import { appcues } from '@inth/integrations/appcues';
import { crisp } from '@inth/integrations/crisp';
import { dynamicYield } from '@inth/integrations/dynamic-yield';
import { frontChat } from '@inth/integrations/front-chat';
import { gorgiasChat } from '@inth/integrations/gorgias';
import { intercom, INTERCOM_API_BASES } from '@inth/integrations/intercom';
import { optimizelyWeb } from '@inth/integrations/optimizely';
import { wisepops } from '@inth/integrations/wisepops';
import { zendeskWidget } from '@inth/integrations/zendesk';
import type { IntegrationFactory } from './types';

export const functionalFactories = {
	ada: (values) =>
		ada({
			handle: String(values.handle),
			cluster: String(values.cluster ?? '') || undefined,
			domain: String(values.domain ?? '') || undefined,
		}),
	gorgiasChat: (values) =>
		gorgiasChat({
			appKey: String(values.appKey),
			version: values.version === '2' ? 2 : 3,
		}),
	zendeskWidget: (values) => zendeskWidget({ key: String(values.key) }),
	optimizelyWeb: (values) =>
		optimizelyWeb({ projectId: String(values.projectId) }),
	dynamicYield: (values) =>
		dynamicYield({
			sectionId: String(values.sectionId),
			region: values.region === 'eu' ? 'eu' : 'us',
		}),
	adobeTarget: (values) =>
		adobeTarget({ mode: 'atjs', scriptUrl: String(values.scriptUrl) }),
	appcues: (values) =>
		appcues({
			accountId: String(values.accountId),
			region: values.region === 'eu' ? 'eu' : 'us',
		}),
	wisepops: (values) =>
		wisepops({
			siteId: String(values.siteId),
			options: { browserStorage: values.browserStorage === true },
		}),
	crisp: (values) =>
		crisp({
			websiteId: String(values.websiteId),
			locale: String(values.locale ?? '') || undefined,
		}),
	frontChat: (values) =>
		frontChat({
			chatId: String(values.chatId),
			useDefaultLauncher: values.useDefaultLauncher === true,
		}),
	intercom: (values) =>
		intercom({
			appId: String(values.appId),
			apiBase:
				values.region === 'eu'
					? INTERCOM_API_BASES.eu
					: values.region === 'au'
						? INTERCOM_API_BASES.au
						: INTERCOM_API_BASES.us,
		}),
} satisfies Record<string, IntegrationFactory>;
