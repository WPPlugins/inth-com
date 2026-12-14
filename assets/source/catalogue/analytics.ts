import { adobeAnalytics } from '@inth/integrations/adobe-analytics';
import { ahrefsAnalytics } from '@inth/integrations/ahrefs-analytics';
import { amplitude } from '@inth/integrations/amplitude';
import { cloudflareWebAnalytics } from '@inth/integrations/cloudflare-web-analytics';
import { databuddy } from '@inth/integrations/databuddy';
import { fathomAnalytics } from '@inth/integrations/fathom-analytics';
import { fullStory } from '@inth/integrations/fullstory';
import { gainsightPx } from '@inth/integrations/gainsight-px';
import { gtag } from '@inth/integrations/google-tag';
import { heap } from '@inth/integrations/heap';
import { hotjar } from '@inth/integrations/hotjar';
import { logRocket } from '@inth/integrations/logrocket';
import { luckyOrange } from '@inth/integrations/lucky-orange';
import { matomoAnalytics } from '@inth/integrations/matomo-analytics';
import { clarity } from '@inth/integrations/microsoft-clarity';
import { mixpanelAnalytics } from '@inth/integrations/mixpanel-analytics';
import { oneDollarStats } from '@inth/integrations/one-dollar-stats';
import { pendo } from '@inth/integrations/pendo';
import { pirsch } from '@inth/integrations/pirsch';
import { plausibleAnalytics } from '@inth/integrations/plausible-analytics';
import { posthog } from '@inth/integrations/posthog';
import { promptwatch } from '@inth/integrations/promptwatch';
import { revnu } from '@inth/integrations/revnu';
import { rybbitAnalytics } from '@inth/integrations/rybbit-analytics';
import { sentry } from '@inth/integrations/sentry';
import { statableAnalytics } from '@inth/integrations/statable-analytics';
import { umamiAnalytics } from '@inth/integrations/umami-analytics';
import { vercelAnalytics } from '@inth/integrations/vercel-analytics';
import { vercelSpeedInsights } from '@inth/integrations/vercel-speed-insights';
import type { IntegrationFactory } from './types';

export const analyticsFactories = {
	adobeAnalytics: (values) =>
		adobeAnalytics({ scriptUrl: String(values.scriptUrl) }),
	ahrefsAnalytics: (values) => ahrefsAnalytics({ key: String(values.key) }),
	amplitude: (values) => amplitude({ apiKey: String(values.apiKey) }),
	cloudflareWebAnalytics: (values) =>
		cloudflareWebAnalytics({
			token: String(values.token),
			spa: values.spa === true,
		}),
	databuddy: (values) =>
		databuddy({ clientId: String(values.clientId), loadMode: 'after-consent' }),
	fathomAnalytics: (values) => fathomAnalytics({ site: String(values.site) }),
	fullStory: (values) => fullStory({ orgId: String(values.orgId) }),
	gainsightPx: (values) =>
		gainsightPx({ productKey: String(values.productKey) }),
	gtag: (values) => {
		const id = String(values.id);
		return gtag({
			id,
			category: id.startsWith('G-') ? 'analytics' : 'marketing',
			loadMode: 'after-consent',
		});
	},
	heap: (values) => heap({ envId: String(values.envId) }),
	hotjar: (values) => hotjar({ siteId: String(values.siteId) }),
	logRocket: (values) => logRocket({ appId: String(values.appId) }),
	luckyOrange: (values) => luckyOrange({ siteId: String(values.siteId) }),
	matomoAnalytics: (values) =>
		matomoAnalytics({
			matomoUrl: String(values.matomoUrl),
			siteId: String(values.siteId),
		}),
	'microsoft-clarity': (values) => clarity({ id: String(values.id) }),
	mixpanelAnalytics: (values) =>
		mixpanelAnalytics({ token: String(values.token) }),
	oneDollarStats: () => oneDollarStats(),
	pendo: (values) => pendo({ apiKey: String(values.apiKey) }),
	pirsch: (values) =>
		pirsch({ identificationCode: String(values.identificationCode) }),
	plausibleAnalytics: (values) =>
		plausibleAnalytics({ scriptId: String(values.scriptId) }),
	posthog: (values) =>
		posthog({
			id: String(values.id),
			region: values.region === 'us' ? 'us' : 'eu',
			loadMode: 'after-consent',
			initOptions: { cookieless_mode: 'never' },
		}),
	promptwatch: (values) => promptwatch({ projectId: String(values.projectId) }),
	revnu: (values) => revnu({ siteKey: String(values.siteKey) }),
	rybbitAnalytics: (values) =>
		rybbitAnalytics({
			siteId: String(values.siteId),
			analyticsHost: String(values.analyticsHost ?? '') || undefined,
		}),
	sentry: (values) =>
		sentry({
			dsn: String(values.dsn),
			loadMode: 'after-consent',
			replay: false,
			tracing: false,
			initOptions: { sendDefaultPii: false },
		}),
	statableAnalytics: (values) =>
		statableAnalytics({ siteId: String(values.siteId) }),
	umamiAnalytics: (values) =>
		umamiAnalytics({
			websiteId: String(values.websiteId),
			scriptUrl: String(values.scriptUrl ?? '') || undefined,
		}),
	vercelAnalytics: (values) =>
		vercelAnalytics({
			dsn: String(values.dsn),
			endpoint: String(values.endpoint ?? '') || undefined,
		}),
	vercelSpeedInsights: (values) =>
		vercelSpeedInsights({
			dsn: String(values.dsn),
			endpoint: String(values.endpoint ?? '') || undefined,
		}),
} satisfies Record<string, IntegrationFactory>;
