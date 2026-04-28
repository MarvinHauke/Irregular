<script lang="ts">
	import { Container, Button, Card, IconBox } from '$lib';
	import { clampText } from '$lib/actions/clampText';
	import { scrollReveal } from '$lib/actions/scrollReveal';
	import { services } from '$lib/data/services';
	import { Wrench, Sparkles, Zap, Cpu, Code } from 'lucide-svelte';

	const hardwareServices = services.filter((s) => s.category === 'hardware');
	const developmentServices = services.filter((s) => s.category === 'development');

	// Map icon names to components
	const iconMap: Record<string, any> = {
		Wrench,
		Sparkles,
		Zap,
		Cpu,
		Code
	};
</script>

<svelte:head>
	<title>Our Services - Irregular Instruments</title>
	<meta
		name="description"
		content="From vintage synth restoration to modern electronic development, we offer comprehensive hardware and software solutions for music production."
	/>
</svelte:head>

<!-- Hero Section -->
<section class="py-20 md:py-32">
	<Container>
		<div class="text-center">
			<h1 class="heading-1 mb-6">Our Services</h1>
			<p class="text-lead mx-auto mb-12 max-w-3xl">
				From vintage synth restoration to modern electronic development, we offer comprehensive
				hardware and software solutions for music production.
			</p>
		</div>
	</Container>
</section>

<!-- Hardware Services -->
<section class="py-20 md:py-32">
	<Container>
		<h2 class="heading-2 mb-16 text-center">Hardware Services</h2>
		<div class="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
			{#each hardwareServices as service, i}
				<a
					href="/services/{service.id}"
					class="block transition-transform duration-300 hover:scale-[1.02]"
					use:scrollReveal={{ delay: i * 0.1 }}
				>
					<Card>
						<IconBox color={service.iconColor}>
							{#snippet icon()}
								<svelte:component this={iconMap[service.icon]} size={32} />
							{/snippet}
						</IconBox>
						<h3 class="heading-3 mb-4">{service.title}</h3>
						<p
							class="text-body-secondary"
							use:clampText={{ text: service.shortDescription, lines: 3, font: '400 16px Inter', lineHeight: 26 }}
						>{service.shortDescription}</p>
					</Card>
				</a>
			{/each}
		</div>
	</Container>
</section>

<!-- Development Services -->
<section class="py-20 md:py-32">
	<Container>
		<h2 class="heading-2 mb-16 text-center">Development Services</h2>
		<div class="mx-auto grid max-w-2xl gap-8 md:grid-cols-1">
			{#each developmentServices as service, i}
				<a
					href="/services/{service.id}"
					class="block transition-transform duration-300 hover:scale-[1.02]"
					use:scrollReveal={{ delay: i * 0.1 }}
				>
					<Card>
						<IconBox color={service.iconColor}>
							{#snippet icon()}
								<svelte:component this={iconMap[service.icon]} size={32} />
							{/snippet}
						</IconBox>
						<h3 class="heading-3 mb-4">{service.title}</h3>
						<p
							class="text-body-secondary"
							use:clampText={{ text: service.shortDescription, lines: 3, font: '400 16px Inter', lineHeight: 26 }}
						>{service.shortDescription}</p>
					</Card>
				</a>
			{/each}
		</div>
	</Container>
</section>

<!-- CTA Section -->
<section class="py-20 md:py-32">
	<Container size="md">
		<div class="cta-box" use:scrollReveal={{ y: 16, duration: 0.5 }}>
			<h2 class="heading-2 mb-6">Ready to Get Started?</h2>
			<p class="text-lead mb-8">
				Contact us to discuss your project needs. Whether it's repair, restoration, or custom
				development, we're here to help.
			</p>
			<Button variant="primary" href="/contact" size="lg">Contact Us</Button>
		</div>
	</Container>
</section>
