<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

	interface Props {
		variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'nav' | 'nav-mobile';
		size?: 'sm' | 'md' | 'lg';
		children: Snippet;
		class?: string;
		href?: string;
		active?: boolean;
		type?: HTMLButtonAttributes['type'];
		onclick?: (event: MouseEvent) => void;
		disabled?: boolean;
		'aria-label'?: string;
		'aria-expanded'?: boolean;
	}

	let {
		variant = 'primary',
		size = 'md',
		children,
		class: className,
		active = false,
		href,
		type,
		...rest
	}: Props = $props();

	const baseStyles =
		'inline-flex items-center justify-center rounded-md font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--color-bg)] focus:ring-[var(--color-accent)]';

	const variants = {
		primary: 'bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)]',
		secondary: 'bg-[var(--color-text)] text-white hover:bg-[var(--color-text-muted)]',
		outline:
			'border border-[var(--color-border-strong)] bg-transparent text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]',
		ghost: 'bg-transparent text-[var(--color-accent)] hover:bg-[var(--color-surface-muted)]',
		nav: '',
		'nav-mobile': ''
	};

	const sizes = {
		sm: 'px-3 py-1.5 text-sm',
		md: 'px-5 py-2.5 text-base',
		lg: 'px-6 py-3 text-base md:text-lg'
	};

	const navClass = $derived(
		variant === 'nav'
			? `font-medium transition-colors duration-200 ${
					active ? 'text-[var(--color-accent)]' : 'text-[var(--color-text)] hover:text-[var(--color-accent)]'
				} ${className || ''}`
			: variant === 'nav-mobile'
				? `block rounded-md px-4 py-3 font-medium transition-colors duration-200 ${
						active
							? 'bg-[var(--color-surface-muted)] text-[var(--color-accent)]'
							: 'text-[var(--color-text)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-accent)]'
					} ${className || ''}`
				: ''
	);

	const buttonClass = $derived(
		variant === 'nav' || variant === 'nav-mobile'
			? navClass
			: `${baseStyles} ${variants[variant]} ${sizes[size]} ${className || ''}`
	);
</script>

{#if href}
	<a {href} class={buttonClass} {...rest as unknown as HTMLAnchorAttributes}>
		{@render children()}
	</a>
{:else}
	<button {type} class={buttonClass} {...rest as unknown as HTMLButtonAttributes}>
		{@render children()}
	</button>
{/if}
