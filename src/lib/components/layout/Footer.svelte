<script lang="ts">
	import Container from '../ui/Container.svelte';

	const currentYear = new Date().getFullYear();
</script>

<footer class="mt-24 border-t border-[var(--color-border)] bg-[var(--color-surface)] py-10">
	<Container>
		{#snippet children()}
			<div
				class="flex flex-col items-center justify-between gap-4 text-sm text-[var(--color-text-muted)] md:flex-row"
			>
				<div>
					<span class="font-semibold text-[var(--color-text)]">Irregular Instruments</span>
				</div>

				<div class="flex gap-6">
					<a href="/impressum" class="transition-colors hover:text-[var(--color-accent)]">Impressum</a>
					<a href="/datenschutz" class="transition-colors hover:text-[var(--color-accent)]">
						Datenschutz
					</a>
				</div>

				<div>
					<p>&copy; {currentYear} Marvin Hauke</p>
				</div>
			</div>
		{/snippet}
	</Container>
</footer>
