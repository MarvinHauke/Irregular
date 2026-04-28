<script lang="ts">
	import { page } from '$app/stores';
	import { Menu, X, ChevronDown } from 'lucide-svelte';
	import Container from '../ui/Container.svelte';
	import { getLocale, localize, swapLocalePath, translate, type TranslationKey } from '$lib/i18n';

	type NavLink = {
		path: string;
		labelKey: TranslationKey;
		submenu?: Array<{ path: string; labelKey: TranslationKey }>;
	};

	const navLinks: NavLink[] = [
		{ path: '/projects', labelKey: 'nav.projects' },
		{
			path: '/services',
			labelKey: 'nav.services',
			submenu: [
				{ path: '/services', labelKey: 'nav.services.all' },
				{ path: '/services/repair', labelKey: 'nav.services.repair' },
				{ path: '/services/restoration', labelKey: 'nav.services.restoration' },
				{ path: '/services/modifications', labelKey: 'nav.services.modifications' },
				{ path: '/services/electronic-development', labelKey: 'nav.services.electronic' },
				{ path: '/services/software-development', labelKey: 'nav.services.software' }
			]
		},
		{
			path: '/about',
			labelKey: 'nav.about',
			submenu: [
				{ path: '/about', labelKey: 'nav.about.about' },
				{ path: '/about/team', labelKey: 'nav.about.team' }
			]
		},
		{ path: '/contact', labelKey: 'nav.contact' }
	];

	const locale = $derived(getLocale($page.url.pathname));
	const toggleHref = $derived(swapLocalePath($page.url.pathname));
	const otherLocaleLabel = $derived(locale === 'en' ? 'DE' : 'EN');

	let mobileMenuOpen = $state(false);
	let openDropdown = $state<string | null>(null);

	function isActive(path: string): boolean {
		const localized = localize(path, locale);
		if (localized === '/' || localized === '/de') return $page.url.pathname === localized;
		return $page.url.pathname === localized || $page.url.pathname.startsWith(localized + '/');
	}

	function isSubmenuActive(submenu?: Array<{ path: string; labelKey: TranslationKey }>): boolean {
		if (!submenu) return false;
		return submenu.some((item) => isActive(item.path));
	}

	function isLinkActive(link: NavLink): boolean {
		return isActive(link.path) || isSubmenuActive(link.submenu);
	}

	function toggleMobile(): void {
		mobileMenuOpen = !mobileMenuOpen;
		if (!mobileMenuOpen) openDropdown = null;
	}

	function closeMobile(): void {
		mobileMenuOpen = false;
		openDropdown = null;
	}

	function toggleDropdown(path: string): void {
		openDropdown = openDropdown === path ? null : path;
	}
</script>

<nav
	class="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-surface)]/90 backdrop-blur"
>
	<Container size="lg">
		<div class="flex h-16 items-center justify-between">
			<!-- Wordmark -->
			<a
				href={localize('/', locale)}
				class="flex items-center gap-2 text-[var(--color-text)] hover:text-[var(--color-accent)]"
				aria-label="Irregular Instruments"
			>
				<img
					src="/projects/Logo.jpg"
					alt="Irregular Instruments"
					class="h-14 w-auto rounded"
					height="32"
				/>
			</a>

			<!-- Desktop nav -->
			<div class="hidden items-center gap-8 md:flex">
				{#each navLinks as link (link.path)}
					{#if link.submenu}
						<div
							class="relative"
							onmouseenter={() => (openDropdown = link.path)}
							onmouseleave={() => (openDropdown = null)}
						>
							<a
								href={localize(link.path, locale)}
								class="inline-flex items-center gap-1 text-sm font-medium transition-colors {isLinkActive(
									link
								)
									? 'text-[var(--color-accent)]'
									: 'text-[var(--color-text)] hover:text-[var(--color-accent)]'}"
								aria-haspopup="true"
								aria-expanded={openDropdown === link.path}
							>
								{translate(locale, link.labelKey)}
								<ChevronDown size={14} aria-hidden="true" />
							</a>

							{#if openDropdown === link.path}
								<div class="absolute top-full left-0 min-w-[220px] pt-2" role="menu">
									<div
										class="overflow-hidden rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] py-1 shadow-sm"
									>
										{#each link.submenu as sub (sub.path)}
											<a
												href={localize(sub.path, locale)}
												class="block px-4 py-2 text-sm transition-colors {isActive(sub.path) &&
												sub.path !== link.path
													? 'bg-[var(--color-surface-muted)] text-[var(--color-accent)]'
													: 'text-[var(--color-text)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-accent)]'}"
												role="menuitem"
											>
												{translate(locale, sub.labelKey)}
											</a>
										{/each}
									</div>
								</div>
							{/if}
						</div>
					{:else}
						<a
							href={localize(link.path, locale)}
							class="text-sm font-medium transition-colors {isLinkActive(link)
								? 'text-[var(--color-accent)]'
								: 'text-[var(--color-text)] hover:text-[var(--color-accent)]'}"
						>
							{translate(locale, link.labelKey)}
						</a>
					{/if}
				{/each}

				<!-- Language toggle -->
				<a
					href={toggleHref}
					class="text-xs font-medium tracking-wide text-[var(--color-text-muted)]/70 uppercase transition-colors hover:text-[var(--color-accent)]"
					aria-label="Switch language to {otherLocaleLabel}"
					hreflang={otherLocaleLabel.toLowerCase()}
				>
					{otherLocaleLabel}
				</a>
			</div>

			<!-- Mobile toggle -->
			<div class="flex items-center gap-3 md:hidden">
				<a
					href={toggleHref}
					class="text-xs font-medium tracking-wide text-[var(--color-text-muted)]/70 uppercase transition-colors hover:text-[var(--color-accent)]"
					aria-label="Switch language to {otherLocaleLabel}"
					hreflang={otherLocaleLabel.toLowerCase()}
				>
					{otherLocaleLabel}
				</a>
				<button
					onclick={toggleMobile}
					class="rounded-md p-2 text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-accent)]"
					aria-label={translate(locale, 'nav.toggleMenu')}
					aria-expanded={mobileMenuOpen}
				>
					{#if mobileMenuOpen}
						<X size={22} />
					{:else}
						<Menu size={22} />
					{/if}
				</button>
			</div>
		</div>
	</Container>

	{#if mobileMenuOpen}
		<div class="border-t border-[var(--color-border)] md:hidden">
			<Container size="lg">
				<div class="space-y-1 py-3">
					{#each navLinks as link (link.path)}
						{#if link.submenu}
							<button
								class="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium transition-colors {isLinkActive(
									link
								)
									? 'text-[var(--color-accent)]'
									: 'text-[var(--color-text)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-accent)]'}"
								onclick={() => toggleDropdown(link.path)}
								aria-expanded={openDropdown === link.path}
							>
								<span>{translate(locale, link.labelKey)}</span>
								<ChevronDown
									size={14}
									class="transition-transform {openDropdown === link.path ? 'rotate-180' : ''}"
								/>
							</button>
							{#if openDropdown === link.path}
								<div class="ml-3 border-l border-[var(--color-border)] pl-3">
									{#each link.submenu as sub (sub.path)}
										<a
											href={localize(sub.path, locale)}
											class="block rounded-md px-3 py-2 text-sm transition-colors {isActive(
												sub.path
											) && sub.path !== link.path
												? 'text-[var(--color-accent)]'
												: 'text-[var(--color-text-muted)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-accent)]'}"
											onclick={closeMobile}
										>
											{translate(locale, sub.labelKey)}
										</a>
									{/each}
								</div>
							{/if}
						{:else}
							<a
								href={localize(link.path, locale)}
								class="block rounded-md px-3 py-2 text-sm font-medium transition-colors {isLinkActive(
									link
								)
									? 'bg-[var(--color-surface-muted)] text-[var(--color-accent)]'
									: 'text-[var(--color-text)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-accent)]'}"
								onclick={closeMobile}
							>
								{translate(locale, link.labelKey)}
							</a>
						{/if}
					{/each}
				</div>
			</Container>
		</div>
	{/if}
</nav>
