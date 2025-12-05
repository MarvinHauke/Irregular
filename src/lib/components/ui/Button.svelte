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
		variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'nav' | 'nav-mobile';
		/** Size of the button */
		size?: 'sm' | 'md' | 'lg';
		/** Content to render inside the button */
		children: Snippet;
		/** Additional CSS classes */
		class?: string;
		/** Explicitly prevent href (button only) */
		href?: never;
		/** Active state for nav variant */
		active?: boolean;
	}

	/**
	 * Props for anchor element rendering
	 * @interface LinkProps
	 */
	interface LinkProps extends HTMLAnchorAttributes {
		/** Visual style variant */
		variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'nav' | 'nav-mobile';
		/** Size of the link button */
		size?: 'sm' | 'md' | 'lg';
		/** Content to render inside the link */
		children: Snippet;
		/** Additional CSS classes */
		class?: string;
		/** URL to navigate to (makes this render as <a>) */
		href: string;
		/** Active state for nav variant */
		active?: boolean;
	}

	/** Union type of all possible props */
	type Props = ButtonProps | LinkProps;

	let { variant = 'primary', size = 'md', children, class: className, active = false, ...rest }: Props = $props();

	const baseStyles =
		'inline-flex items-center justify-center font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[--color-noir] uppercase tracking-wide';

	const variants = {
		primary:
			'bg-[--color-cyan] text-[--color-noir] hover:bg-[--color-magenta] hover:text-[--color-fog] hover:shadow-[0_0_20px_rgba(182,1,4,0.6)] focus:ring-[--color-cyan] active:scale-95',
		secondary:
			'bg-[--color-magenta] text-[--color-fog] hover:brightness-125 hover:shadow-[0_0_20px_rgba(182,1,4,0.6)] focus:ring-[--color-magenta] active:scale-95',
		outline:
			'border-2 border-[--color-cyan] text-[--color-cyan] bg-transparent hover:border-[--color-magenta] hover:text-[--color-magenta] hover:shadow-[0_0_20px_rgba(182,1,4,0.5)] focus:ring-[--color-cyan] active:scale-95',
		ghost:
			'text-[--color-fog] bg-transparent hover:bg-[--color-slate] hover:text-[--color-magenta] hover:shadow-[0_0_15px_rgba(182,1,4,0.4)] focus:ring-[--color-magenta] active:scale-95',
		nav: '',
		'nav-mobile': ''
	};

	const sizes = {
		sm: 'px-4 py-2 text-sm',
		md: 'px-6 py-3 text-base',
		lg: 'px-8 py-4 text-lg'
	};

	const navClass = $derived(
		variant === 'nav'
			? `group relative font-medium tracking-wide uppercase ${
					active
						? 'glow-magenta text-[--color-magenta]'
						: 'text-[--color-fog] hover:text-[--color-magenta] transition-[color,text-shadow] duration-300 ease-in-out hover:[text-shadow:0_0_10px_rgba(182,1,4,0.8),0_0_20px_rgba(182,1,4,0.5),0_0_30px_rgba(182,1,4,0.3)]'
			  } ${className || ''}`
			: variant === 'nav-mobile'
				? `block py-3 px-4 font-medium tracking-wide uppercase ${
						active
							? 'glow-magenta text-[--color-magenta] bg-[--color-magenta]/5 border-l-4 border-[--color-magenta]'
							: 'text-[--color-fog] hover:text-[--color-magenta] transition-[color,background-color,text-shadow] duration-300 ease-in-out hover:[text-shadow:0_0_10px_rgba(182,1,4,0.8),0_0_20px_rgba(182,1,4,0.5),0_0_30px_rgba(182,1,4,0.3)] hover:bg-[--color-slate]/50'
					} ${className || ''}`
				: ''
	);

	const buttonClass = $derived(
		variant === 'nav' || variant === 'nav-mobile'
			? navClass
			: `${baseStyles} ${variants[variant]} ${sizes[size]} ${className || ''}`
	);
</script>

{#if 'href' in rest && rest.href}
	<a href={resolve(rest.href)} class={buttonClass} {...rest}>
		{@render children()}
		{#if variant === 'nav' && active}
			<span
				class="absolute -bottom-[18px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rounded-full bg-[--color-magenta]"
				style="
					box-shadow:
						0 0 4px 1px rgba(182, 1, 4, 1),
						0 0 8px 2px rgba(182, 1, 4, 0.8),
						0 0 16px 3px rgba(182, 1, 4, 0.6),
						0 4px 24px 4px rgba(182, 1, 4, 0.5),
						0 6px 32px 6px rgba(182, 1, 4, 0.3);
				"
			></span>
		{/if}
		{#if variant === 'nav' && !active}
			<span
				class="absolute -bottom-[18px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rounded-full bg-[--color-magenta] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
				style="
					box-shadow:
						0 0 4px 1px rgba(182, 1, 4, 1),
						0 0 8px 2px rgba(182, 1, 4, 0.8),
						0 0 16px 3px rgba(182, 1, 4, 0.6),
						0 4px 24px 4px rgba(182, 1, 4, 0.5),
						0 6px 32px 6px rgba(182, 1, 4, 0.3);
				"
			></span>
		{/if}
	</a>
{:else}
	<button class={buttonClass} {...rest}>
		{@render children()}
	</button>
{/if}
