=== Inth: Cookie Consent Banner ===
Contributors: inth
Tags: cookie banner, cookie consent, consent management, privacy, google analytics
Requires at least: 6.5
Tested up to: 7.2
Requires PHP: 8.1
Stable tag: 1.0.2
License: GPL-3.0-or-later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

Add a cookie consent banner, save visitor choices in Inth, and load optional Google Analytics 4 only after explicit opt-in.

== Description ==

Inth: Cookie Consent Banner lets visitors accept, reject and change their cookie consent choices on your WordPress site. Review saved consent records and manage consent policies in your Inth project.

Connect one WordPress site to one Inth project, then enable the cookie banner and privacy settings. Visitors can reopen privacy settings to update or withdraw their choices. Optional third-party tools, such as Google Analytics 4, load only after an explicit opt-in for their consent category and current policy permission.

An Inth account and a configured Consent project are required. Inth is a hosted service; its plan limits and charges may apply. HTTPS and PHP OpenSSL are required to connect. Multisite is not supported.

You can enable 72 optional third-party tools, for example Google Analytics 4 with a measurement ID. The plugin waits for a current explicit opt-in and Inth permission before it loads a tool's script. Existing installations in themes, other plugins or tag managers must be disabled separately. This plugin does not automatically find or block other trackers, provide Google Consent Mode, or guarantee legal compliance.

= Caching and JavaScript optimization =

Page caches can retain the public banner configuration. Purge all page/CDN caches after changing the project, a tool's settings, the banner setting or the plugin version.

Exclude inth-consent-runtime, inth-consent-integrations, inth.js, inth.session.js, inth.manifests.js, inth.agent.js, inth.engine.js, inth.card.js, inth.strip.js, inth.pill.js, inth.drawer.js, integrations.js, the inline window.inth and window.inthConsentIntegrations configuration and the third-party tool scripts the plugin adds from script delay, combining and execution-changing optimization. The plugin marks its assets and tool scripts with data-no-optimize, data-noptimize and data-cfasync, but those hints do not cover every optimizer. Do not enable a second consent plugin or a duplicate installation of a tool you enable here.

Verify a fresh visitor, rejection, acceptance, reload and withdrawal on the cached public page. No universal compatibility with optimization plugins is claimed.

== External services ==

This plugin relies on Inth, a hosted consent management service. Inth supplies the consent policy that the banner shows and stores each visitor's consent record. You can also enable optional third-party tools; each one is listed below with its host, terms and privacy policy. The plugin makes no external request until an administrator chooses Connect to Inth.

= Inth =

What is sent, and when:

* When an administrator connects, checks the connection or disconnects: the site URL and OAuth authorization information go to https://inth.com. Tokens are stored encrypted on your WordPress server, never in public pages. Deleting the plugin tries once to revoke the saved connection.
* When a visitor opens a public page after you enable the banner: the bundled Inth SDK runtime, served from your WordPress site, contacts your project's Inth backend, for example https://your-project.inth.app. The backend receives the request's IP address, user agent and language, and returns the consent policy for the visitor's location.
* When a visitor makes or changes a choice: the choice and consent identifiers go to the same backend. Depending on your project's proof settings, the saved record can include IP address, user agent and language.

The runtime uses browser cookies and localStorage to remember choices and to retry failed saves. A closed banner alone does not prove that the server received a record.

This service is provided by Inth: terms of service https://inth.com/legals/terms-and-conditions, privacy policy https://inth.com/legals/privacy-policy.

= Optional third-party tools =

Each tool below is off until an administrator enables it and enters its account ID or URL. The plugin then adds the tool's script to public pages. The script loads from the vendor's servers only after the visitor gives explicit consent for the tool's category and current Inth policy permits it. Before that, the plugin makes no request to the vendor.

When it loads, the vendor receives what its script collects under your account's configuration: the account ID you entered, page addresses and events, browser and device details, IP address and cookie or device identifiers. Some tools also record sessions, show chat or forms, or send data to the advertising platform. Withdrawal stops the tool and reloads the page. Inth removes the tool's named first-party cookies and storage keys where the browser allows. Data already sent to a vendor cannot be recalled by this plugin.

You need your own account with each vendor you enable, and that vendor's terms and privacy policy apply to its data. Each entry below names the host the tool's script loads from and links to the vendor's terms and privacy policy. Where a tool loads from a URL you enter, such as a self-hosted Matomo or Umami, the vendor's cloud terms do not apply to your own server.

For example, if you configure Google Analytics 4, the Google tag loads from www.googletagmanager.com only after a valid explicit Analytics opt-in and current permission. Google Analytics then receives page/event information and browser/network identifiers according to its configuration. Withdrawal disables this tag and reloads the page; Inth clears the named first-party _ga and _ga_* cookies where the browser allows. Google Ads and Floodlight IDs are also covered by the Google Terms of Service: https://policies.google.com/terms

Analytics tools load only after Analytics consent:

* Adobe Analytics: loads from the Adobe script URL you enter | Terms: https://www.adobe.com/legal/terms/enterprise-licensing/all-product-terms.html | Privacy: https://www.adobe.com/privacy/policy.html
* Ahrefs Analytics: loads from analytics.ahrefs.com | Terms: https://ahrefs.com/legal/terms | Privacy: https://ahrefs.com/legal/privacy-policy
* Amplitude: loads from cdn.amplitude.com | Terms: https://amplitude.com/terms | Privacy: https://amplitude.com/privacy
* Cloudflare Web Analytics: loads from static.cloudflareinsights.com | Terms: https://www.cloudflare.com/terms/ | Privacy: https://www.cloudflare.com/privacypolicy/
* Databuddy: loads from cdn.databuddy.cc | Terms: https://www.databuddy.cc/terms | Privacy: https://www.databuddy.cc/privacy
* Default: loads from handshake.default.com | Terms: https://www.default.com/legal/terms | Privacy: https://www.default.com/legal/privacy
* Fathom Analytics: loads from cdn.usefathom.com | Terms: https://usefathom.com/legal/terms | Privacy: https://usefathom.com/legal/privacy
* FullStory: loads from edge.fullstory.com or edge.eu1.fullstory.com | Terms: https://www.fullstory.com/legal/terms-and-conditions/ | Privacy: https://www.fullstory.com/legal/privacy-policy/
* Gainsight PX: loads from web-sdk.aptrinsic.com | Terms: https://www.gainsight.com/policy/gainsight-px-terms-and-conditions/ | Privacy: https://www.gainsight.com/policy/privacy/
* Google tag: loads from www.googletagmanager.com. Google Ads (AW-) and Floodlight (DC-) IDs need Marketing consent instead | Terms: https://marketingplatform.google.com/about/analytics/terms/us/ | Privacy: https://policies.google.com/privacy
* Google Tag Manager: loads from www.googletagmanager.com. Also needs Marketing consent | Terms: https://marketingplatform.google.com/about/analytics/tag-manager/use-policy/ | Privacy: https://policies.google.com/privacy
* Heap: loads from cdn.us.heap-api.com | Terms: https://contentsquare.com/legal/terms-conditions/ | Privacy: https://contentsquare.com/privacy-policy/
* Hightouch: loads from cdn.hightouch-events.com | Terms: https://hightouch.com/terms-of-service | Privacy: https://hightouch.com/privacy-policy
* Hotjar: loads from static.hotjar.com | Terms: https://contentsquare.com/legal/terms-conditions/ | Privacy: https://contentsquare.com/privacy-policy/
* LogRocket: loads from cdn.logrocket.io | Terms: https://logrocket.com/terms-and-conditions | Privacy: https://logrocket.com/privacy
* Lucky Orange: loads from tools.luckyorange.com | Terms: https://www.luckyorange.com/legal/terms-of-service | Privacy: https://www.luckyorange.com/legal/privacy-policy
* Matomo Analytics: loads from the Matomo URL you enter | Terms: https://matomo.org/matomo-cloud-terms-of-service/ | Privacy: https://matomo.org/privacy-policy/
* Microsoft Clarity: loads from www.clarity.ms | Terms: https://clarity.microsoft.com/terms | Privacy: https://www.microsoft.com/privacy/privacystatement
* Mixpanel Analytics: loads from cdn.mxpnl.com | Terms: https://mixpanel.com/legal/terms-of-use/ | Privacy: https://mixpanel.com/legal/privacy-policy/
* OneDollarStats: loads from assets.onedollarstats.com | Terms: https://onedollarstats.com/terms | Privacy: https://onedollarstats.com/privacy
* Pendo: loads from cdn.pendo.io | Terms: https://www.pendo.io/legal/software-services-agreement/ | Privacy: https://www.pendo.io/legal/privacy-policy/
* Pirsch: loads from api.pirsch.io | Terms: https://pirsch.io/terms | Privacy: https://pirsch.io/privacy
* Plausible Analytics: loads from plausible.io | Terms: https://plausible.io/terms | Privacy: https://plausible.io/privacy
* PostHog: loads from us-assets.i.posthog.com or eu-assets.i.posthog.com | Terms: https://posthog.com/terms | Privacy: https://posthog.com/privacy
* Promptwatch: loads from ingest.promptwatch.com | Terms: https://promptwatch.com/terms-and-conditions | Privacy: https://promptwatch.com/privacy-policy
* Revnu: loads from revnu.com | Terms: https://revnu.com/terms | Privacy: https://revnu.com/privacy
* RudderStack: loads from cdn.rudderlabs.com; events go to the data plane URL you enter | Terms: https://www.rudderstack.com/terms-of-service/ | Privacy: https://www.rudderstack.com/privacy-policy/
* Rybbit Analytics: loads from app.rybbit.io, or from the Rybbit host you enter | Terms: https://rybbit.com/terms-and-conditions | Privacy: https://rybbit.com/privacy
* Segment: loads from cdn.segment.com | Terms: https://www.twilio.com/en-us/legal/tos | Privacy: https://www.twilio.com/en-us/legal/privacy
* Sentry: loads from browser.sentry-cdn.com; errors go to the host in your DSN | Terms: https://sentry.io/terms/ | Privacy: https://sentry.io/privacy/
* Statable: loads from statable.com | Terms: https://statable.com/terms | Privacy: https://statable.com/privacy
* Umami Analytics: loads from cloud.umami.is, or from the Umami script URL you enter | Terms: https://umami.is/terms | Privacy: https://umami.is/privacy
* Vercel Analytics: loads from va.vercel-scripts.com; events go to Vercel, or to the endpoint you enter | Terms: https://vercel.com/legal/terms | Privacy: https://vercel.com/legal/privacy-notice
* Vercel Speed Insights: loads from va.vercel-scripts.com; events go to Vercel, or to the endpoint you enter | Terms: https://vercel.com/legal/terms | Privacy: https://vercel.com/legal/privacy-notice

Support and chat tools load only after Functionality consent:

* Ada: loads from messaging-assets.ada.support | Terms: https://www.ada.cx/legal/customer-terms-of-use/ | Privacy: https://www.ada.cx/legal/privacy-policy/
* Crisp: loads from client.crisp.chat | Terms: https://crisp.chat/en/terms/ | Privacy: https://crisp.chat/en/privacy/
* Front Chat: loads from chat-assets.frontapp.com | Terms: https://front.com/legal/saas-services-agreement | Privacy: https://front.com/legal/front-products-and-services-privacy-notice
* Gorgias Chat: loads from config.gorgias.chat. Also needs Analytics consent | Terms: https://www.gorgias.com/legal/terms-of-service | Privacy: https://www.gorgias.com/legal/privacy
* Intercom: loads from widget.intercom.io | Terms: https://www.intercom.com/legal/terms-and-policies | Privacy: https://www.intercom.com/legal/privacy
* Zendesk Messaging: loads from static.zdassets.com | Terms: https://www.zendesk.com/company/agreements-and-terms/main-services-agreement/ | Privacy: https://www.zendesk.com/company/agreements-and-terms/privacy-notice/

Testing and personalization tools load only after Experience consent:

* Adobe Target: loads from the at.js URL you enter | Terms: https://www.adobe.com/legal/terms/enterprise-licensing/all-product-terms.html | Privacy: https://www.adobe.com/privacy/policy.html
* Appcues: loads from fast.appcues.com or fast.eu.appcues.com | Terms: https://www.appcues.com/terms | Privacy: https://www.appcues.com/privacy
* Dynamic Yield: loads from cdn.dynamicyield.com or cdn-eu.dynamicyield.com | Terms: in your contract with the vendor; no public terms | Privacy: https://www.mastercard.com/global/en/dynamic-yield-privacy-policy.html
* Optimizely Web Experimentation: loads from cdn.optimizely.com | Terms: https://www.optimizely.com/legal/terms | Privacy: https://www.optimizely.com/legal/privacy-notice

Marketing and advertising tools load only after Marketing consent:

* ActiveCampaign: loads from diffuser-cdn.app-us1.com | Terms: https://www.activecampaign.com/legal/terms-of-service | Privacy: https://www.activecampaign.com/legal/privacy-policy
* AdRoll: loads from s.adroll.com | Terms: https://www.nextroll.com/terms | Privacy: https://www.nextroll.com/privacy
* Amazon Ads: loads from c.amazon-adsystem.com | Terms: https://advertising.amazon.com/terms | Privacy: https://www.amazon.com/gp/help/customer/display.html?nodeId=GX7NJQ4ZB8MHFRNJ
* Attentive: loads from cdn.attn.tv | Terms: https://www.attentive.com/legal/msa | Privacy: https://www.attentive.com/legal/privacy
* Clay: loads from static.claydar.com | Terms: https://www.clay.com/legal/terms-of-service | Privacy: https://www.clay.com/privacy
* Clearbit: loads from tag.clearbitscripts.com | Terms: https://clearbit.com/legal | Privacy: https://clearbit.com/privacy-policy
* Customer.io: loads from cdp.customer.io or cdp-eu.customer.io | Terms: https://customer.io/legal/terms-of-service | Privacy: https://customer.io/legal/privacy-policy/
* HubSpot: loads from js.hs-scripts.com or a regional js-*.hs-scripts.com host | Terms: https://legal.hubspot.com/terms-of-service | Privacy: https://legal.hubspot.com/privacy-policy
* Insider: loads from a partner subdomain of api.useinsider.com | Terms: https://insiderone.com/legal/msa/ | Privacy: https://insiderone.com/privacy-policy/
* Klaviyo: loads from static.klaviyo.com. Also needs Analytics consent | Terms: https://www.klaviyo.com/legal/terms-of-service | Privacy: https://privacy.klaviyo.com/policies/?name=klaviyo-privacy-policy
* LinkedIn Insight Tag: loads from snap.licdn.com | Terms: https://www.linkedin.com/legal/sas-terms | Privacy: https://www.linkedin.com/legal/privacy-policy
* LiveIntent: loads from b-code.liadm.com | Terms: in your contract with the vendor; no public terms | Privacy: https://www.liveintent.com/privacy-policy/
* Marketo Munchkin: loads from munchkin.marketo.net | Terms: https://www.adobe.com/legal/terms/enterprise-licensing/all-product-terms.html | Privacy: https://www.adobe.com/privacy/policy.html
* Meta Pixel: loads from connect.facebook.net | Terms: https://www.facebook.com/legal/technology_terms | Privacy: https://www.facebook.com/privacy/policy/
* Microsoft UET: loads from bat.bing.com | Terms: https://about.ads.microsoft.com/en/resources/policies/microsoft-advertising-agreement | Privacy: https://www.microsoft.com/privacy/privacystatement
* OpenAI Pixel (ChatGPT Ads): loads from bzrcdn.openai.com | Terms: https://openai.com/policies/advertising-terms/ | Privacy: https://openai.com/policies/privacy-policy/
* Oracle Eloqua: loads from img.en25.com | Terms: https://www.oracle.com/contracts/cloud-services/ | Privacy: https://www.oracle.com/legal/privacy/
* Pinterest Tag: loads from s.pinimg.com | Terms: https://policy.pinterest.com/en/ad-data-terms | Privacy: https://policy.pinterest.com/en/privacy-policy
* RB2B: loads from ddwl4m2hdecbv.cloudfront.net | Terms: https://www.rb2b.com/terms-conditions | Privacy: https://www.rb2b.com/privacy-policy
* Reddit Pixel: loads from www.redditstatic.com | Terms: https://business.reddithelp.com/s/article/Reddit-Business-Tool-Terms | Privacy: https://www.reddit.com/policies/privacy-policy
* Salesforce Account Engagement: loads from pi.pardot.com and the tracker domain you enter | Terms: https://www.salesforce.com/company/legal/customer-agreements/ | Privacy: https://www.salesforce.com/company/legal/privacy/
* Snapchat Pixel: loads from sc-static.net | Terms: https://www.snap.com/terms/snap-conversion | Privacy: https://values.snap.com/privacy/privacy-policy
* The Trade Desk: loads from js.adsrvr.org | Terms: https://www.thetradedesk.com/trade-desk-advertising-terms | Privacy: https://www.thetradedesk.com/legal/privacy
* TikTok Pixel: loads from analytics.tiktok.com | Terms: https://ads.tiktok.com/i18n/official/policy/business-products-terms | Privacy: https://www.tiktok.com/legal/privacy-policy
* Vector: loads from cdn.vector.co | Terms: https://www.vector.co/legal/terms | Privacy: https://www.vector.co/legal/privacy
* Wisepops: loads from wisepops.net | Terms: https://wisepops.com/terms-and-conditions | Privacy: https://wisepops.com/privacy-policy
* X (Twitter) Pixel: loads from static.ads-twitter.com | Terms: https://legal.x.com/ads-terms/us.html | Privacy: https://x.com/privacy

Consent sync:

* Cloudflare Zaraz: loads no script. It passes visitor choices to the Zaraz installation already on your site | Terms: https://www.cloudflare.com/terms/ | Privacy: https://www.cloudflare.com/privacypolicy/

== Installation ==

1. Install and activate Inth: Cookie Consent Banner. Activation makes no external request.
2. Open Inth > Dashboard in the WordPress admin menu and choose Connect to Inth.
3. Sign in or sign up. Choose a PostgreSQL-backed Consent project with this exact website configured. Both v2 and v3 projects are supported; legacy Turso projects need upgrading. To create a project, use Create or manage projects, then return and refresh the list.
4. Approve the project connection. Back in WordPress, enable the banner and privacy settings under Inth > Settings.
5. Optionally add third-party tools, such as a GA4 measurement ID, under Inth > Integrations after removing their previous installations.
6. Save, purge caches, make a consent choice on the public site and verify its record using Open in Inth.

== Frequently Asked Questions ==

= How do I update the plugin? =
Install updates from Dashboard > Updates, as for other plugins from WordPress.org. Updating keeps your saved settings and connection. Do not delete the plugin to update it, because deleting removes its configuration and credentials.

Purge page/CDN caches after an update. On the public site, verify rejection, acceptance, accepted reload and withdrawal, then confirm a new consent record in Inth. If the website address changes, reconnect to Inth for the new address, then purge page/CDN caches and verify a new consent choice.

= I installed a ZIP from Inth before. How do I move to this version? =
ZIPs that Inth supplied before 1.0.1 install into the inth-consent folder. While that copy is active, this plugin stays inactive and shows a notice. In Plugins, deactivate and delete the inth-consent copy. Deleting it revokes its Inth connection and removes its settings. Then activate this plugin, connect to Inth again, enter your banner and third-party tool settings again, purge caches and verify a new consent choice.

= Does disconnecting remove the banner or consent records? =
No. Disconnect revokes the administrator connection while preserving the saved public configuration and consent controls. Disable the banner separately only when replacing consent management. Inth records remain in Inth.

If reconnecting reports pending cleanup, use Check connection to retry. Previous connection credentials stay encrypted until cleanup succeeds. Contact Inth support if cleanup continues to fail.

= What remains if I deactivate or delete the plugin? =
Deactivation stops visitor scripts and retains settings for reactivation. Deleting the plugin attempts to revoke saved connections once, then removes WordPress settings and encrypted credentials. Hosted Inth records are retained. Use Disconnect account before deletion to verify remote revocation; if Inth is unreachable or credentials cannot be decrypted, contact Inth support. Replace your consent controls before enabling separate analytics. Reinstalling after deletion requires a new connection.

= How do I get help? =
Use Open in Inth to access your connected project and Inth support. Include your WordPress and PHP versions, plugin version, the step that failed and any caching or optimisation plugins. Never include access tokens, refresh tokens, WordPress security salts or unredacted database exports.

= Why is there no Analytics request after accepting? =
Check that your project exposes the analytics category, that the measurement ID is valid, and that current policy/privacy signals permit it. This plugin requires an explicit analytics grant even where policy defaults allow analytics. In a notice-only region, the visitor can use privacy settings (for example a `#inth-preferences` footer link) to make that choice. Check for content blockers and optimization changes too.

= What happens if my Inth plan allowance is exhausted? =
Plan limits are enforced by Inth, not bypassed by this plugin. On capped Free plans, exhausted session access can prevent policy initialization; exhausted consent access can reject new saved records. Keeping the JavaScript on your WordPress site does not make the hosted service unlimited. If a save fails, the browser can still remember and apply the visitor's choice; an explicit analytics grant can therefore enable GA4 without a saved Inth record. A browser choice or closed banner is not proof that Inth received a record. Check usage and billing in Inth, resolve the restriction, then verify a new choice in reporting. Do not disable consent controls to restore analytics.

= Where is the source? =
The plugin ships the `@inth/sdk` 1.x browser runtime (`inth.js` and companion parts), readable integration JavaScript (`integrations.js`) and the original integration sources under `assets/source`. `BUILD-PROVENANCE.json` records the bundled runtime version. The source of `@inth/sdk` and `@inth/integrations` is public at https://github.com/inthhq/inth, in `packages/sdk` and `packages/sdk/integrations`. See `assets/source/BUILD.md` for the locked build instructions and `@inth/sdk` attribution.

== Changelog ==

= 1.0.2 =
Update the bundled Inth consent runtime and integrations to 1.0.9.

= 1.0.1 =
Distribute through WordPress.org with the plugin slug and text domain inth-com. Updates now arrive through WordPress. An earlier ZIP installed in the inth-consent folder must be deleted before this version runs. Move the admin screens to a top-level Inth menu with Dashboard, Settings and Integrations pages built with the WordPress components. List every optional third-party tool with its host, terms and privacy policy.

= 1.0.0 =
Upgrade to @inth/sdk 1.x (inth.js), add all 72 consent-gated script integrations, add optional #inth-preferences footer link, and adopt native WordPress Admin styling.

= 0.0.0 =
Initial OAuth connection, hosted consent controls and opt-in GA4 integration.
