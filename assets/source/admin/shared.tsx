import {
	Button,
	Card,
	CardBody,
	CardHeader,
	Notice,
} from '@wordpress/components';
import {
	createContext,
	useContext,
	useEffect,
	useRef,
} from '@wordpress/element';
import type { FormEvent, ReactNode, Ref } from 'react';
import { __ } from '@wordpress/i18n';
import type { AdminAction, AdminData, AdminNotice } from './types';

export const AdminContext = createContext<AdminData | null>(null);

export function useAdmin() {
	const data = useContext(AdminContext);
	if (!data) throw new Error('Inth admin data is missing.');
	return data;
}

/** A native POST to admin-post.php, so every write keeps its PHP nonce check */
export function ActionForm({
	action,
	children,
	label,
	className,
	fields = [],
	onSubmit,
	busy,
	noValidate,
	formRef,
}: {
	action: AdminAction;
	children: ReactNode;
	label?: string;
	className?: string;
	fields?: [string, string][];
	onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
	busy?: boolean;
	noValidate?: boolean;
	formRef?: Ref<HTMLFormElement>;
}) {
	const { urls, nonces } = useAdmin();
	return (
		<form
			ref={formRef}
			method="post"
			action={urls.adminPost}
			aria-label={label}
			className={className}
			aria-busy={busy ? 'true' : undefined}
			noValidate={noValidate}
			onSubmit={onSubmit}
		>
			<input type="hidden" name="action" value={`inth_consent_${action}`} />
			<input type="hidden" name="_wpnonce" value={nonces[action]} />
			{fields.map(([name, value]) => (
				<input key={name} type="hidden" name={name} value={value} />
			))}
			{children}
		</form>
	);
}

/** One submit button in its own action form */
export function ActionButton({
	action,
	children,
	variant = 'secondary',
	isDestructive,
}: {
	action: AdminAction;
	children: string;
	variant?: 'primary' | 'secondary' | 'tertiary';
	isDestructive?: boolean;
}) {
	return (
		<ActionForm action={action}>
			<Button
				variant={variant}
				type="submit"
				isDestructive={isDestructive}
				__next40pxDefaultSize
			>
				{children}
			</Button>
		</ActionForm>
	);
}

export type Tone =
	| 'done'
	| 'on'
	| 'urgent'
	| 'todo'
	| 'waiting'
	| 'optional'
	| 'check'
	| 'paused'
	| 'off';

/** 20px status glyphs drawn to match the WordPress admin icon set */
function StatusIcon({ tone }: { tone: Tone }) {
	const glyph =
		tone === 'done' || tone === 'on' ? (
			<path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm-1.2 11.4L5.3 9.9l1.2-1.2 2.3 2.3 4.7-4.7 1.2 1.2-5.9 5.9Z" />
		) : tone === 'urgent' ? (
			<path d="M10 2.5 1.5 17.5h17L10 2.5Zm.9 12.6H9.1v-1.8h1.8v1.8Zm0-3.2H9.1V7.6h1.8v4.3Z" />
		) : tone === 'todo' || tone === 'waiting' || tone === 'paused' ? (
			<path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 14.4a6.4 6.4 0 1 1 0-12.8 6.4 6.4 0 0 1 0 12.8Zm.8-10.4H9.2v4.7l3.6 2.2.8-1.3-2.8-1.7V6Z" />
		) : tone === 'off' ? (
			<path
				fillRule="evenodd"
				d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm-4 7.1v1.8h8V9.1H6Z"
			/>
		) : (
			<path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm.9 12.2H9.1V9.1h1.8v5.1Zm0-6.6H9.1V5.8h1.8v1.8Z" />
		);
	return (
		<svg
			viewBox="0 0 20 20"
			width="18"
			height="18"
			aria-hidden="true"
			focusable="false"
		>
			{glyph}
		</svg>
	);
}

/** The account's state, shown the same way on the Dashboard and Settings */
export function connectionStatus(data: AdminData): [Tone, string] {
	if (data.siteChanged) return ['urgent', __('Address changed', 'inth-com')];
	if (data.connected) return ['on', __('Connected', 'inth-com')];
	return ['off', __('Account disconnected', 'inth-com')];
}

/** Row status for one saved integration */
export function integrationStatusLabel(
	tone: 'on' | 'off' | 'waiting' | 'paused'
) {
	if (tone === 'on') return __('On', 'inth-com');
	if (tone === 'off') return __('Off', 'inth-com');
	if (tone === 'paused') return __('Paused until you reconnect', 'inth-com');
	return __('Banner off', 'inth-com');
}

/** A status in WordPress style: a coloured icon beside plain text */
export function Status({ tone, children }: { tone: Tone; children: string }) {
	return (
		<span className="inth-status" data-tone={tone}>
			<StatusIcon tone={tone} />
			<span>{children}</span>
		</span>
	);
}

/** A Card with a heading row; the section gives it a named landmark */
export function Panel({
	id,
	title,
	aside,
	className = '',
	children,
}: {
	id: string;
	title: string;
	aside?: ReactNode;
	className?: string;
	children: ReactNode;
}) {
	return (
		<section aria-labelledby={id} className={`inth-card ${className}`}>
			<Card>
				<CardHeader>
					<h2 id={id} className="inth-card-title">
						{title}
					</h2>
					{aside}
				</CardHeader>
				<CardBody>{children}</CardBody>
			</Card>
		</section>
	);
}

/** The result of the last administrator action, with Undo after a removal */
export function ActionNotice({
	notice,
	onDismiss,
}: {
	notice: AdminNotice;
	onDismiss: () => void;
}) {
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		if (notice.undo) ref.current?.focus();
	}, [notice.undo]);
	return (
		<div
			ref={ref}
			tabIndex={notice.undo ? -1 : undefined}
			role={notice.error ? 'alert' : 'status'}
			className="inth-action-notice"
		>
			<Notice
				status={notice.error ? 'error' : 'success'}
				onRemove={onDismiss}
				politeness={notice.error ? 'assertive' : 'polite'}
			>
				<p>{notice.message}</p>
				{notice.undo && (
					<ActionForm
						action="undo_integration"
						fields={[['undo', notice.undo]]}
					>
						<Button variant="secondary" type="submit" size="compact">
							{__('Undo', 'inth-com')}
						</Button>
					</ActionForm>
				)}
			</Notice>
		</div>
	);
}

export function Footer() {
	return (
		<footer className="inth-footer">
			<p>
				{__(
					'An Inth account is required; service plan limits and charges may apply.',
					'inth-com'
				)}
			</p>
			<p>
				<a href="https://inth.com/legals/privacy-policy">
					{__('Inth privacy policy', 'inth-com')}
				</a>
				{' · '}
				<a href="https://inth.com/legals/terms-and-conditions">
					{__('Inth terms', 'inth-com')}
				</a>
			</p>
		</footer>
	);
}
