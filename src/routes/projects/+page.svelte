<script lang="ts">
	import { Container, PostCard } from '$lib';
	import { translate } from '$lib/i18n';

	let { data } = $props();

	const locale = $derived(data.locale);
	const posts = $derived(data.posts);
</script>

<svelte:head>
	<title>{translate(locale, 'nav.projects')} — Irregular Instruments</title>
	<meta
		name="description"
		content={locale === 'de'
			? 'Build-Logs, Reparaturnotizen und Schaltungsbeschreibungen.'
			: 'DIY electronics build logs, synth repair notes, and circuit write-ups.'}
	/>
</svelte:head>

<section class="py-12 md:py-16">
	<Container size="lg">
		<header class="mb-10 max-w-2xl">
			<h1 class="heading-1 mb-3">{translate(locale, 'nav.projects')}</h1>
			<p class="text-hero">
				{locale === 'de'
					? 'Build-Logs, Reparaturnotizen und Schaltungsbeschreibungen aus der Werkstatt.'
					: 'Build logs, repair notes, and circuit write-ups from the workbench.'}
			</p>
		</header>

		<div class="grid gap-10 md:grid-cols-[1fr_260px]">
			<!-- Main feed -->
			<div class="flex flex-col gap-6">
				{#if posts.length === 0}
					<p class="text-body-secondary">
						{locale === 'de'
							? 'Noch keine Beiträge — schau bald wieder vorbei.'
							: 'No posts yet. Check back soon.'}
					</p>
				{:else}
					{#each posts as post (post.slug)}
						<PostCard {post} />
					{/each}
				{/if}
			</div>

			<!-- Sidebar -->
			<aside class="flex flex-col gap-6">
				<div class="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
					<h2 class="heading-6 mb-2">
						{locale === 'de' ? 'Über dieses Blog' : 'About this blog'}
					</h2>
					<p class="text-small">
						{locale === 'de'
							? 'Notizen von Marvin Hauke zu Synth-Reparaturen, eigener Elektronik und dem gelegentlichen Wochenendprojekt.'
							: 'Notes from Marvin Hauke on synth repair, custom electronics, and the odd weekend build.'}
					</p>
				</div>

				{#if posts.length > 0}
					<div
						class="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
					>
						<h2 class="heading-6 mb-3">
							{locale === 'de' ? 'Neueste Beiträge' : 'Recent posts'}
						</h2>
						<ul class="space-y-2">
							{#each posts.slice(0, 5) as post (post.slug)}
								<li>
									<a
										href={post.href}
										class="text-sm text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
									>
										{post.meta.title}
									</a>
								</li>
							{/each}
						</ul>
					</div>
				{/if}
			</aside>
		</div>
	</Container>
</section>
