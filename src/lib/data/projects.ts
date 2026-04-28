import type { Component } from 'svelte';
import { locales, localize, type Locale } from '$lib/i18n';

export interface PostMeta {
	title: string;
	date: string;
	excerpt: string;
	tags?: string[];
	thumbnail?: string;
	series?: string;
	part?: number;
}

export interface PostModule {
	metadata: PostMeta;
	default: Component;
}

export interface Post {
	slug: string;
	locale: Locale;
	href: string;
	meta: PostMeta;
	module: PostModule;
}

const rawModules = import.meta.glob<PostModule>('/src/content/posts/*/*.svx', {
	eager: true
});

/** slug → locale → PostModule */
export const postMap: Record<string, Partial<Record<Locale, PostModule>>> = {};

const postsBySlug: Record<string, Post[]> = {};
const postsByLocaleStore: Record<Locale, Post[]> = { en: [], de: [] };

for (const [path, mod] of Object.entries(rawModules)) {
	const match = path.match(/\/posts\/([^/]+)\/(en|de)\.svx$/);
	if (!match) continue;
	const [, slug, rawLocale] = match;
	const locale = rawLocale as Locale;

	postMap[slug] ??= {};
	postMap[slug][locale] = mod;

	const post: Post = {
		slug,
		locale,
		href: localize(`/projects/${slug}`, locale),
		meta: mod.metadata,
		module: mod
	};

	(postsBySlug[slug] ??= []).push(post);
	postsByLocaleStore[locale].push(post);
}

for (const locale of locales) {
	postsByLocaleStore[locale].sort((a, b) => (a.meta.date < b.meta.date ? 1 : -1));
}

export function postsFor(locale: Locale): Post[] {
	return postsByLocaleStore[locale];
}

export function getPost(slug: string, locale: Locale): Post | null {
	const mod = postMap[slug]?.[locale];
	if (!mod) return null;
	return {
		slug,
		locale,
		href: localize(`/projects/${slug}`, locale),
		meta: mod.metadata,
		module: mod
	};
}

/** Return every locale in which a given slug has a translation. */
export function availableLocales(slug: string): Locale[] {
	const entry = postMap[slug];
	if (!entry) return [];
	return locales.filter((l) => entry[l] !== undefined);
}

/** Return all posts in a series, sorted by part number. */
export function seriesFor(series: string, locale: Locale): Post[] {
	return postsByLocaleStore[locale]
		.filter((p) => p.meta.series === series)
		.sort((a, b) => (a.meta.part ?? 0) - (b.meta.part ?? 0));
}
