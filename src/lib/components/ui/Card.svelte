<script lang="ts">
	/**
	 * Card Component
	 *
	 * A container component with dark background, subtle borders, and hover effects.
	 * Provides visual elevation and grouping for related content.
	 *
	 * @component
	 * @example
	 * ```svelte
	 * <Card class="hover:shadow-lg">
	 *   <h3>Service Title</h3>
	 *   <p>Service description goes here</p>
	 * </Card>
	 * ```
	 */
	import type { Snippet } from 'svelte';

	/**
	 * Card component props
	 * @interface Props
	 */
	interface Props {
		/** Content to render inside the card */
		children: Snippet;
		/** Additional CSS classes to apply */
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
