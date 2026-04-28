import { error } from '@sveltejs/kit';
import { availableLocales, postMap, seriesFor } from '$lib/data/projects';
import { getLocale, localize } from '$lib/i18n';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params, url }) => {
	const locale = getLocale(url.pathname);
	const entry = postMap[params.slug];
	if (!entry) throw error(404, 'Post not found');
	if (!entry[locale]) throw error(404, `Post not available in ${locale}`);

	const meta = entry[locale]?.metadata;
	let prevPost: { title: string; href: string } | null = null;
	let nextPost: { title: string; href: string } | null = null;

	if (meta?.series && meta?.part !== undefined) {
		const series = seriesFor(meta.series, locale);
		const idx = series.findIndex((p) => p.slug === params.slug);
		if (idx > 0) {
			const p = series[idx - 1];
			prevPost = { title: p.meta.title, href: p.href };
		}
		if (idx < series.length - 1) {
			const p = series[idx + 1];
			nextPost = { title: p.meta.title, href: p.href };
		}
	}

	return {
		slug: params.slug,
		locale,
		availableLocales: availableLocales(params.slug),
		prevPost,
		nextPost
	};
};
