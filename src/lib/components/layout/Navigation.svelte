<script lang="ts">
	/**
	 * Navigation Component
	 *
	 * A responsive navigation bar with TR-808 sequencer-style LED indicators.
	 * Features fixed positioning, backdrop blur, active link highlighting,
	 * dropdown menus, and animated LED sequencing effects.
	 *
	 * @component
	 */
	import { page } from '$app/stores';
	import { resolve } from '$app/paths';
	import { Menu, X } from 'lucide-svelte';
	import Container from '../ui/Container.svelte';
	import Button from '../ui/Button.svelte';

	// ============================================================================
	// Types
	// ============================================================================

	type NavLink = {
		href: string;
		label: string;
		submenu?: Array<{ href: string; label: string }>;
	};

	// ============================================================================
	// Constants
	// ============================================================================

	const navLinks: NavLink[] = [
		{ href: '/', label: 'Home' },
		{ href: '/blog', label: 'Blog' },
		{
			href: '/about',
			label: 'About',
			submenu: [
				{ href: '/about', label: 'About Us' },
				{ href: '/about/team', label: 'Team' }
			]
		},
		{ href: '/contact', label: 'Contact' }
	];

	const LED_GLOW_STYLES = `
		box-shadow:
			0 0 4px 1px rgba(182, 1, 4, 1),
			0 0 8px 2px rgba(182, 1, 4, 0.8),
			0 0 16px 3px rgba(182, 1, 4, 0.6),
			0 4px 24px 4px rgba(182, 1, 4, 0.5),
			0 6px 32px 6px rgba(182, 1, 4, 0.3);
	`;

	const SEQUENCER_STEP_DELAY_MS = 300;
	const HOVER_CLEAR_DELAY_MS = 500;

	// ============================================================================
	// State
	// ============================================================================

	let mobileMenuOpen = $state(false);
	let openDropdown = $state<string | null>(null);
	let hoveredLink = $state<string | null>(null);
	let lastHoveredLink = $state<string | null>(null);
	let currentSequenceIndex = $state<number>(-1);
	let isSequencing = $state(false);

	let clearHoverTimeout: ReturnType<typeof setTimeout> | null = null;
	let sequenceTimeout: ReturnType<typeof setTimeout> | null = null;

	// ============================================================================
	// Helper Functions
	// ============================================================================

	function isActive(path: string): boolean {
		return $page.url.pathname === path;
	}

	function isSubmenuActive(submenu?: Array<{ href: string; label: string }>): boolean {
		if (!submenu) return false;
		return submenu.some((item) => $page.url.pathname.startsWith(item.href));
	}

	function isLinkActive(link: NavLink): boolean {
		return isActive(link.href) || (link.submenu && isSubmenuActive(link.submenu)) || false;
	}

	function cancelAllTimeouts(): void {
		if (clearHoverTimeout) {
			clearTimeout(clearHoverTimeout);
			clearHoverTimeout = null;
		}
		if (sequenceTimeout) {
			clearTimeout(sequenceTimeout);
			sequenceTimeout = null;
		}
	}

	function stopSequencing(): void {
		cancelAllTimeouts();
		isSequencing = false;
		currentSequenceIndex = -1;
	}

	// ============================================================================
	// Mobile Menu Functions
	// ============================================================================

	function toggleMenu(): void {
		mobileMenuOpen = !mobileMenuOpen;
		if (!mobileMenuOpen) {
			openDropdown = null;
		}
	}

	function closeMenu(): void {
		mobileMenuOpen = false;
		openDropdown = null;
	}

	function toggleDropdown(href: string): void {
		openDropdown = openDropdown === href ? null : href;
	}

	// ============================================================================
	// LED Sequencer Functions
	// ============================================================================

	function handleLinkEnter(href: string, isDropdown: boolean = false): void {
		stopSequencing();
		hoveredLink = href;
		lastHoveredLink = href;
		if (isDropdown) {
			openDropdown = href;
		}
	}

	function handleLinkLeave(isDropdown: boolean = false): void {
		if (isDropdown) {
			openDropdown = null;
		}
		scheduleHoverClear();
	}

	function scheduleHoverClear(): void {
		cancelAllTimeouts();
		clearHoverTimeout = setTimeout(() => {
			hoveredLink = null;
			clearHoverTimeout = null;
			startSequenceToActive();
		}, HOVER_CLEAR_DELAY_MS);
	}

	function startSequenceToActive(): void {
		const currentIndex = lastHoveredLink
			? navLinks.findIndex((l) => l.href === lastHoveredLink)
			: -1;
		const activeIndex = navLinks.findIndex((l) => isLinkActive(l));

		if (activeIndex === -1 || currentIndex === -1 || currentIndex === activeIndex) {
			stopSequencing();
			return;
		}

		isSequencing = true;
		let stepIndex = currentIndex;
		const totalLinks = navLinks.length;

		function stepSequence(): void {
			stepIndex = (stepIndex + 1) % totalLinks;
			currentSequenceIndex = stepIndex;

			if (stepIndex !== activeIndex) {
				sequenceTimeout = setTimeout(stepSequence, SEQUENCER_STEP_DELAY_MS);
			} else {
				isSequencing = false;
			}
		}

		stepSequence();
	}

	function shouldShowLed(link: NavLink): boolean {
		const linkIndex = navLinks.indexOf(link);
		const isHovered = hoveredLink === link.href;

		if (isSequencing && currentSequenceIndex === linkIndex) {
			return true;
		}

		return !isSequencing && ((isLinkActive(link) && !hoveredLink) || isHovered);
	}

	// ============================================================================
	// Derived Classes
	// ============================================================================

	function getNavLinkClasses(link: NavLink, includeDropdownCheck: boolean = false): string {
		const isThisActive =
			isLinkActive(link) ||
			hoveredLink === link.href ||
			(includeDropdownCheck && openDropdown === link.href);

		return isThisActive
			? 'glow-magenta text-[--color-magenta]'
			: 'text-[--color-fog] transition-[color,text-shadow] duration-300 ease-in-out hover:text-[--color-magenta] hover:[text-shadow:0_0_10px_rgba(182,1,4,0.8),0_0_20px_rgba(182,1,4,0.5),0_0_30px_rgba(182,1,4,0.3)]';
	}
</script>

<nav class="fixed top-0 z-50 w-full bg-[--color-void]/95 backdrop-blur-sm rounded-b-[4rem]">
	<Container size="full">
		<div class="flex h-20 items-center justify-between">
			<!-- Logo -->
			<a href={resolve('/')} class="heading-2">
				<span class="text-[--color-cyan]">IR</span>
			</a>

			<!-- Desktop Navigation -->
			<div class="hidden md:flex md:items-center md:space-x-12 lg:space-x-16">
				{#each navLinks as link (link.href)}
					{#if link.submenu}
						<!-- Dropdown Menu Item -->
						<div
							class="relative"
							role="menubar"
							onmouseenter={() => handleLinkEnter(link.href, true)}
							onmouseleave={() => handleLinkLeave(true)}
						>
							<a
								href={resolve(link.href)}
								class="relative font-medium uppercase tracking-wide {getNavLinkClasses(
									link,
									true
								)}"
								aria-haspopup="true"
								aria-expanded={openDropdown === link.href}
							>
								{link.label}
							</a>

							<!-- LED Indicator -->
							<span
								class="absolute -bottom-[18px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rounded-full bg-[--color-magenta] transition-opacity duration-300 {shouldShowLed(
									link
								)
									? 'opacity-100'
									: 'opacity-0'}"
								style={LED_GLOW_STYLES}
							></span>

							<!-- Dropdown Menu -->
							{#if openDropdown === link.href}
								<div class="absolute left-0 top-full -mt-12 pt-14 min-w-[200px]" role="menu">
									<div
										class="overflow-hidden rounded-3xl backdrop-blur-xl"
										style="background: linear-gradient(180deg, rgba(5, 5, 5, 0.95) 0%, rgba(5, 5, 5, 0.85) 50%, rgba(5, 5, 5, 0.6) 75%, transparent 100%);"
									>
										{#each link.submenu as sublink (sublink.href)}
											<a
												href={resolve(sublink.href)}
												class="block border-0 px-4 py-3 text-sm uppercase tracking-wide transition-colors duration-200 {isActive(
													sublink.href
												)
													? 'bg-[--color-magenta]/10 text-[--color-magenta] glow-magenta'
													: 'text-[--color-fog] hover:bg-[--color-slate]/50 hover:text-[--color-magenta] hover:[text-shadow:0_0_10px_rgba(182,1,4,0.8),0_0_20px_rgba(182,1,4,0.5),0_0_30px_rgba(182,1,4,0.3)]'}"
												role="menuitem"
											>
												{sublink.label}
											</a>
										{/each}
									</div>
								</div>
							{/if}
						</div>
					{:else}
						<!-- Regular Nav Link -->
						<div
							class="relative"
							onmouseenter={() => handleLinkEnter(link.href)}
							onmouseleave={() => handleLinkLeave()}
						>
							<a
								href={resolve(link.href)}
								class="relative font-medium uppercase tracking-wide {getNavLinkClasses(link)}"
							>
								{link.label}
							</a>

							<!-- LED Indicator -->
							<span
								class="absolute -bottom-[18px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rounded-full bg-[--color-magenta] transition-opacity duration-300 {shouldShowLed(
									link
								)
									? 'opacity-100'
									: 'opacity-0'}"
								style={LED_GLOW_STYLES}
							></span>
						</div>
					{/if}
				{/each}
			</div>

			<!-- Mobile Menu Button -->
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
		<div class="md:hidden">
			<Container size="full">
				<div class="space-y-2 pb-7 pt-7">
					{#each navLinks as link (link.href)}
						{#if link.submenu}
							<!-- Mobile Dropdown -->
							<div>
								<button
									class="flex w-full items-center justify-between px-4 py-3 font-medium uppercase tracking-wide {isSubmenuActive(
										link.submenu
									)
										? 'glow-magenta border-l-4 border-[--color-magenta] bg-[--color-magenta]/5 text-[--color-magenta]'
										: 'text-[--color-fog] transition-[color,background-color,text-shadow] duration-300 ease-in-out hover:bg-[--color-slate]/50 hover:text-[--color-magenta] hover:[text-shadow:0_0_10px_rgba(182,1,4,0.8),0_0_20px_rgba(182,1,4,0.5),0_0_30px_rgba(182,1,4,0.3)]'}"
									onclick={() => toggleDropdown(link.href)}
									aria-expanded={openDropdown === link.href}
								>
									<span>{link.label}</span>
								</button>

								<!-- Mobile Submenu -->
								{#if openDropdown === link.href}
									<div class="ml-4 space-y-1 border-l-2 border-[--color-steel]">
										{#each link.submenu as sublink (sublink.href)}
											<a
												href={resolve(sublink.href)}
												class="block py-2 pl-6 pr-4 text-sm uppercase tracking-wide {isActive(
													sublink.href
												)
													? 'glow-magenta text-[--color-magenta]'
													: 'text-[--color-text-secondary] hover:text-[--color-magenta]'}"
												onclick={closeMenu}
											>
												{sublink.label}
											</a>
										{/each}
									</div>
								{/if}
							</div>
						{:else}
							<!-- Mobile Regular Link -->
							<Button
								variant="nav-mobile"
								href={link.href}
								active={isActive(link.href)}
								onclick={closeMenu}
							>
								{link.label}
							</Button>
						{/if}
					{/each}
				</div>
			</Container>
		</div>
	{/if}
</nav>

<!-- Spacer to prevent content from going under fixed nav -->
<div class="h-20"></div>
