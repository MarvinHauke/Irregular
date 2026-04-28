# UI Components

All in `src/lib/components/ui/`. Exported from `src/lib/index.ts`.

## PostCard (`PostCard.svelte`)
Blog post preview card used in grid and list layouts.

**Props:** `post: Post`, `compact?: boolean` (default false)

**Structure:** article > optional 16:9 thumbnail image, then flex-col body with date+tags, title (`<h3>`), excerpt `<p>`, "Read more" link.

**Excerpt clamping:** Uses `use:clampText` action. `compact=true` → 2 lines, `compact=false` → 3 lines. Font: `400 14px Inter`, lineHeight: 23.
The `flex-1` was removed from the excerpt `<p>` when clamping was added — fixed height is now controlled by the action.

**Used in:**
- `src/routes/+page.svelte` — 3-col grid, `compact` prop set
- `src/routes/projects/+page.svelte` — vertical stack, no compact

## Card (`Card.svelte`)
Generic bordered container. Accepts children via Svelte 5 snippet.
- Styles: rounded border, `p-6`, bg-surface, border-color hover transition
- Used for: service cards, value cards, capability cards, sidebar boxes
- Content fully controlled by caller — action/clamping applied at call site, not inside Card

## IconBox (`IconBox.svelte`)
Icon display wrapper. Accepts `icon` snippet + optional `color` prop.
Used alongside Card for service listings.

## Button (`Button.svelte`)
Dual-purpose link/button. Props: `variant` (primary/outline/ghost), `href?`, `size?`.

## Container (`Container.svelte`)
Responsive max-width wrapper. Prop: `size` (sm/md/lg).
