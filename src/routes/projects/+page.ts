import { postsFor } from '$lib/data/projects';
import { getLocale } from '$lib/i18n';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ url }) => {
	const locale = getLocale(url.pathname);
	return {
		locale,
		posts: postsFor(locale)
	};
};
