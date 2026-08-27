# Scroll Cable

The signature interactive element of the site. A continuous SVG line — seeded from the wavy line in the logo — winds vertically through the page as the user scrolls. It behaves like a physical cable threading through the content, and its visual character changes based on what type of content it's passing through.

---

## The Concept

The logo has a wavy line element. That wave is not just decoration — it's the start of a cable that continues downward through the rest of the page. As the user scrolls, the cable draws itself further. When it reaches a new section, it subtly changes shape to reflect the nature of that section.

This turns the scroll into a narrative: you're following a cable through the workshop.

---

## Cable Variants

Each content section carries a `type` tag in its frontmatter. The active cable variant updates when a tagged section enters the viewport.

| Content type tag | Cable appearance | Visual reference |
|------------------|-----------------|-----------------|
| `synth` / `modular` | Patch cable — smooth curve, round cross-section implied by thick stroke with rounded caps | Modular synth patchbay, banana plugs |
| `repair` / `solder` | Soldering iron cable — slightly irregular, twisted-pair texture (two parallel paths offset slightly) | Hakko 888 cable, Weller iron |
| `audio` / `recording` | Waveform — the cable path itself becomes a sine/oscilloscope wave | Oscilloscope trace, audio editor waveform |
| `circuit` / `engineering` | PCB trace — right-angle bends, geometric (Manhattan routing style) | Printed circuit board, KiCad layout |

Transition between variants is a smooth SVG path morph — not a hard cut. The cable bends gradually into its new shape as the section scrolls into view.

**Default** (no tag / homepage): smooth patch cable style.

---

## Connection to the Logo

The logo SVG must expose the wavy line as a named `<path id="logo-wave">`. The scroll cable's top anchor is bound to the endpoint of that path — so the cable visually exits the logo and continues down the page.

This requires an SVG version of the logo. Current logo assets are JPEG/PNG only.

**Blocker:** SVG logo file needed before Phase 4 (logo anchor) can be implemented. Phases 1–3 can proceed with an arbitrary starting position.

---

## Technical Approach

### Phase 1 — Draw on scroll (single cable style)

The simplest version. No morph, no variants yet.

```
<svg position: fixed, full viewport height>
  <path id="cable" d="..." />
</svg>
```

- Path is hand-authored or procedurally generated as a smooth bezier curve down the page
- `stroke-dasharray = pathLength`, `stroke-dashoffset = pathLength * (1 - scrollProgress)`
- On scroll: update `scrollProgress` (0 = top, 1 = bottom), set `stroke-dashoffset`
- Can be driven by a native `scroll` event listener or GSAP ScrollTrigger `scrub`

SVG styling:
```css
stroke: var(--color-accent);        /* or --color-rust for repair sections */
stroke-width: 2px;
stroke-linecap: round;
fill: none;
opacity: 0.45;
```

### Phase 2 — Content-type detection

Each blog post and service page includes a `type` field in frontmatter:

```yaml
---
title: RE-808 Build Part 1
type: circuit
---
```

SvelteKit's page data passes `type` to the layout. A Svelte store or context holds the `activeCableType`. ScrollTrigger's `onEnter` / `onLeave` on each tagged section updates the store.

```typescript
// src/lib/stores/cable.ts
import { writable } from 'svelte/store';
export type CableType = 'synth' | 'repair' | 'audio' | 'circuit';
export const activeCableType = writable<CableType>('synth');
```

### Phase 3 — Path morphing between variants

Each variant is defined as a set of bezier control points. When `activeCableType` changes, GSAP tweens the `d` attribute from the current path to the target path.

```typescript
gsap.to('#cable', {
  attr: { d: targetPath },
  duration: 1.2,
  ease: 'power2.inOut'
});
```

Paths must have the same number of commands and points for smooth morphing. All variants are pre-authored SVG paths of the same length and point count.

Alternative: MorphSVG (GSAP Club plugin) handles unequal point counts automatically, but requires a paid license.

### Phase 4 — Logo anchor

Once an SVG logo is available:

1. Export the wavy line from the logo as a separate `<path>` with `id="logo-wave"`
2. Use `path.getTotalLength()` and `path.getPointAtLength(length)` to find the endpoint
3. Set the scroll cable's starting `M` (moveto) command to that point
4. On resize, recalculate (the logo may reflow)

### Phase 5 — Physics wobble

On fast scroll, the cable lags slightly and oscillates — like a real cable with inertia. Implementation:

- Track `scrollVelocity` (delta per frame)
- Apply a sinusoidal offset to the cable's midpoint control points proportional to velocity
- Decay the offset with a spring easing (GSAP `elastic` or custom spring)

---

## Layout Considerations

**Option A — Fixed overlay (recommended for Phase 1)**
- `position: fixed`, full viewport height
- Cable path coordinates are in viewport space
- Simpler to implement; cable is always visible regardless of page scroll

**Option B — Absolute in page flow**
- `position: absolute`, full document height
- Cable path coordinates are in document space
- More natural for sections that span >1 viewport; harder to author

**Mobile:**
- Phase 1: hide the cable on viewports narrower than `md` (768px) — too narrow to add signal without clutter
- Phase 3+: consider a simplified single-line version instead of hiding entirely

---

## Open Questions

- SVG logo file: who authors it, and when?
- Fixed vs. absolute layout: confirm before authoring paths
- Should the cable interact with section headings (cable passes behind text, or in front with a notch)?
- Color: does the cable always use `--color-accent`, or does it also shift by content type (rust for repair, olive for circuit)?
