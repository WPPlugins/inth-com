/**
 * The automatic JSX runtime on top of wp.element, for WordPress 6.5 which has
 * no ReactJSXRuntime global. The build aliases react/jsx-runtime to this file.
 */
import { createElement, Fragment } from '@wordpress/element';
import type { ElementType, ReactNode } from 'react';

type JsxProps = { readonly children?: ReactNode };

export { Fragment };

export function jsx(type: ElementType, props: JsxProps, key?: string) {
	return createElement(type, key === undefined ? props : { ...props, key });
}

/** Static children go in as arguments, as React expects for keyless lists */
export function jsxs(type: ElementType, props: JsxProps, key?: string) {
	const { children, ...rest } = props;
	const config = key === undefined ? rest : { ...rest, key };
	return Array.isArray(children)
		? createElement(type, config, ...children)
		: createElement(type, config, children);
}
