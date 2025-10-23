<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		class?: string;
	}

	let { children, class: className }: Props = $props();

	const baseStyles =
		'border border-[--color-steel] bg-[--color-void]/50 p-6 transition-colors duration-300 hover:border-[--color-cyan]/30';

	const cardClass = $derived(`${baseStyles} ${className || ''}`);
</script>

<div class={cardClass}>
	{@render children()}
</div>
