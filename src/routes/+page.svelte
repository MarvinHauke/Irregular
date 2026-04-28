<script lang="ts">
	import { Container, Button, Card, IconBox } from '$lib';
	import { Wrench, Sparkles, Zap } from 'lucide-svelte';
	import PhysicsField from '$lib/components/ui/PhysicsField.svelte';
	import LogoSvg from '$lib/components/ui/LogoSvg.svelte';
	import { scrollReveal } from '$lib/actions/scrollReveal';
	import { parallax } from '$lib/actions/parallax';
</script>

<svelte:head>
	<title>Irregular Instruments - Synth Repair & Circuit Care</title>
	<meta
		name="description"
		content="Expert synth repair and circuit care for vintage and modern instruments. Professional restoration and modification services."
	/>
</svelte:head>

<!-- Hero Section -->
<section class="relative overflow-hidden py-20 md:py-32">
	<PhysicsField />
	<div class="relative z-10">
		<Container>
			<div class="text-center" use:parallax={{ speed: 0.35, y: 100 }}>
				<div class="mb-6 flex justify-center">
					<LogoSvg />
				</div>
				<p class="text-hero mx-auto mb-12 max-w-2xl" use:parallax={{ speed: 0.2, y: 60 }}>
					Synth repair and circuit care for vintage and modern instruments. Bringing your gear back to
					life with precision and expertise.
				</p>
				<div class="flex flex-wrap justify-center gap-4">
					<Button variant="primary" size="lg" href="/contact">Contact</Button>
					<Button variant="outline" size="lg" href="/blog">View References</Button>
				</div>
			</div>
		</Container>
	</div>
</section>

<!-- Services Section -->
<section class="py-20 md:py-32">
	<Container>
		<h2 class="heading-2 mb-16 text-center" use:scrollReveal>Services</h2>
		<div class="grid gap-8 md:grid-cols-3">
			<div use:scrollReveal={{ delay: 0 }}>
				<Card>
					<IconBox>
						{#snippet icon()}
							<Wrench size={32} />
						{/snippet}
					</IconBox>
					<h3 class="heading-3 mb-4">Repair & Maintenance</h3>
					<p class="text-body-secondary">
						Expert diagnosis and repair of vintage and modern synthesizers. From simple fixes to
						complex circuit care and board-level repairs.
					</p>
				</Card>
			</div>
			<div use:scrollReveal={{ delay: 0.1 }}>
				<Card>
					<IconBox color="magenta">
						{#snippet icon()}
							<Sparkles size={32} />
						{/snippet}
					</IconBox>
					<h3 class="heading-3 mb-4">Restoration</h3>
					<p class="text-body-secondary">
						Complete restoration services to bring your classic synthesizers back to their original
						glory and sonic character.
					</p>
				</Card>
			</div>
			<div use:scrollReveal={{ delay: 0.2 }}>
				<Card>
					<IconBox>
						{#snippet icon()}
							<Zap size={32} />
						{/snippet}
					</IconBox>
					<h3 class="heading-3 mb-4">Modifications</h3>
					<p class="text-body-secondary">
						Custom modifications and upgrades to enhance your synth's capabilities and expand its
						sonic palette.
					</p>
				</Card>
			</div>
		</div>
	</Container>
</section>

<!-- CTA Section -->
<section class="py-20 md:py-32">
	<Container size="md">
		<div class="cta-box" use:scrollReveal={{ y: 20, duration: 0.6 }}>
			<h2 class="heading-2 mb-6">Do you want to know more about us?</h2>
			<p class="text-lead mb-8">
				Get in touch to discuss your synth repair and circuit care needs. We're here to help.
			</p>
			<Button variant="primary" href="/about" size="lg">Contact Us</Button>
		</div>
	</Container>
</section>
