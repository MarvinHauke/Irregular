# Navigation Component

File: `src/lib/components/layout/Navigation.svelte`

## Logo
Uses `/projects/Logo.jpg` (JPG, h-14) — image only, no text wordmark.
`aria-label="Irregular Instruments"` on the wrapping `<a>`.

## Structure
- Sticky top bar, height h-16
- Desktop: logo left, nav links + language toggle right
- Mobile: logo left, language toggle + hamburger right
- Dropdown submenus on hover (desktop) / tap (mobile)

## Nav links with submenus
- Projects (no submenu)
- Services → all, repair, restoration, modifications, electronic-development, software-development
- About → about, team
- Contact (no submenu)

## i18n
Locale detected from URL (`/de/...` = German). Language toggle swaps via `swapLocalePath()`.
