# Irregular Instruments — Project Docs

Internal documentation for the Irregular Instruments website. This is a working reference, not a public API site.

## Structure

```
docs/
├── branding.md              # Brand identity, logo usage, voice & tone
├── design-system/
│   ├── overview.md          # Design philosophy and principles
│   ├── colors.md            # Color tokens — current palette + proposed 70s direction
│   ├── typography.md        # Font stacks and type scale
│   └── hover-interactions.md # Interaction patterns and motion
├── roadmap/
│   ├── animations.md        # Planned animation stack (GSAP, Matter.js)
│   ├── scroll-cable.md      # The winding cable concept for scroll storytelling
│   ├── customer-database.md # Customer DB decision log: repair CRM + digital shop
│   └── database-implementation.md # Detailed Supabase+Stripe shop implementation plan
└── RE-808.Docs/             # Hardware documentation for the RE-808 build
```

## Quick Reference

- **Stack**: SvelteKit 2 + Svelte 5, Tailwind CSS 4, TypeScript
- **Dev**: `npm run dev` → localhost:5173
- **Build**: `npm run build`
- **Type check**: `npm run check`

## Current Design Direction

Light, warm, professional. Stone-toned base with a teal accent moving toward a more characterful muted 70s palette — earthy amber, terracotta, olive. No neon, no dark mode (for now).

See [colors.md](design-system/colors.md) for the current token set and proposed next step.
