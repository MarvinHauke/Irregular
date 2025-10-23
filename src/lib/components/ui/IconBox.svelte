<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		icon: Snippet;
		color?: 'cyan' | 'magenta';
		class?: string;
	}

	let { icon, color = 'cyan', class: className }: Props = $props();

	const colorClasses = {
		cyan: 'text-[--color-cyan]',
		magenta: 'text-[--color-magenta]'
	};

	const boxClass = $derived(
		`mb-6 flex h-16 w-16 items-center justify-center bg-[--color-slate] ${className || ''}`
	);
</script>

<div class={boxClass}>
	<div class={colorClasses[color]}>
		{@render icon()}
	</div>
</div>
