import { activeCampaignTracking } from '@inth/integrations/activecampaign';
import { adrollPixel } from '@inth/integrations/adroll';
import { amazonAdsTag } from '@inth/integrations/amazon-ads';
import { attentiveTag } from '@inth/integrations/attentive';
import { clay } from '@inth/integrations/clay';
import { clearbit } from '@inth/integrations/clearbit';
import { cloudflareZaraz } from '@inth/integrations/cloudflare-zaraz';
import { customerIo } from '@inth/integrations/customer-io';
import { defaultComPixel } from '@inth/integrations/default-com';
import { googleTagManager } from '@inth/integrations/google-tag-manager';
import { hightouch } from '@inth/integrations/hightouch';
import { hubspot } from '@inth/integrations/hubspot';
import { insiderTag } from '@inth/integrations/insider';
import { klaviyo } from '@inth/integrations/klaviyo';
import { linkedinInsights } from '@inth/integrations/linkedin-insights';
import { liveIntentTag } from '@inth/integrations/liveintent';
import { marketoMunchkin } from '@inth/integrations/marketo';
import { metaPixel } from '@inth/integrations/meta-pixel';
import { microsoftUet } from '@inth/integrations/microsoft-uet';
import { openaiPixel } from '@inth/integrations/openai-pixel';
import { eloquaTracking } from '@inth/integrations/oracle-eloqua';
import { pinterestTag } from '@inth/integrations/pinterest-tag';
import { rb2b } from '@inth/integrations/rb2b';
import { redditPixel } from '@inth/integrations/reddit-pixel';
import { rudderstack } from '@inth/integrations/rudderstack';
import { pardotTracking } from '@inth/integrations/salesforce-pardot';
import { segment } from '@inth/integrations/segment';
import { snapchatPixel } from '@inth/integrations/snapchat-pixel';
import { theTradeDeskPixel } from '@inth/integrations/the-trade-desk';
import { tiktokPixel } from '@inth/integrations/tiktok-pixel';
import { vector } from '@inth/integrations/vector';
import { xPixel } from '@inth/integrations/x-pixel';
import type { IntegrationFactory } from './types';

export const growthFactories = {
	eloquaTracking: (values) => eloquaTracking({ siteId: String(values.siteId) }),
	activeCampaignTracking: (values) =>
		activeCampaignTracking({ accountId: String(values.accountId) }),
	marketoMunchkin: (values) =>
		marketoMunchkin({ munchkinId: String(values.munchkinId) }),
	pardotTracking: (values) =>
		pardotTracking({
			piAId: String(values.piAId),
			piCId: String(values.piCId),
			piDomain: String(values.piDomain),
			mode: 'consent',
		}),
	attentiveTag: (values) => attentiveTag({ siteSlug: String(values.siteSlug) }),
	customerIo: (values) =>
		customerIo({
			writeKey: String(values.writeKey),
			region: values.region === 'eu' ? 'eu' : 'us',
		}),
	insiderTag: (values) =>
		insiderTag({
			partnerName: String(values.partnerName),
			partnerId: String(values.partnerId),
		}),
	cloudflareZaraz: (values) =>
		cloudflareZaraz({
			purposes: Object.fromEntries(
				(
					['analytics', 'marketing', 'functionality', 'experience'] as const
				).flatMap((category) => {
					const purpose = String(values[`${category}Purpose`] ?? '').trim();
					return purpose ? [[category, [purpose]]] : [];
				})
			),
			sendQueuedEvents: false,
		}),
	googleTagManager: (values) =>
		googleTagManager({
			id: String(values.id),
			loadMode: 'after-consent',
			category: { and: ['analytics', 'marketing'] },
		}),
	clearbit: (values) =>
		clearbit({ publishableKey: String(values.publishableKey) }),
	hightouch: (values) =>
		hightouch({
			writeKey: String(values.writeKey),
			trackPageView: values.trackPageView === true,
		}),
	rudderstack: (values) =>
		rudderstack({
			writeKey: String(values.writeKey),
			dataPlaneUrl: String(values.dataPlaneUrl),
			trackPageView: values.trackPageView === true,
		}),
	segment: (values) =>
		segment({
			writeKey: String(values.writeKey),
			trackPageView: values.trackPageView === true,
		}),
	klaviyo: (values) =>
		klaviyo({ publicApiKey: String(values.publicApiKey), mode: 'full' }),
	metaPixel: (values) =>
		metaPixel({
			pixelId: String(values.pixelId),
			trackPageView: values.trackPageView === true,
		}),
	openaiPixel: (values) => openaiPixel({ pixelId: String(values.pixelId) }),
	pinterestTag: (values) =>
		pinterestTag({
			tagId: String(values.tagId),
			trackPageVisit: values.trackPageVisit === true,
		}),
	redditPixel: (values) =>
		redditPixel({
			pixelId: String(values.pixelId),
			trackPageVisit: values.trackPageVisit === true,
		}),
	tiktokPixel: (values) => tiktokPixel({ pixelId: String(values.pixelId) }),
	linkedinInsights: (values) => linkedinInsights({ id: String(values.id) }),
	microsoftUet: (values) => microsoftUet({ id: String(values.id) }),
	snapchatPixel: (values) =>
		snapchatPixel({
			pixelId: String(values.pixelId),
			trackPageView: values.trackPageView === true,
		}),
	xPixel: (values) => xPixel({ pixelId: String(values.pixelId) }),
	defaultComPixel: (values) =>
		defaultComPixel({
			publicKey: String(values.publicKey),
		}),
	amazonAdsTag: (values) =>
		amazonAdsTag({
			tagId: String(values.tagId),
			region: values.region === 'EU' ? 'EU' : 'NA',
			trackPageView: values.trackPageView === true,
		}),
	hubspot: (values) =>
		hubspot({
			portalId: String(values.portalId),
			region: String(values.region ?? '') || undefined,
			chat: false,
		}),
	theTradeDeskPixel: (values) =>
		theTradeDeskPixel({
			advertiserId: String(values.advertiserId),
			pixelIds: [String(values.pixelId)],
			enableCookieSyncing: values.enableCookieSyncing === true,
		}),
	liveIntentTag: (values) => liveIntentTag({ tagId: String(values.tagId) }),
	adrollPixel: (values) =>
		adrollPixel({
			advertiserId: String(values.advertiserId),
			pixelId: String(values.pixelId),
		}),
	vector: (values) => vector({ pixelId: String(values.pixelId) }),
	rb2b: (values) => rb2b({ accountKey: String(values.accountKey) }),
	clay: (values) => clay({ siteId: String(values.siteId) }),
} satisfies Record<string, IntegrationFactory>;
