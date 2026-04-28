<script lang="ts">
	import { Container, Card, Button, IconBox } from '$lib';
	import {
		ArrowLeft,
		Mail,
		Github,
		Wrench,
		Code,
		Cpu,
		GraduationCap,
		Music,
		Zap
	} from 'lucide-svelte';

	interface Experience {
		title: string;
		company: string;
		location: string;
		period: string;
		description: string;
		highlights?: string[];
	}

	interface Skill {
		category: string;
		items: string[];
		icon?: any;
		color?: 'cyan' | 'magenta' | 'yellow' | 'orange';
	}

	const experiences: Experience[] = [
		{
			title: 'Electronics & Software Developer',
			company: 'Pikes GmbH',
			location: 'Großlöbichau/Jena',
			period: '05/2024 - 04/2025',
			description:
				'Specialized in AGV development and TwinSAFE applications using TwinCAT3 for automated guided vehicle systems.',
			highlights: ['TwinCAT3 PLC Programming', 'AGV Development', 'TwinSAFE Safety Systems']
		},
		{
			title: 'Electronics Specialist',
			company: 'Third Element Aviation GmbH',
			location: 'Bielefeld',
			period: '03/2021 - 02/2024',
			description:
				'Production and development of electronic assemblies and embedded software for unmanned aerial vehicles (UAVs).',
			highlights: ['Embedded Software Development', 'Electronic Assembly Production', 'UAV Systems']
		},
		{
			title: 'Freelance Developer & Educator',
			company: 'Potthoff e.V. & Independent',
			location: 'Bielefeld',
			period: '07/2019 - 03/2021',
			description:
				'Teaching electrical engineering to apprentices while developing and repairing electronic musical instruments.',
			highlights: [
				'Electrical Engineering Education',
				'Musical Instrument Development',
				'Circuit Repair & Design'
			]
		},
		{
			title: 'Electronics Specialist for Optical Systems',
			company: 'Canfield Scientific GmbH',
			location: 'Bielefeld',
			period: '02/2019 - 06/2019',
			description: 'Production and service for advanced optical imaging systems.',
			highlights: ['Optical System Production', 'Service & Maintenance', 'Quality Control']
		}
	];

	const skills: Skill[] = [
		{
			category: 'Software Development',
			items: ['C/C++', 'Python', 'Bash', 'Lua', 'JavaScript', 'C#', 'Web Frameworks'],
			icon: Code,
			color: 'cyan'
		},
		{
			category: 'Hardware Development',
			items: ['PCB Design (KiCAD, Fusion 360, EasyEDA)', 'LTSpice Circuit Simulation', '3D CAD (Onshape, Fusion)', '3D Printing'],
			icon: Cpu,
			color: 'magenta'
		},
		{
			category: 'Tools & Systems',
			items: ['Linux', 'Git', 'Docker', 'TwinCAT PLC', 'Max MSP', 'vim'],
			icon: Wrench,
			color: 'yellow'
		},
		{
			category: 'Musical Electronics',
			items: ['Synthesizer Development', 'Audio Circuit Design', 'Music Production', 'Instrument Repair'],
			icon: Music,
			color: 'orange'
		}
	];

	const education = [
		{
			degree: 'Electrical Engineering',
			institution: 'FH Bielefeld',
			period: '09/2019 - 03/2022'
		},
		{
			degree: 'Electronics Technician for Devices and Systems',
			institution: 'Canfield Scientific GmbH',
			period: '02/2016 - 03/2019'
		}
	];
</script>

<svelte:head>
	<title>Marvin Hauek - Founder & Lead Technician - Irregular Instruments</title>
	<meta
		name="description"
		content="Meet Marvin Hauek, founder of Irregular Instruments. Expert in electronics, software development, and synthesizer repair with extensive experience in hardware and embedded systems."
	/>
</svelte:head>

<!-- Hero Section -->
<section class="py-20 md:py-32">
	<Container>
		<!-- Back Navigation -->
		<div class="mb-8">
			<a
				href="/about/team"
				class="inline-flex items-center gap-2 text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-cyan)]"
			>
				<ArrowLeft size={20} />
				<span>Back to Team</span>
			</a>
		</div>

		<!-- Profile Header -->
		<div class="mb-16 grid gap-12 md:grid-cols-[2fr_3fr]">
			<!-- Profile Image/Avatar -->
			<div>
				<div
					class="mb-6 flex aspect-square w-full items-center justify-center rounded-lg bg-gradient-to-br from-[var(--color-cyan)]/20 to-[var(--color-magenta)]/20 border border-[var(--color-steel)]"
				>
					<span class="text-9xl font-bold text-[var(--color-cyan)]">MH</span>
				</div>

				<!-- Contact Links -->
				<div class="flex gap-4 justify-center">
					<a
						href="mailto:marvin@irregular-instruments.com"
						class="flex items-center gap-2 rounded-lg border border-[var(--color-steel)] bg-[var(--color-void)]/50 px-4 py-2 text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-cyan)]/50 hover:text-[var(--color-cyan)]"
						aria-label="Email Marvin"
					>
						<Mail size={20} />
						<span class="text-sm">Email</span>
					</a>
					<a
						href="https://github.com/MarvinHauke"
						target="_blank"
						rel="noopener noreferrer"
						class="flex items-center gap-2 rounded-lg border border-[var(--color-steel)] bg-[var(--color-void)]/50 px-4 py-2 text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-cyan)]/50 hover:text-[var(--color-cyan)]"
						aria-label="Marvin on GitHub"
					>
						<Github size={20} />
						<span class="text-sm">GitHub</span>
					</a>
				</div>
			</div>

			<!-- Profile Info -->
			<div>
				<h1 class="heading-1 mb-4">
					Marvin <span class="text-[var(--color-cyan)]">Hauek</span>
				</h1>
				<p class="text-lead mb-6 text-[var(--color-text-secondary)]">
					Founder & Lead Technician
				</p>
				<p class="text-body mb-6">
					Electronics specialist and software developer with a passion for bringing electronic
					musical instruments to life. With extensive experience in hardware development, embedded
					systems, and circuit design, Marvin combines technical expertise with a deep love for
					synthesizers and electronic music.
				</p>
				<p class="text-body-secondary">
					From developing UAV systems to teaching electrical engineering, Marvin's diverse
					background in electronics and software development provides the perfect foundation for
					expert synth repair and custom instrument creation.
				</p>
			</div>
		</div>
	</Container>
</section>

<!-- Skills Section -->
<section class="bg-[var(--color-surface-elevated)] py-20 md:py-32">
	<Container>
		<h2 class="heading-2 mb-12 text-center">
			<span class="text-[var(--color-cyan)]">TECHNICAL</span> EXPERTISE
		</h2>
		<div class="grid gap-8 md:grid-cols-2">
			{#each skills as skill}
				<Card>
					<IconBox color={skill.color}>
						{#snippet icon()}
							<svelte:component this={skill.icon} size={32} />
						{/snippet}
					</IconBox>
					<h3 class="heading-3 mb-4">{skill.category}</h3>
					<ul class="space-y-2">
						{#each skill.items as item}
							<li class="text-body-secondary flex items-start">
								<span class="mr-2 text-[var(--color-cyan)]">•</span>
								<span>{item}</span>
							</li>
						{/each}
					</ul>
				</Card>
			{/each}
		</div>
	</Container>
</section>

<!-- Experience Section -->
<section class="py-20 md:py-32">
	<Container>
		<h2 class="heading-2 mb-12 text-center">
			<span class="text-[var(--color-cyan)]">PROFESSIONAL</span> EXPERIENCE
		</h2>
		<div class="space-y-8">
			{#each experiences as exp}
				<Card class="hover:border-[var(--color-cyan)]/50">
					<div class="mb-4 flex flex-wrap items-start justify-between gap-4">
						<div>
							<h3 class="heading-3 mb-2">{exp.title}</h3>
							<p class="text-body font-semibold text-[var(--color-cyan)]">{exp.company}</p>
							<p class="text-body-secondary text-sm">{exp.location}</p>
						</div>
						<div
							class="rounded-lg border border-[var(--color-steel)] bg-[var(--color-void)]/50 px-4 py-2 text-sm text-[var(--color-text-secondary)]"
						>
							{exp.period}
						</div>
					</div>
					<p class="text-body mb-4">{exp.description}</p>
					{#if exp.highlights && exp.highlights.length > 0}
						<div class="flex flex-wrap gap-2">
							{#each exp.highlights as highlight}
								<span
									class="rounded-lg border border-[var(--color-steel)] bg-[var(--color-void)]/50 px-3 py-1 text-xs text-[var(--color-text-secondary)]"
								>
									{highlight}
								</span>
							{/each}
						</div>
					{/if}
				</Card>
			{/each}
		</div>
	</Container>
</section>

<!-- Education Section -->
<section class="bg-[var(--color-surface-elevated)] py-20 md:py-32">
	<Container size="md">
		<h2 class="heading-2 mb-12 text-center">
			<span class="text-[var(--color-cyan)]">EDUCATION</span>
		</h2>
		<div class="space-y-6">
			{#each education as edu}
				<Card>
					<div class="flex items-start justify-between gap-4">
						<div>
							<div class="mb-2 flex items-center gap-3">
								<GraduationCap size={24} class="text-[var(--color-cyan)]" />
								<h3 class="heading-3">{edu.degree}</h3>
							</div>
							<p class="text-body text-[var(--color-text-secondary)]">{edu.institution}</p>
						</div>
						<span class="text-body-secondary text-sm whitespace-nowrap">{edu.period}</span>
					</div>
				</Card>
			{/each}
		</div>
	</Container>
</section>

<!-- Passion Section -->
<section class="py-20 md:py-32">
	<Container size="md">
		<Card class="text-center">
			<IconBox color="magenta">
				{#snippet icon()}
					<Zap size={48} />
				{/snippet}
			</IconBox>
			<h2 class="heading-2 mb-6">Beyond the Workbench</h2>
			<p class="text-body mb-6">
				When not repairing synthesizers, Marvin is deeply involved in the electronic music
				community. His hobbies include developing custom electronic musical instruments, music
				production, participating in band projects, and skateboarding.
			</p>
			<p class="text-body-secondary">
				This passion for music and electronics isn't just a hobby—it's the driving force behind
				Irregular Instruments' commitment to excellence in synth repair and restoration.
			</p>
		</Card>
	</Container>
</section>

<!-- CTA Section -->
<section class="bg-[var(--color-surface-elevated)] py-20 md:py-32">
	<Container size="md">
		<div class="text-center">
			<h2 class="heading-2 mb-6">Work With Marvin</h2>
			<p class="text-lead mb-8">
				Need expert synth repair or have questions about your gear? Get in touch to discuss your
				project.
			</p>
			<div class="flex flex-wrap justify-center gap-4">
				<Button variant="primary" href="/contact" size="lg">Contact Us</Button>
				<Button variant="outline" href="/about/team" size="lg">View Full Team</Button>
			</div>
		</div>
	</Container>
</section>
