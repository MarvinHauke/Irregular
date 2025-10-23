<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes, HTMLAnchorAttributes } from 'svelte/elements';
	import { resolve } from '$app/paths';

	interface ButtonProps extends HTMLButtonAttributes {
		variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
		size?: 'sm' | 'md' | 'lg';
		children: Snippet;
		class?: string;
		href?: never;
	}

	interface LinkProps extends HTMLAnchorAttributes {
		variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
		size?: 'sm' | 'md' | 'lg';
		children: Snippet;
		class?: string;
		href: string;
	}

	type Props = ButtonProps | LinkProps;

	let { variant = 'primary', size = 'md', children, class: className, ...rest }: Props = $props();

	const baseStyles =
		'inline-flex items-center justify-center font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[--color-cyan] focus:ring-offset-2 focus:ring-offset-[--color-noir]';

	const variants = {
		primary: 'bg-[--color-cyan] text-[--color-noir] hover:bg-[--color-cyan]/90',
		secondary: 'bg-[--color-magenta] text-white hover:bg-[--color-magenta]/90',
		outline:
			'border-2 border-[--color-cyan] text-[--color-cyan] hover:bg-[--color-cyan] hover:text-[--color-noir]',
		ghost: 'text-[--color-fog] hover:bg-[--color-slate] hover:text-[--color-cyan]'
	};

	const sizes = {
		sm: 'px-4 py-2 text-sm',
		md: 'px-6 py-3 text-base',
		lg: 'px-8 py-4 text-lg'
	};

	const buttonClass = $derived(
		`${baseStyles} ${variants[variant]} ${sizes[size]} ${className || ''}`
	);
</script>

{#if 'href' in rest && rest.href}
	<a href={resolve(rest.href)} class={buttonClass} {...rest}>
		{@render children()}
	</a>
{:else}
	<button class={buttonClass} {...rest}>
		{@render children()}
	</button>
{/if}
