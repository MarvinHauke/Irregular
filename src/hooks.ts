import type { Reroute } from '@sveltejs/kit';

export const reroute: Reroute = ({ url }) => {
	if (url.pathname === '/de') return '/';
	if (url.pathname.startsWith('/de/')) {
		return url.pathname.slice(3);
	}
};
