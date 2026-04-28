<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		icon: Snippet;
		/** Kept for API compatibility; color is now fixed to the theme accent. */
		color?: string;
		class?: string;
	}

	let { icon, class: className }: Props = $props();

	const boxClass = $derived(
		`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-md bg-[var(--color-accent-soft)] text-[var(--color-accent)] ${className || ''}`
	);
</script>

<div class={boxClass}>
	{@render icon()}
</div>
