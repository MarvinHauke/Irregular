<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		class?: string;
	}

	let { children, class: className }: Props = $props();

	const baseStyles =
		'rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors duration-200 hover:border-[var(--color-border-strong)]';

	const cardClass = $derived(`${baseStyles} ${className || ''}`);
</script>

<div class={cardClass}>
	{@render children()}
</div>
