<script lang="ts">
	import { page } from '$app/stores';
	import { Container, Button, Card, IconBox, PostCard } from '$lib';
	import { clampText } from '$lib/actions/clampText';
	import { scrollReveal } from '$lib/actions/scrollReveal';
	import { parallax } from '$lib/actions/parallax';
	import PhysicsField from '$lib/components/ui/PhysicsField.svelte';
	import LogoSvg from '$lib/components/ui/LogoSvg.svelte';
	import { services } from '$lib/data/services';
	import { postsFor } from '$lib/data/projects';
	import { getLocale, localize, translate } from '$lib/i18n';
	import { Wrench, Sparkles, Cpu } from 'lucide-svelte';

	const featuredServices = services.filter((s) => s.featured);

	const iconMap: Record<string, typeof Wrench> = {
		Wrench,
		Sparkles,
		Cpu
	};

	const locale = $derived(getLocale($page.url.pathname));
	const latestPosts = $derived(postsFor(locale).slice(0, 3));
	const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);
</script>

<svelte:head>
	<title>Irregular Instruments — DIY electronics & synth repair notes</title>
	<meta
		name="description"
		content="Build logs, repair notes, and circuit write-ups from Marvin Hauke. Also offering professional synth repair, restoration, and electronic development services."
	/>
</svelte:head>

<!-- Hero -->
<section class="relative overflow-hidden border-b border-[var(--color-border)] py-16 md:py-24">
	<PhysicsField />
	<Container size="md">
		<div class="relative z-10 max-w-2xl" use:parallax={{ speed: 0.3, y: 80 }}>
			<div class="mb-6">
				<LogoSvg width={220} />
			</div>
			<p class="mb-3 text-sm font-medium text-[var(--color-accent)]">{t('home.eyebrow')}</p>
			<h1 class="heading-1 mb-5">{t('home.heroTitle')}</h1>
			<p class="text-hero mb-8">{t('home.heroBody')}</p>
			<div class="flex flex-wrap gap-3">
				<Button variant="primary" href={localize('/projects', locale)}>
					{t('home.cta.projects')}
				</Button>
				<Button variant="outline" href={localize('/services', locale)}>
					{t('home.cta.services')}
				</Button>
			</div>
		</div>
	</Container>
</section>

<!-- Latest projects -->
<section class="py-16 md:py-20">
	<Container size="lg">
		<div class="mb-8 flex items-end justify-between" use:scrollReveal>
			<h2 class="heading-2">{t('home.latest.title')}</h2>
			<a
				href={localize('/projects', locale)}
				class="hidden text-sm font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] sm:inline"
			>
				{t('home.latest.all')}
			</a>
		</div>

		{#if latestPosts.length === 0}
			<p class="text-body-secondary">{t('home.latest.empty')}</p>
		{:else}
			<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				{#each latestPosts as post, i (post.slug)}
					<div use:scrollReveal={{ delay: i * 0.08 }}>
						<PostCard {post} compact />
					</div>
				{/each}
			</div>
		{/if}
	</Container>
</section>

<!-- Services strip -->
<section class="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-16 md:py-20">
	<Container size="lg">
		<div class="mb-8 max-w-2xl">
			<h2 class="heading-2 mb-3">{t('home.services.title')}</h2>
			<p class="text-body-secondary">{t('home.services.body')}</p>
		</div>

		<div class="grid gap-6 md:grid-cols-3">
			{#each featuredServices as service, i (service.id)}
				<a
					href={localize(`/services/${service.id}`, locale)}
					class="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
					use:scrollReveal={{ delay: i * 0.1 }}
				>
					<Card>
						<IconBox>
							{#snippet icon()}
								{@const IconComponent = iconMap[service.icon] ?? Wrench}
								<IconComponent size={22} />
							{/snippet}
						</IconBox>
						<h3 class="heading-4 mb-2">{service.title}</h3>
						<p
							class="text-body-secondary"
							use:clampText={{ text: service.shortDescription, lines: 3, font: '400 16px Inter', lineHeight: 26 }}
						>{service.shortDescription}</p>
					</Card>
				</a>
			{/each}
		</div>

		<div class="mt-8">
			<Button variant="ghost" href={localize('/services', locale)}>{t('home.services.all')}</Button>
		</div>
	</Container>
</section>

<!-- About / contact CTA -->
<section class="py-16 md:py-20">
	<Container size="md">
		<div class="cta-box" use:scrollReveal={{ y: 16, duration: 0.5 }}>
			<h2 class="heading-3 mb-3">{t('home.contact.title')}</h2>
			<p class="text-body-secondary mb-6">{t('home.contact.body')}</p>
			<Button variant="primary" href={localize('/contact', locale)}>
				{t('home.contact.cta')}
			</Button>
		</div>
	</Container>
</section>
