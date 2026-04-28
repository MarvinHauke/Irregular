import { locales, translate, type Locale, type TranslationKey } from './translations';

export { locales, translate };
export type { Locale, TranslationKey };

export const DEFAULT_LOCALE: Locale = 'en';

/** Reads the active locale from a URL pathname (e.g. /de/projects → 'de'). */
export function getLocale(pathname: string): Locale {
	if (pathname === '/de' || pathname.startsWith('/de/')) return 'de';
	return 'en';
}

/** Prepends the locale prefix to an internal path. Pass paths as they appear in en (e.g. '/projects'). */
export function localize(path: string, locale: Locale): string {
	if (locale === 'en') return path;
	if (path === '/') return '/de';
	return `/de${path}`;
}

/** Swaps the locale on the current pathname, returning the destination URL for the toggle. */
export function swapLocalePath(pathname: string): string {
	if (pathname === '/de' || pathname.startsWith('/de/')) {
		const stripped = pathname.replace(/^\/de/, '');
		return stripped || '/';
	}
	return pathname === '/' ? '/de' : `/de${pathname}`;
}
