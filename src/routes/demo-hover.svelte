<script lang="ts">
	import { Button, Card, Container } from '$lib';
	import { Wrench, Settings, Zap } from 'lucide-svelte';

	let selectedTab = $state('tab1');
	let selectedCard = $state<string | null>(null);
	let selectedButton = $state<string | null>('btn1');
</script>

<Container size="lg" class="py-12">
	<!-- Header -->
	<div class="mb-16 text-center">
		<h1 class="heading-1 glow-cyan text-[var(--color-cyan)] mb-4">HOVER SYSTEM DEMO</h1>
		<p class="text-hero">Interactive hover and highlight effects</p>
	</div>

	<!-- Button Variants -->
	<section class="mb-16">
		<h2 class="heading-3 mb-8 text-[var(--color-cyan)]">Button Variants</h2>
		<div class="flex flex-wrap gap-4">
			<Button variant="primary" size="lg">Primary Button</Button>
			<Button variant="secondary" size="lg">Secondary Button</Button>
			<Button variant="outline" size="lg">Outline Button</Button>
			<Button variant="ghost" size="lg">Ghost Button</Button>
		</div>

		<div class="mt-6 flex flex-wrap gap-4">
			<Button variant="primary" size="md">Medium</Button>
			<Button variant="secondary" size="md">Medium</Button>
			<Button variant="outline" size="sm">Small</Button>
			<Button variant="ghost" size="sm">Small</Button>
		</div>
	</section>

	<!-- Selectable Buttons with Magenta Indicator -->
	<section class="mb-16">
		<h2 class="heading-3 mb-8 text-[var(--color-cyan)]">Selectable Buttons (Sequencer Style)</h2>
		<p class="text-body mb-6">Click buttons to select. Selected buttons show a magenta underline glow.</p>
		<div class="flex flex-wrap gap-4">
			<div class="relative">
				<Button
					variant="primary"
					size="lg"
					onclick={() => selectedButton = selectedButton === 'btn1' ? null : 'btn1'}
				>
					Step 1
				</Button>
				{#if selectedButton === 'btn1'}
					<span
						class="absolute -bottom-[6px] left-0 h-[3px] w-full bg-[var(--color-magenta)]"
						style="
							box-shadow:
								0 0 8px rgba(182, 1, 4, 0.8),
								0 0 15px rgba(182, 1, 4, 0.5),
								0 2px 10px rgba(182, 1, 4, 0.4);
						"
					></span>
				{/if}
			</div>

			<div class="relative">
				<Button
					variant="outline"
					size="lg"
					onclick={() => selectedButton = selectedButton === 'btn2' ? null : 'btn2'}
				>
					Step 2
				</Button>
				{#if selectedButton === 'btn2'}
					<span
						class="absolute -bottom-[6px] left-0 h-[3px] w-full bg-[var(--color-magenta)]"
						style="
							box-shadow:
								0 0 8px rgba(182, 1, 4, 0.8),
								0 0 15px rgba(182, 1, 4, 0.5),
								0 2px 10px rgba(182, 1, 4, 0.4);
						"
					></span>
				{/if}
			</div>

			<div class="relative">
				<Button
					variant="ghost"
					size="lg"
					onclick={() => selectedButton = selectedButton === 'btn3' ? null : 'btn3'}
				>
					Step 3
				</Button>
				{#if selectedButton === 'btn3'}
					<span
						class="absolute -bottom-[6px] left-0 h-[3px] w-full bg-[var(--color-magenta)]"
						style="
							box-shadow:
								0 0 8px rgba(182, 1, 4, 0.8),
								0 0 15px rgba(182, 1, 4, 0.5),
								0 2px 10px rgba(182, 1, 4, 0.4);
						"
					></span>
				{/if}
			</div>

			<div class="relative">
				<Button
					variant="secondary"
					size="lg"
					onclick={() => selectedButton = selectedButton === 'btn4' ? null : 'btn4'}
				>
					Step 4
				</Button>
				{#if selectedButton === 'btn4'}
					<span
						class="absolute -bottom-[6px] left-0 h-[3px] w-full bg-[var(--color-magenta)]"
						style="
							box-shadow:
								0 0 8px rgba(182, 1, 4, 0.8),
								0 0 15px rgba(182, 1, 4, 0.5),
								0 2px 10px rgba(182, 1, 4, 0.4);
						"
					></span>
				{/if}
			</div>
		</div>
	</section>

	<!-- Text Glow Effects -->
	<section class="mb-16">
		<h2 class="heading-3 mb-8 text-[var(--color-cyan)]">Text Glow Effects</h2>
		<div class="space-y-4">
			<h3 class="heading-2 glow-cyan text-[var(--color-cyan)]">CYAN GLOW</h3>
			<h3 class="heading-2 glow-orange text-[var(--color-orange)]">ORANGE GLOW</h3>
			<h3 class="heading-2 glow-magenta text-[var(--color-magenta)]">MAGENTA GLOW</h3>
		</div>
	</section>

	<!-- Border Glow Effects -->
	<section class="mb-16">
		<h2 class="heading-3 mb-8 text-[var(--color-cyan)]">Border Glow Effects</h2>
		<div class="grid grid-cols-1 gap-6 md:grid-cols-3">
			<div class="border border-[var(--color-cyan)] border-glow-cyan p-6 text-center">
				<p class="text-body">Cyan Border Glow</p>
			</div>
			<div class="border border-[var(--color-orange)] border-glow-orange p-6 text-center">
				<p class="text-body">Orange Border Glow</p>
			</div>
			<div class="border border-[var(--color-magenta)] border-glow-magenta p-6 text-center">
				<p class="text-body">Magenta Border Glow</p>
			</div>
		</div>
	</section>

	<!-- Hover Underline Links -->
	<section class="mb-16">
		<h2 class="heading-3 mb-8 text-[var(--color-cyan)]">Hover Underline Links</h2>
		<div class="flex flex-wrap gap-8 text-lg">
			<a href="#" class="hover-underline-cyan text-[var(--color-fog)] transition-colors">
				Cyan Underline
			</a>
			<a href="#" class="hover-underline-orange text-[var(--color-fog)] transition-colors">
				Orange Underline
			</a>
			<a href="#" class="hover-underline-magenta text-[var(--color-fog)] transition-colors">
				Magenta Underline
			</a>
		</div>
	</section>

	<!-- Selected States -->
	<section class="mb-16">
		<h2 class="heading-3 mb-8 text-[var(--color-cyan)]">Selected/Active States</h2>
		<div class="grid grid-cols-1 gap-4 md:grid-cols-3">
			<div class="border selected-cyan p-6 text-center">
				<p class="text-body font-bold text-[var(--color-cyan)]">Selected Cyan</p>
			</div>
			<div class="border selected-orange p-6 text-center">
				<p class="text-body font-bold text-[var(--color-orange)]">Selected Orange</p>
			</div>
			<div class="border selected-magenta p-6 text-center">
				<p class="text-body font-bold text-[var(--color-magenta)]">Selected Magenta</p>
			</div>
		</div>
	</section>

	<!-- Interactive Cards -->
	<section class="mb-16">
		<h2 class="heading-3 mb-8 text-[var(--color-cyan)]">Interactive Card Hover</h2>
		<div class="grid grid-cols-1 gap-6 md:grid-cols-3">
			<button
				class="
					border border-[var(--color-steel)] card-hover-cyan p-6 text-left
					{selectedCard === 'card1' ? 'selected-cyan' : ''}
				"
				onclick={() => (selectedCard = selectedCard === 'card1' ? null : 'card1')}
			>
				<Wrench class="mb-4 h-8 w-8 text-[var(--color-cyan)]" />
				<h3 class="heading-5 mb-2">Repair Services</h3>
				<p class="text-small">Click to select</p>
			</button>

			<button
				class="
					border border-[var(--color-steel)] card-hover-orange p-6 text-left
					{selectedCard === 'card2' ? 'selected-orange' : ''}
				"
				onclick={() => (selectedCard = selectedCard === 'card2' ? null : 'card2')}
			>
				<Settings class="mb-4 h-8 w-8 text-[var(--color-orange)]" />
				<h3 class="heading-5 mb-2">Maintenance</h3>
				<p class="text-small">Click to select</p>
			</button>

			<button
				class="
					border border-[var(--color-steel)] card-hover-magenta p-6 text-left
					{selectedCard === 'card3' ? 'selected-magenta' : ''}
				"
				onclick={() => (selectedCard = selectedCard === 'card3' ? null : 'card3')}
			>
				<Zap class="mb-4 h-8 w-8 text-[var(--color-magenta)]" />
				<h3 class="heading-5 mb-2">Modifications</h3>
				<p class="text-small">Click to select</p>
			</button>
		</div>
	</section>

	<!-- Tabs -->
	<section class="mb-16">
		<h2 class="heading-3 mb-8 text-[var(--color-cyan)]">Tab Interface</h2>
		<div class="border-b border-[var(--color-steel)]">
			<div class="flex gap-2">
				<button
					class="
						px-6 py-3 transition-all
						{selectedTab === 'tab1' ? 'selected-cyan' : 'hover-underline-orange'}
					"
					onclick={() => (selectedTab = 'tab1')}
				>
					Tab One
				</button>
				<button
					class="
						px-6 py-3 transition-all
						{selectedTab === 'tab2' ? 'selected-cyan' : 'hover-underline-orange'}
					"
					onclick={() => (selectedTab = 'tab2')}
				>
					Tab Two
				</button>
				<button
					class="
						px-6 py-3 transition-all
						{selectedTab === 'tab3' ? 'selected-cyan' : 'hover-underline-orange'}
					"
					onclick={() => (selectedTab = 'tab3')}
				>
					Tab Three
				</button>
			</div>
		</div>

		<div class="mt-8 rounded border border-[var(--color-steel)] p-8">
			{#if selectedTab === 'tab1'}
				<h3 class="heading-4 mb-4">Tab One Content</h3>
				<p class="text-body">This is the content for the first tab.</p>
			{:else if selectedTab === 'tab2'}
				<h3 class="heading-4 mb-4">Tab Two Content</h3>
				<p class="text-body">This is the content for the second tab.</p>
			{:else}
				<h3 class="heading-4 mb-4">Tab Three Content</h3>
				<p class="text-body">This is the content for the third tab.</p>
			{/if}
		</div>
	</section>

	<!-- Icon Buttons -->
	<section class="mb-16">
		<h2 class="heading-3 mb-8 text-[var(--color-cyan)]">Icon Buttons</h2>
		<div class="flex gap-4">
			<button
				class="
					active:scale-95 rounded border border-[var(--color-steel)] p-3
					transition-all duration-300
					hover:border-[var(--color-orange)]
					hover:shadow-[0_0_15px_rgba(193,107,55,0.4)]
				"
			>
				<Wrench class="h-6 w-6" />
			</button>

			<button
				class="
					active:scale-95 rounded border border-[var(--color-steel)] p-3
					transition-all duration-300
					hover:border-[var(--color-cyan)]
					hover:shadow-[0_0_15px_rgba(231,212,105,0.4)]
				"
			>
				<Settings class="h-6 w-6" />
			</button>

			<button
				class="
					active:scale-95 rounded border border-[var(--color-steel)] p-3
					transition-all duration-300
					hover:border-[var(--color-magenta)]
					hover:shadow-[0_0_15px_rgba(182,1,4,0.4)]
				"
			>
				<Zap class="h-6 w-6" />
			</button>
		</div>
	</section>

	<!-- Navigation Example -->
	<section class="mb-16">
		<h2 class="heading-3 mb-8 text-[var(--color-cyan)]">Navigation Links</h2>
		<nav class="flex flex-wrap gap-8">
			<a
				href="#"
				class="hover-underline-cyan text-lg text-[var(--color-cyan)] transition-colors"
			>
				Active Page
			</a>
			<a href="#" class="hover-underline-orange text-lg text-[var(--color-fog)] transition-colors">
				Services
			</a>
			<a href="#" class="hover-underline-orange text-lg text-[var(--color-fog)] transition-colors">
				About
			</a>
			<a href="#" class="hover-underline-orange text-lg text-[var(--color-fog)] transition-colors">
				Contact
			</a>
		</nav>
	</section>

	<!-- Documentation Link -->
	<section class="cta-box">
		<h2 class="heading-3 mb-4 text-[var(--color-cyan)]">Want to learn more?</h2>
		<p class="text-body mb-6">
			Check out the HOVER_SYSTEM.md file for complete documentation and usage examples.
		</p>
		<Button variant="primary" href="/">Back to Home</Button>
	</section>
</Container>
