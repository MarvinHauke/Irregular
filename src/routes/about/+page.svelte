<script lang="ts">
	import { Container, Card, Button, IconBox } from '$lib';
	import { Wrench, Heart, Users, Award } from 'lucide-svelte';
	import { scrollReveal } from '$lib/actions/scrollReveal';
</script>

<svelte:head>
	<title>About Us - Irregular Instruments</title>
	<meta
		name="description"
		content="Learn about Irregular Instruments. Expert synth repair and circuit care for vintage and modern instruments."
	/>
</svelte:head>

<!-- Hero Section -->
<section class="py-20 md:py-32">
	<Container>
		<div class="text-center">
			<h1 class="heading-1 mb-6">
				<span class="text-[--color-cyan]">ABOUT</span> US
			</h1>
			<p class="text-hero mx-auto mb-12 max-w-2xl">
				We're passionate about bringing synthesizers back to life and keeping the music alive.
			</p>

			<!-- Submenu -->
			<div class="flex justify-center gap-4">
				<Button variant="outline" href="/about/team" size="md">Team</Button>
			</div>
		</div>
	</Container>
</section>

<!-- Mission Section -->
<section class="bg-[--color-surface-elevated] py-20 md:py-32">
	<Container>
		<div class="mx-auto max-w-3xl text-center" use:scrollReveal={{ y: 20, duration: 0.6 }}>
			<h2 class="heading-2 mb-8">Our Mission</h2>
			<p class="text-lead mb-6">
				Irregular Instruments is dedicated to providing expert synth repair and circuit care for
				vintage and modern instruments. We believe every synthesizer deserves a second chance, and
				every musician deserves gear they can rely on.
			</p>
			<p class="text-body-secondary">
				With years of experience and a deep passion for electronic music instruments, we combine
				technical expertise with genuine care for each instrument that comes through our workshop.
			</p>
		</div>
	</Container>
</section>

<!-- Values Section -->
<section class="py-20 md:py-32">
	<Container>
		<h2 class="heading-2 mb-16 text-center" use:scrollReveal>What We Stand For</h2>
		<div class="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
			<div use:scrollReveal={{ delay: 0 }}>
				<Card>
					<IconBox>
						{#snippet icon()}
							<Wrench size={32} />
						{/snippet}
					</IconBox>
					<h3 class="heading-3 mb-4">Expertise</h3>
					<p class="text-body-secondary">
						Deep technical knowledge of vintage and modern synthesizers, from circuit-level repairs
						to complete restorations.
					</p>
				</Card>
			</div>

			<div use:scrollReveal={{ delay: 0.1 }}>
				<Card>
					<IconBox color="magenta">
						{#snippet icon()}
							<Heart size={32} />
						{/snippet}
					</IconBox>
					<h3 class="heading-3 mb-4">Passion</h3>
					<p class="text-body-secondary">
						Every instrument tells a story. We treat each repair with the care and attention it
						deserves.
					</p>
				</Card>
			</div>

			<div use:scrollReveal={{ delay: 0.2 }}>
				<Card>
					<IconBox>
						{#snippet icon()}
							<Users size={32} />
						{/snippet}
					</IconBox>
					<h3 class="heading-3 mb-4">Community</h3>
					<p class="text-body-secondary">
						Building relationships with musicians and collectors who share our love for electronic
						instruments.
					</p>
				</Card>
			</div>

			<div use:scrollReveal={{ delay: 0.3 }}>
				<Card>
					<IconBox color="magenta">
						{#snippet icon()}
							<Award size={32} />
						{/snippet}
					</IconBox>
					<h3 class="heading-3 mb-4">Quality</h3>
					<p class="text-body-secondary">
						We don't compromise on quality. Every repair is done right, using proper techniques and
						quality components.
					</p>
				</Card>
			</div>
		</div>
	</Container>
</section>

<!-- Team CTA Section -->
<section class="bg-[--color-surface-elevated] py-20 md:py-32">
	<Container size="md">
		<div class="cta-box" use:scrollReveal={{ y: 20, duration: 0.6 }}>
			<h2 class="heading-2 mb-6">Meet Our Team</h2>
			<p class="text-lead mb-8">
				Get to know the experts behind Irregular Instruments who bring your gear back to life.
			</p>
			<Button variant="primary" href="/about/team" size="lg">View Team</Button>
		</div>
	</Container>
</section>

<!-- Contact CTA Section -->
<section class="py-20 md:py-32">
	<Container size="md">
		<div class="text-center" use:scrollReveal={{ y: 20, duration: 0.6 }}>
			<h2 class="heading-2 mb-6">Ready to Work Together?</h2>
			<p class="text-lead mb-8">
				Get in touch to discuss your synth repair and circuit care needs. We're here to help.
			</p>
			<div class="flex flex-wrap justify-center gap-4">
				<Button variant="primary" href="/contact" size="lg">Contact Us</Button>
				<Button variant="outline" href="/blog" size="lg">View Our Work</Button>
			</div>
		</div>
	</Container>
</section>
