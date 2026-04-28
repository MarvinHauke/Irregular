<script lang="ts">
	import type { Post } from '$lib/data/projects';
	import { clampText } from '$lib/actions/clampText';

	interface Props {
		post: Post;
		compact?: boolean;
	}

	let { post, compact = false }: Props = $props();

	const formattedDate = $derived(
		new Date(post.meta.date).toLocaleDateString(post.locale === 'de' ? 'de-DE' : 'en-GB', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		})
	);
</script>

<article
	class="group flex flex-col overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors duration-200 hover:border-[var(--color-border-strong)]"
>
	{#if post.meta.thumbnail}
		<a
			href={post.href}
			class="block aspect-[16/9] overflow-hidden bg-[var(--color-surface-muted)]"
		>
			<img
				src={post.meta.thumbnail}
				alt=""
				class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
				loading="lazy"
			/>
		</a>
	{/if}

	<div class="flex flex-1 flex-col p-5">
		<div class="mb-2 flex items-center gap-3 text-xs text-[var(--color-text-muted)]">
			<time datetime={post.meta.date}>{formattedDate}</time>
			{#if post.meta.tags && post.meta.tags.length > 0}
				<span aria-hidden="true">·</span>
				<span>{post.meta.tags.join(', ')}</span>
			{/if}
		</div>

		<h3 class="{compact ? 'text-lg' : 'text-xl'} mb-2 leading-snug font-semibold">
			<a
				href={post.href}
				class="text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
			>
				{post.meta.title}
			</a>
		</h3>

		<p
			class="mb-4 text-sm text-[var(--color-text-muted)]"
			use:clampText={{ text: post.meta.excerpt, lines: compact ? 2 : 3, font: '400 14px Inter', lineHeight: 23 }}
		>{post.meta.excerpt}</p>

		<a
			href={post.href}
			class="text-sm font-medium text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
		>
			{post.locale === 'de' ? 'Weiterlesen →' : 'Read more →'}
		</a>
	</div>
</article>
