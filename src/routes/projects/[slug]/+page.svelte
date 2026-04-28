<script lang="ts">
	import { Container } from '$lib';
	import { postMap } from '$lib/data/projects';
	import { localize, translate } from '$lib/i18n';

	let { data } = $props();

	const module = $derived(postMap[data.slug]?.[data.locale]);
	const meta = $derived(module?.metadata);
	const formattedDate = $derived(
		meta
			? new Date(meta.date).toLocaleDateString(data.locale === 'de' ? 'de-DE' : 'en-GB', {
					year: 'numeric',
					month: 'long',
					day: 'numeric'
				})
			: ''
	);
</script>

<svelte:head>
	<title>{meta?.title ?? 'Post'} — Irregular Instruments</title>
	{#if meta?.excerpt}
		<meta name="description" content={meta.excerpt} />
	{/if}
</svelte:head>

<section class="py-10 md:py-14">
	<Container size="sm">
		<a
			href={localize('/projects', data.locale)}
			class="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-accent)]"
		>
			← {translate(data.locale, 'nav.projects')}
		</a>

		{#if meta}
			<header class="mt-6 mb-8">
				<p class="mb-3 text-xs tracking-wide text-[var(--color-text-muted)] uppercase">
					{formattedDate}
					{#if meta.tags && meta.tags.length > 0}
						· {meta.tags.join(', ')}
					{/if}
				</p>
				<h1 class="heading-1 mb-3">{meta.title}</h1>
				<p class="text-hero">{meta.excerpt}</p>
			</header>
		{/if}

		<article class="prose-post">
			{#if module}
				{@const Component = module.default}
				<Component />
			{/if}
		</article>

		{#if data.prevPost || data.nextPost}
			<nav class="mt-10 flex justify-between border-t border-[var(--color-border)] pt-6 text-sm">
				{#if data.prevPost}
					<a
						href={data.prevPost.href}
						class="max-w-[45%] text-[var(--color-text-muted)] hover:text-[var(--color-accent)]"
					>
						← {data.prevPost.title}
					</a>
				{:else}
					<span></span>
				{/if}
				{#if data.nextPost}
					<a
						href={data.nextPost.href}
						class="max-w-[45%] text-right text-[var(--color-text-muted)] hover:text-[var(--color-accent)]"
					>
						{data.nextPost.title} →
					</a>
				{/if}
			</nav>
		{/if}
	</Container>
</section>
