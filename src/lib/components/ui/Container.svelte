<script lang="ts">
	/**
	 * Container Component
	 *
	 * A responsive container that centers content and provides consistent horizontal padding.
	 * Supports multiple predefined max-width sizes for flexible layouts.
	 *
	 * @component
	 * @example
	 * ```svelte
	 * <Container size="md">
	 *   <h1>Page Title</h1>
	 *   <p>Page content with proper spacing</p>
	 * </Container>
	 * ```
	 */
	import type { Snippet } from 'svelte';

	/**
	 * Container component props
	 * @interface Props
	 */
	interface Props {
		/** Maximum width of the container (sm: 768px, md: 1024px, lg: 1280px, full: 100%) */
		size?: 'sm' | 'md' | 'lg' | 'full';
		/** Content to render inside the container */
		children: Snippet;
		/** Additional CSS classes to apply */
		class?: string;
	}

	let { size = 'lg', children, class: className }: Props = $props();

	const sizes = {
		sm: 'max-w-3xl',
		md: 'max-w-5xl',
		lg: 'max-w-7xl',
		full: 'max-w-full'
	};

	const containerClass = $derived(`mx-auto px-4 sm:px-6 lg:px-8 ${sizes[size]} ${className || ''}`);
</script>

<div class={containerClass}>
	{@render children()}
</div>
