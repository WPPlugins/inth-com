import { copyFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { build } from 'esbuild';

const require = createRequire(import.meta.url);
const sdkRoot = dirname(require.resolve('@inth/sdk/package.json'));
const browserDist = join(sdkRoot, 'lib/browser/dist');

const runtimeFiles = [
	'inth.js',
	'inth.session.js',
	'inth.manifests.js',
	'inth.agent.js',
	'inth.engine.js',
	'inth.card.js',
	'inth.strip.js',
	'inth.pill.js',
	'inth.drawer.js',
];

for (const filename of runtimeFiles) {
	await copyFile(join(browserDist, filename), join('..', filename));
}
await copyFile(join(sdkRoot, 'LICENSE'), '../LICENSE-inth.txt');

await build({
	entryPoints: ['integrations.ts'],
	bundle: true,
	format: 'iife',
	platform: 'browser',
	target: 'es2020',
	legalComments: 'linked',
	outfile: '../integrations.js',
	alias: {
		'@inth/plugin-runtime/browser': './plugin-runtime-browser.ts',
	},
	plugins: [
		{
			name: 'inth-sdk-esm-init',
			setup(buildApi) {
				buildApi.onResolve({ filter: /^@inth\/sdk(?:\/|$)/ }, async (args) => {
					if (args.pluginData?.resolved) return;
					const result = await buildApi.resolve(args.path, {
						importer: args.importer,
						kind: args.kind,
						resolveDir: args.resolveDir,
						pluginData: { resolved: true },
					});
					return { ...result, sideEffects: true };
				});
			},
		},
	],
	tsconfigRaw: { compilerOptions: { alwaysStrict: true } },
});

// The admin app uses the React and components WordPress already loads
// (wp-element, wp-components, wp-i18n), so none of them is bundled
const wordpressGlobals = {
	'@wordpress/element': 'element',
	'@wordpress/components': 'components',
	'@wordpress/i18n': 'i18n',
};
await build({
	entryPoints: ['admin/main.tsx'],
	bundle: true,
	format: 'iife',
	platform: 'browser',
	target: 'es2020',
	jsx: 'automatic',
	legalComments: 'none',
	outfile: '../admin.js',
	alias: { 'react/jsx-runtime': './admin/jsx-runtime.ts' },
	plugins: [
		{
			name: 'wordpress-globals',
			setup(buildApi) {
				buildApi.onResolve({ filter: /^@wordpress\// }, (args) => ({
					path: args.path,
					namespace: 'wordpress-global',
				}));
				buildApi.onLoad({ filter: /.*/, namespace: 'wordpress-global' }, (args) => {
					const name = wordpressGlobals[args.path];
					if (!name) throw new Error(`Unsupported WordPress package ${args.path}`);
					return { contents: `module.exports = window.wp.${name};`, loader: 'js' };
				});
			},
		},
	],
	tsconfigRaw: { compilerOptions: { alwaysStrict: true, jsx: 'react-jsx' } },
});
