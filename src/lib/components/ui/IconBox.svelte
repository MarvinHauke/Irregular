<script lang="ts">
	import type { Snippet } from 'svelte';

	/**
	 * IconBox component props
	 * @interface Props
	 */
	interface Props {
		/** Icon snippet to render (typically a lucide-svelte icon) */
		icon: Snippet;
		/** Color theme for the icon (cyan or magenta) */
		color?: 'cyan' | 'magenta';
		/** Additional CSS classes to apply */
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
