This plugin bundles `@inth/sdk` browser runtime parts (`inth.js`,
`inth.session.js`, `inth.manifests.js`, `inth.agent.js`,
`inth.engine.js`, `inth.card.js`, `inth.strip.js`, `inth.pill.js`, `inth.drawer.js`) and
`@inth/integrations` helpers from the versions recorded in `package-lock.json`.
Their caret ranges allow compatible updates when refreshing the lockfile.
Source: https://github.com/inthhq/inth (packages/sdk and packages/sdk/integrations).
The browser runtime bundles are copied without modification. `integrations.js`
bundles the included integration TypeScript, catalogue, and shared
`window.inth` connector (`plugin-runtime-browser.ts`) with `@inth/sdk` and
`@inth/integrations`. Every configured tool requires a current explicit grant
for its consent category and does not enable Consent Mode.

`admin.js` is the WordPress admin app, built from `admin/`. It uses the
React, components and translation scripts WordPress already loads
(`wp-element`, `wp-components`, `wp-i18n`) and bundles no third-party code.

Rebuild in this directory with Node.js 24 or newer:

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run build
```

`package-lock.json` pins the complete dependency graph and registry integrity.
Update both `@inth/sdk` and `@inth/integrations` here and in the monorepo's
WordPress `package.json` together, then run the plugin tests before
distributing a new ZIP. Installed WordPress sites receive the bundled runtime
through a plugin update.
Inth integration: GPL-3.0-or-later. `@inth/sdk` and `@inth/integrations`:
Apache-2.0; see `../LICENSE-inth.txt` and `../THIRD-PARTY.txt`.
