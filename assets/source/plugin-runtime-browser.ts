/**
 * Tiny zero-dependency browser connector for platform scripts (Shopify Customer
 * Privacy bridge, WordPress GA4 / WP Consent API bridge, etc.) running beside
 * `@inth/sdk`'s `inth.js`
 *
 * Bridges `onInit`, snapshot subscriptions, and `openDialog` regardless of
 * whether `inth.js` loaded before or after the platform script by supporting
 * both the pre-load `window.inth` array queue and the live `GlobalApiBase`
 * object. Pass `config` before `inth.js` initializes (`inth.config()` after
 * `init()` is ignored by `@inth/sdk`).
 */

export type InthConfigPayload = { readonly [key: string]: unknown };

export type InthQueuedCall<TSnapshot = unknown> =
	| readonly ['config', InthConfigPayload]
	| readonly ['onInit', (client: InthBrowserClient<TSnapshot>) => void]
	| readonly ['openDialog'];

/**
 * Structural subset of `@inth/sdk`'s `ConsentClient` that platform bridges
 * read and subscribe to; kept decoupled from `@inth/sdk` so extension bundles
 * stay under strict platform budgets (such as Shopify's 10 KB Theme Check cap)
 */
export interface InthBrowserClient<TSnapshot = unknown> {
	readonly getSnapshot: () => TSnapshot;
	readonly subscribe: (listener: (snapshot: TSnapshot) => void) => () => void;
	readonly openDialog?: () => void;
	readonly showBanner?: () => void;
	readonly closeConsentUI?: () => void;
}

export interface InthBrowserGlobal<TSnapshot = unknown> {
	readonly client: InthBrowserClient<TSnapshot> | null;
	readonly config: (options: InthConfigPayload) => void;
	readonly onInit: (
		listener: (client: InthBrowserClient<TSnapshot>) => void
	) => () => void;
	readonly openDialog?: () => void;
	readonly push?: (...calls: readonly InthQueuedCall<TSnapshot>[]) => number;
}

export interface InthGlobalHost<TSnapshot = unknown> {
	inth?: InthBrowserGlobal<TSnapshot> | InthQueuedCall<TSnapshot>[];
	c15t?: object;
}

function isLiveInthGlobal<TSnapshot>(
	value:
		| InthBrowserGlobal<TSnapshot>
		| InthQueuedCall<TSnapshot>[]
		| null
		| undefined
): value is InthBrowserGlobal<TSnapshot> {
	return value != null && !Array.isArray(value);
}

/**
 * Detect an already-mounted legacy consent runtime on the page so a plugin
 * bridge avoids interfering with a duplicate CMP installation
 */
export function hasConflictingConsentRuntime(
	host: Pick<InthGlobalHost, 'c15t'>,
	doc:
		| { readonly querySelector: (selector: string) => object | null }
		| null
		| undefined = globalThis.document
): boolean {
	if (host.c15t != null) return true;
	if (doc?.querySelector('[data-c15t-ui]')) return true;
	return false;
}

/**
 * Queue a `config` object onto `window.inth` before `inth.js` initializes
 */
export function queueInthConfig<TSnapshot = unknown>(
	config: InthConfigPayload,
	host: InthGlobalHost<TSnapshot>
): void {
	const existing = host.inth;
	if (isLiveInthGlobal(existing)) {
		existing.config(config);
		return;
	}
	const queue = Array.isArray(existing) ? existing : [];
	host.inth = queue;
	queue.push(['config', config]);
}

export interface ConnectInthGlobalOptions<TSnapshot = unknown> {
	readonly host: InthGlobalHost<TSnapshot>;
	readonly config?: InthConfigPayload | undefined;
	readonly onInit?:
		| ((client: InthBrowserClient<TSnapshot>) => void)
		| undefined;
	readonly onSnapshot?: ((snapshot: TSnapshot) => void) | undefined;
}

export interface InthGlobalConnection<TSnapshot = unknown> {
	readonly getClient: () => InthBrowserClient<TSnapshot> | null;
	readonly openDialog: () => void;
	readonly dispose: () => void;
}

/**
 * Connect a platform bridge to `window.inth`, whether `inth.js` has already
 * initialized or is still deferred in `<head>`
 */
export function connectInthGlobal<TSnapshot = unknown>(
	options: ConnectInthGlobalOptions<TSnapshot>
): InthGlobalConnection<TSnapshot> {
	const { host } = options;

	if (options.config) {
		queueInthConfig(options.config, host);
	}

	let disposed = false;
	let pendingOpenDialog = false;
	let activeClient: InthBrowserClient<TSnapshot> | null = null;
	let unsubscribeSnapshot: (() => void) | null = null;
	let unsubscribeInit: (() => void) | null = null;

	const attachClient = (client: InthBrowserClient<TSnapshot>) => {
		if (disposed) return;
		unsubscribeSnapshot?.();
		unsubscribeSnapshot = null;
		activeClient = client;
		options.onInit?.(client);
		if (disposed) return;
		if (options.onSnapshot) {
			const listener = options.onSnapshot;
			listener(client.getSnapshot());
			if (disposed) return;
			unsubscribeSnapshot = client.subscribe((snapshot) => {
				if (!disposed) listener(snapshot);
			});
		}
		if (pendingOpenDialog) {
			pendingOpenDialog = false;
			if (client.openDialog) {
				client.openDialog();
			} else if (isLiveInthGlobal(host.inth) && host.inth.openDialog) {
				host.inth.openDialog();
			}
		}
	};

	const existing = host.inth;
	if (isLiveInthGlobal(existing)) {
		if (existing.client) {
			attachClient(existing.client);
		} else {
			unsubscribeInit = existing.onInit((client) => attachClient(client));
		}
	} else {
		const queue = Array.isArray(existing) ? existing : [];
		host.inth = queue;
		queue.push(['onInit', (client) => attachClient(client)]);
	}

	return {
		getClient: () => activeClient,
		openDialog: () => {
			if (disposed) return;
			if (activeClient?.openDialog) {
				activeClient.openDialog();
				return;
			}
			const current = host.inth;
			if (isLiveInthGlobal(current) && current.client) {
				if (current.client.openDialog) {
					current.client.openDialog();
				} else if (current.openDialog) {
					current.openDialog();
				}
				return;
			}
			// Keep pre-init dialog requests owned by this connection so dispose()
			// cancels them cleanly before inth.js finishes initializing
			pendingOpenDialog = true;
		},
		dispose: () => {
			disposed = true;
			pendingOpenDialog = false;
			unsubscribeSnapshot?.();
			unsubscribeSnapshot = null;
			unsubscribeInit?.();
			unsubscribeInit = null;
			activeClient = null;
		},
	};
}
