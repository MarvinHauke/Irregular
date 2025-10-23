<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		size?: 'sm' | 'md' | 'lg' | 'full';
		children: Snippet;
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
