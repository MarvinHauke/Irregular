<script lang="ts">
	/**
	 * Button Component
	 *
	 * A versatile button component that automatically renders as either a `<button>` or `<a>` tag
	 * based on the presence of an `href` prop. Supports multiple visual variants and sizes.
	 *
	 * @component
	 * @example
	 * ```svelte
	 * <!-- As a button -->
	 * <Button variant="primary" size="lg" onclick={() => console.log('clicked')}>
	 *   Click Me
	 * </Button>
	 *
	 * <!-- As a link -->
	 * <Button variant="outline" href="/services">
	 *   View Services
	 * </Button>
	 * ```
	 */
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes, HTMLAnchorAttributes } from 'svelte/elements';
	import { resolve } from '$app/paths';

	/**
	 * Props for button element rendering
	 * @interface ButtonProps
	 */
	interface ButtonProps extends HTMLButtonAttributes {
		/** Visual style variant */
		variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
		/** Size of the button */
		size?: 'sm' | 'md' | 'lg';
		/** Content to render inside the button */
		children: Snippet;
		/** Additional CSS classes */
		class?: string;
		/** Explicitly prevent href (button only) */
		href?: never;
	}

	/**
	 * Props for anchor element rendering
	 * @interface LinkProps
	 */
	interface LinkProps extends HTMLAnchorAttributes {
		/** Visual style variant */
		variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
		/** Size of the link button */
		size?: 'sm' | 'md' | 'lg';
		/** Content to render inside the link */
		children: Snippet;
		/** Additional CSS classes */
		class?: string;
		/** URL to navigate to (makes this render as <a>) */
		href: string;
	}

	/** Union type of all possible props */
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
