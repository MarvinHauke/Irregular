<script lang="ts">
	import { page } from '$app/stores';
	import { resolve } from '$app/paths';
	import { Menu, X } from 'lucide-svelte';
	import Container from '../ui/Container.svelte';
	import Button from '../ui/Button.svelte';
	import LogoSvg from '../ui/LogoSvg.svelte';

	type NavLink = {
		href: string;
		label: string;
		submenu?: Array<{ href: string; label: string }>;
	};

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

	let mobileMenuOpen = $state(false);
	let openDropdown = $state<string | null>(null);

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

	function toggleMenu(): void {
		mobileMenuOpen = !mobileMenuOpen;
		if (!mobileMenuOpen) openDropdown = null;
	}

	function closeMenu(): void {
		mobileMenuOpen = false;
		openDropdown = null;
	}

	function toggleDropdown(href: string): void {
		openDropdown = openDropdown === href ? null : href;
	}

	function navLinkClass(link: NavLink, extra = false): string {
		const active = isLinkActive(link) || (extra && openDropdown === link.href);
		return active
			? 'text-[--color-cyan] border-b border-[--color-cyan]'
			: 'text-[--color-fog] border-b border-transparent transition-colors duration-200 hover:text-[--color-cyan]';
	}
</script>

<nav class="fixed top-0 z-50 w-full bg-[--color-void]/95 backdrop-blur-sm">
	<Container size="full">
		<div class="flex h-20 items-center justify-between">
			<!-- Logo -->
			<a href={resolve('/')}>
				<LogoSvg compact />
			</a>

			<!-- Desktop Navigation -->
			<div class="hidden md:flex md:items-center md:space-x-12 lg:space-x-16">
				{#each navLinks as link (link.href)}
					{#if link.submenu}
						<div
							class="relative"
							role="menubar"
							tabindex="0"
							onmouseenter={() => (openDropdown = link.href)}
							onmouseleave={() => (openDropdown = null)}
						>
							<a
								href={resolve(link.href)}
								class="pb-1 font-medium uppercase tracking-wide {navLinkClass(link, true)}"
								aria-haspopup="true"
								aria-expanded={openDropdown === link.href}
							>
								{link.label}
							</a>

							{#if openDropdown === link.href}
								<div class="absolute left-0 top-full -mt-12 min-w-[200px] pt-14" role="menu">
									<div
										class="overflow-hidden rounded-xl backdrop-blur-xl"
										style="background: linear-gradient(180deg, rgba(19,19,26,0.97) 0%, rgba(19,19,26,0.85) 80%, transparent 100%);"
									>
										{#each link.submenu as sublink (sublink.href)}
											<a
												href={resolve(sublink.href)}
												class="block px-4 py-3 text-sm uppercase tracking-wide transition-colors duration-200 {isActive(sublink.href)
													? 'bg-[--color-cyan]/10 text-[--color-cyan]'
													: 'text-[--color-fog] hover:bg-[--color-slate]/60 hover:text-[--color-cyan]'}"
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
						<a
							href={resolve(link.href)}
							class="pb-1 font-medium uppercase tracking-wide {navLinkClass(link)}"
						>
							{link.label}
						</a>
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
							<div>
								<button
									class="flex w-full items-center justify-between px-4 py-3 font-medium uppercase tracking-wide {isSubmenuActive(link.submenu)
										? 'border-l-2 border-[--color-cyan] bg-[--color-cyan]/5 text-[--color-cyan]'
										: 'text-[--color-fog] transition-colors duration-200 hover:bg-[--color-slate]/50 hover:text-[--color-cyan]'}"
									onclick={() => toggleDropdown(link.href)}
									aria-expanded={openDropdown === link.href}
								>
									<span>{link.label}</span>
								</button>

								{#if openDropdown === link.href}
									<div class="ml-4 space-y-1 border-l-2 border-[--color-steel]">
										{#each link.submenu as sublink (sublink.href)}
											<a
												href={resolve(sublink.href)}
												class="block py-2 pl-6 pr-4 text-sm uppercase tracking-wide {isActive(sublink.href)
													? 'text-[--color-cyan]'
													: 'text-[--color-text-secondary] hover:text-[--color-cyan]'}"
												onclick={closeMenu}
											>
												{sublink.label}
											</a>
										{/each}
									</div>
								{/if}
							</div>
						{:else}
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
