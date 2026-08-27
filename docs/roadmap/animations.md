# Animation Roadmap

Planned interactive and motion features for the Irregular Instruments website. Implementation is phased — each step is independent and the site works without any of them. Start from Phase 1 and add later phases only when the earlier ones are stable.

## Principles

- **Progressive enhancement** — the site must work without JavaScript animations.
- **SSR-safe** — all animation code runs browser-only. Guard with `$effect()` (Svelte 5 rune) or `import { browser } from '$app/environment'`.
- **One dep at a time** — don't install GSAP and Matter.js in the same PR. Validate each before adding the next.
- **Subtle on content pages, expressive on the homepage** — don't compete with the content.

---

## Phase 1 — Scroll Cable (no new dependencies)

The marquee feature. A continuous SVG line winds down the page as the user scrolls — like a patchcable threading through the content.

**What's needed:**
- SVG `<path>` element, position fixed or absolute in the page layout
- `stroke-dasharray` / `stroke-dashoffset` CSS trick for draw-on-scroll
- ScrollTrigger or a manual `scroll` event listener to drive `dashoffset`
- Content-type frontmatter tags to switch cable variant

See [scroll-cable.md](scroll-cable.md) for full detail.

**New dependencies:** none (if using native scroll event) or `gsap` + `ScrollTrigger` plugin

---

## Phase 2 — GSAP ScrollTrigger Section Reveals

Fade-up and slide-in animations as sections enter the viewport. Applied to:

- Home page: hero text, service cards, project cards, CTA box
- Services page: service cards (gentle stagger)
- Blog listing: post cards (subtle, so they don't slow reading)

**Implementation:**
- Create `src/lib/actions/scrollReveal.ts` — a reusable Svelte action wrapping `gsap.fromTo()` + `ScrollTrigger`
- Usage: `<section use:scrollReveal>` or `<section use:scrollReveal={{ delay: 0.1, y: 30 }}>`
- Register the `ScrollTrigger` plugin once in `src/lib/gsap.ts` to avoid duplicate registration

**New dependencies:** `gsap` (includes ScrollTrigger)

---

## Phase 3 — GSAP Entrance Animations (Hero)

On page load, the hero section animates in with intentional timing:

- Logo / wordmark: letters stagger in (slide from top, opacity 0→1)
- Headline: word-by-word or line-by-line reveal
- Sub-copy and CTAs: follow with slight delay

**Implementation:**
- One GSAP timeline in the home page `$effect()` block
- Timeline plays once on mount, no repeat
- Respect `prefers-reduced-motion`: check media query before running timeline

**New dependencies:** already covered by Phase 2's `gsap` install

---

## Phase 4 — Matter.js Physics Field (Hero Background)

An interactive canvas behind the hero content. Small geometric shapes (squares, diamonds) drift slowly and flee the mouse cursor.

**What it looks like:**
- Bodies styled in the 70s accent colors (amber, rust, olive) at low opacity (~0.3)
- Mouse repels bodies within ~100px radius
- Bodies bounce softly off canvas edges
- Canvas pauses when off-screen (IntersectionObserver)

**Implementation:**
- `src/lib/components/ui/PhysicsField.svelte` — contains the canvas + Matter.js engine
- Positioned `absolute inset-0 z-0` inside the hero section
- Hero content sits at `relative z-10`
- Disable on touch devices (no mouse to interact with)

**New dependencies:** `matter-js`, `@types/matter-js`

---

## Phase 5 — Cable Physics Wobble

After the scroll cable is working (Phase 1), add a subtle physics wobble: the cable sways slightly based on scroll velocity, as if it has real weight.

**Implementation options:**
- Simple: GSAP spring easing on the SVG path control points
- Full: integrate a segment of the cable as Matter.js rigid bodies (complex, probably overkill)

**New dependencies:** none beyond what Phase 1–4 install

---

## Dependency Timeline

| Phase | New dep | Install when |
|-------|---------|--------------|
| 1 | _(none, or gsap)_ | Cable is the first feature |
| 2 | `gsap` | Before Phase 2 if not already in |
| 3 | — | Covered by gsap |
| 4 | `matter-js`, `@types/matter-js` | After phases 1–3 are stable |
| 5 | — | No new deps |

Install command when ready: `npm install gsap matter-js && npm install --save-dev @types/matter-js`
