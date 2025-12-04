<script lang="ts">
	/**
	 * Footer Component
	 *
	 * Site footer with brand name, legal links (Impressum/Datenschutz), and copyright notice.
	 * Features responsive layout that stacks on mobile and spreads horizontally on desktop.
	 *
	 * @component
	 * @example
	 * ```svelte
	 * <!-- In +layout.svelte -->
	 * <main>
	 *   <slot />
	 * </main>
	 * <Footer />
	 * ```
	 */
	import Container from '../ui/Container.svelte';

	/** Current year for copyright notice */
	const currentYear = new Date().getFullYear();
</script>

<footer class="bg-[--color-void] py-12">
	<Container>
		{#snippet children()}
			<div class="flex flex-col items-center justify-between gap-4 md:flex-row">
				<!-- Brand -->
				<div>
					<h3 class="heading-5">
						<span class="text-[--color-cyan]">IRREGULAR</span>
						INSTRUMENTS
					</h3>
				</div>

				<!-- Legal Links -->
				<div class="flex gap-6">
					<a href="/impressum" class="text-small transition-colors hover:text-[--color-cyan]">
						Impressum
					</a>
					<a href="/datenschutz" class="text-small transition-colors hover:text-[--color-cyan]">
						Datenschutz
					</a>
				</div>

				<!-- Copyright -->
				<div class="text-small">
					<p>&copy; {currentYear}</p>
				</div>
			</div>
		{/snippet}
	</Container>
</footer>
