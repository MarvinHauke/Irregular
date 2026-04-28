<script lang="ts">
	import { Container, Card, Button } from '$lib';
	import { Mail, Linkedin, Github, ArrowLeft, User } from 'lucide-svelte';

	interface TeamMember {
		name: string;
		role: string;
		bio: string;
		image?: string;
		email?: string;
		linkedin?: string;
		github?: string;
		profileUrl?: string;
	}

	const teamMembers: TeamMember[] = [
		{
			name: 'Marvin Hauke',
			role: 'Founder & Lead Technician',
			bio: 'Expert in synth repair and circuit care with years of experience restoring vintage and modern instruments.',
			email: 'marvin@irregular-instruments.com',
			profileUrl: '/about/team/marvin-hauek'
		}
	];
</script>

<svelte:head>
	<title>Our Team - Irregular Instruments</title>
	<meta
		name="description"
		content="Meet the team behind Irregular Instruments. Expert synth repair and circuit care specialists."
	/>
</svelte:head>

<section class="py-20 md:py-32">
	<Container>
		<!-- Breadcrumb / Back link -->
		<div class="mb-8">
			<a
				href="/about"
				class="inline-flex items-center gap-2 text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-cyan)]"
			>
				<ArrowLeft size={20} />
				<span>Back to About</span>
			</a>
		</div>

		<div class="mb-16 text-center">
			<h1 class="heading-1 mb-6">
				<span class="text-[var(--color-cyan)]">OUR</span> TEAM
			</h1>
			<p class="text-lead mx-auto max-w-2xl">
				Meet the passionate experts dedicated to bringing your synthesizers back to life.
			</p>
		</div>

		<div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
			{#each teamMembers as member}
				<Card>
					<div class="mb-6">
						{#if member.image}
							<img
								src={member.image}
								alt={member.name}
								class="mb-4 h-48 w-full rounded-lg object-cover"
							/>
						{:else}
							<div
								class="mb-4 flex h-48 w-full items-center justify-center rounded-lg bg-[var(--color-surface-elevated)]"
							>
								<span class="text-6xl font-bold text-[var(--color-cyan)]">
									{member.name
										.split(' ')
										.map((n) => n[0])
										.join('')}
								</span>
							</div>
						{/if}
					</div>

					<h3 class="heading-3 mb-2">{member.name}</h3>
					<p class="text-body-secondary mb-4 font-semibold">{member.role}</p>
					<p class="text-body-secondary mb-6">{member.bio}</p>

					{#if member.profileUrl}
						<div class="mb-6">
							<Button variant="outline" href={member.profileUrl} size="sm">
								<User size={16} class="mr-2" />
								View Full Profile
							</Button>
						</div>
					{/if}

					<div class="flex gap-4">
						{#if member.email}
							<a
								href="mailto:{member.email}"
								class="text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-cyan)]"
								aria-label="Email {member.name}"
							>
								<Mail size={20} />
							</a>
						{/if}
						{#if member.linkedin}
							<a
								href={member.linkedin}
								target="_blank"
								rel="noopener noreferrer"
								class="text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-cyan)]"
								aria-label="{member.name} on LinkedIn"
							>
								<Linkedin size={20} />
							</a>
						{/if}
						{#if member.github}
							<a
								href={member.github}
								target="_blank"
								rel="noopener noreferrer"
								class="text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-cyan)]"
								aria-label="{member.name} on GitHub"
							>
								<Github size={20} />
							</a>
						{/if}
					</div>
				</Card>
			{/each}
		</div>
	</Container>
</section>
