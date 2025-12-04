<script lang="ts">
	/**
	 * Navigation Component
	 *
	 * A responsive navigation bar with mobile menu support. Features fixed positioning,
	 * backdrop blur, and active link highlighting. Automatically collapses to a hamburger
	 * menu on smaller screens.
	 *
	 * @component
	 * @example
	 * ```svelte
	 * <!-- In +layout.svelte -->
	 * <Navigation />
	 * <main>
	 *   <slot />
	 * </main>
	 * ```
	 */
	import { page } from '$app/stores';
	import { resolve } from '$app/paths';
	import { Menu, X } from 'lucide-svelte';
	import Container from '../ui/Container.svelte';

	let mobileMenuOpen = $state(false);

	/**
	 * Navigation menu items
	 * @type {Array<{href: string, label: string}>}
	 */
	const navLinks = [
		{ href: '/', label: 'Home' },
		{ href: '/blog', label: 'Blog' },
		{ href: '/about', label: 'About' },
		{ href: '/contact', label: 'Contact' }
	];

	/**
	 * Check if the given path is the current active route
	 * @param {string} path - The path to check
	 * @returns {boolean} True if the path matches the current route
	 */
	function isActive(path: string): boolean {
		return $page.url.pathname === path;
	}

	/**
	 * Toggle the mobile menu open/closed state
	 */
	function toggleMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	/**
	 * Close the mobile menu
	 */
	function closeMenu() {
		mobileMenuOpen = false;
	}
</script>

<nav
	class="fixed top-0 z-50 w-full {mobileMenuOpen
		? ''
		: 'border-b border-[--color-steel]'} bg-[--color-void]/95 backdrop-blur-sm"
>
	<Container size="full">
		<div class="flex h-16 items-center justify-between">
			<!-- Logo -->
			<a href={resolve('/')} class="heading-2">
				<span class="text-[--color-cyan]">IR</span>
			</a>

			<!-- Desktop Navigation -->
			<div class="hidden md:flex md:items-center md:space-x-12 lg:space-x-16">
				{#each navLinks as link (link.href)}
					<a
						href={resolve(link.href)}
						class="relative font-medium tracking-wide uppercase transition-colors duration-200 {isActive(
							link.href
						)
							? 'text-[--color-cyan]'
							: 'text-body hover:text-[--color-cyan]'}"
					>
						{link.label}
						{#if isActive(link.href)}
							<span class="absolute -bottom-[21px] left-0 h-[2px] w-full bg-[--color-cyan]"></span>
						{/if}
					</a>
				{/each}
			</div>

			<!-- Mobile menu button -->
			<button
				onclick={toggleMenu}
				class="rounded p-2 transition-colors hover:bg-[--color-slate] hover:text-[--color-cyan] md:hidden"
				aria-label="Toggle menu"
			>
				{#if mobileMenuOpen}
					<X size={24} />
				{:else}
					<Menu size={24} />
				{/if}
			</button>
		</div>
	</Container>

	<!-- Mobile Navigation -->
	{#if mobileMenuOpen}
		<div class="border-b border-[--color-steel] md:hidden">
			<Container size="full">
				<div class="pt-7 pb-7">
					{#each navLinks as link (link.href)}
						<a
							href={resolve(link.href)}
							onclick={closeMenu}
							class="block py-1 font-medium tracking-wide uppercase transition-colors {isActive(
								link.href
							)
								? 'text-[--color-cyan]'
								: 'hover:text-[--color-cyan]'}"
						>
							{link.label}
						</a>
					{/each}
				</div>
			</Container>
		</div>
	{/if}
</nav>

<!-- Spacer to prevent content from going under fixed nav -->
<div class="h-16"></div>
