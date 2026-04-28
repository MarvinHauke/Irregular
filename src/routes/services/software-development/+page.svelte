<script lang="ts">
	import { Container, Button, Card, IconBox } from '$lib';
	import { services } from '$lib/data/services';
	import { Code } from 'lucide-svelte';

	const service = services.find((s) => s.id === 'software-development')!;
</script>

<svelte:head>
	<title>{service.title} - Irregular Instruments</title>
	<meta name="description" content={service.shortDescription} />
</svelte:head>

<!-- Hero Section -->
<section class="py-20 md:py-32">
	<Container size="lg">
		<div class="text-center">
			<div class="mx-auto mb-8 inline-block">
				<IconBox color={service.iconColor}>
					{#snippet icon()}
						<Code size={48} />
					{/snippet}
				</IconBox>
			</div>
			<h1 class="heading-1 mb-6">{service.title}</h1>
			<p class="text-lead mx-auto max-w-3xl">
				{service.shortDescription}
			</p>
		</div>
	</Container>
</section>

<!-- Overview Section -->
<section class="py-20 md:py-32">
	<Container>
		<div class="prose-custom mx-auto max-w-3xl space-y-6">
			{#each service.longDescription as paragraph}
				<p class="text-body">{paragraph}</p>
			{/each}
		</div>
	</Container>
</section>

<!-- Capabilities Section -->
{#if service.capabilities}
	<section class="py-20 md:py-32">
		<Container>
			<h2 class="heading-2 mb-16 text-center">What We Offer</h2>
			<div class="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
				{#each service.capabilities as capability}
					<Card>
						<p class="text-body">{capability}</p>
					</Card>
				{/each}
			</div>
		</Container>
	</section>
{/if}

<!-- Process Section -->
{#if service.process}
	<section class="py-20 md:py-32">
		<Container>
			<h2 class="heading-2 mb-16 text-center">Our Process</h2>
			<div class="mx-auto max-w-3xl space-y-8">
				{#each service.process as step, i}
					<div class="flex gap-6">
						<div class="flex-shrink-0">
							<div
								class="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-magenta)] font-bold text-[var(--color-noir)]"
							>
								{i + 1}
							</div>
						</div>
						<div class="flex-1">
							<p class="text-body">{step}</p>
						</div>
					</div>
				{/each}
			</div>
		</Container>
	</section>
{/if}

<!-- Examples Section -->
{#if service.examples}
	<section class="py-20 md:py-32">
		<Container>
			<h2 class="heading-2 mb-16 text-center">Example Projects</h2>
			<div class="grid gap-8 md:grid-cols-3">
				{#each service.examples as example}
					<Card>
						<h3 class="heading-3 mb-4">{example.title}</h3>
						<p class="text-body-secondary">{example.description}</p>
					</Card>
				{/each}
			</div>
		</Container>
	</section>
{/if}

<!-- CTA Section -->
<section class="py-20 md:py-32">
	<Container size="md">
		<div class="cta-box">
			<h2 class="heading-2 mb-6">Ready to Get Started?</h2>
			<p class="text-lead mb-8">
				Contact us to discuss your software development needs. We're here to help build the
				software bridge between your hardware and users.
			</p>
			<Button variant="primary" href="/contact" size="lg">Get in Touch</Button>
		</div>
	</Container>
</section>
