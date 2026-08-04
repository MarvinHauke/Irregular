<script lang="ts">
	import { Container, Card, Button, IconBox } from '$lib';
	import { Mail } from 'lucide-svelte';

	const contactEmail = 'info@irregular-instruments.com';

	let name = $state('');
	let email = $state('');
	let message = $state('');

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		const subject = `Website inquiry from ${name}`;
		const body = `${message}\n\n— ${name} (${email})`;
		const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

		window.location.href = mailto;
	}
</script>

<svelte:head>
	<title>Contact - Irregular Instruments</title>
	<meta
		name="description"
		content="Get in touch with Irregular Instruments about synth repair, restoration, or a custom electronics project."
	/>
</svelte:head>

<!-- Hero Section -->
<section class="py-20 md:py-32">
	<Container>
		<div class="text-center">
			<div class="mx-auto mb-8 inline-block">
				<IconBox>
					{#snippet icon()}
						<Mail size={32} />
					{/snippet}
				</IconBox>
			</div>
			<h1 class="heading-1 mb-6">
				<span class="text-[var(--color-cyan)]">GET</span> IN TOUCH
			</h1>
			<p class="text-hero mx-auto max-w-2xl">
				Have an instrument that needs help, or a project in mind? Send us a message and we'll get
				back to you.
			</p>
		</div>
	</Container>
</section>

<!-- Form Section -->
<section class="pb-20 md:pb-32">
	<Container size="md">
		<Card class="mx-auto max-w-xl">
			<form onsubmit={handleSubmit} class="space-y-6">
				<div>
					<label for="name" class="mb-2 block text-sm font-medium text-[var(--color-text)]">
						Name
					</label>
					<input
						id="name"
						name="name"
						type="text"
						required
						bind:value={name}
						class="block w-full rounded-md border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] shadow-sm focus:border-[var(--color-accent)] focus:ring-[var(--color-accent)]"
					/>
				</div>

				<div>
					<label for="email" class="mb-2 block text-sm font-medium text-[var(--color-text)]">
						Email
					</label>
					<input
						id="email"
						name="email"
						type="email"
						required
						bind:value={email}
						class="block w-full rounded-md border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] shadow-sm focus:border-[var(--color-accent)] focus:ring-[var(--color-accent)]"
					/>
				</div>

				<div>
					<label for="message" class="mb-2 block text-sm font-medium text-[var(--color-text)]">
						Message
					</label>
					<textarea
						id="message"
						name="message"
						rows="5"
						required
						bind:value={message}
						class="block w-full rounded-md border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] shadow-sm focus:border-[var(--color-accent)] focus:ring-[var(--color-accent)]"
					></textarea>
				</div>

				<Button type="submit" variant="primary" size="lg" class="w-full">Send Message</Button>
			</form>
		</Card>

		<p class="text-body-secondary mt-8 text-center">
			Prefer email? Reach us directly at
			<a
				href="mailto:{contactEmail}"
				class="text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
			>
				{contactEmail}
			</a>
		</p>
	</Container>
</section>
