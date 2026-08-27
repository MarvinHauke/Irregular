# Color System

## Current Palette

The site uses a warm light theme with stone-toned neutrals and a teal accent. All tokens are defined as CSS custom properties in `src/app.css`.

### Base Surfaces

| Token | Value | Usage |
|-------|-------|-------|
| `--color-bg` | `#fafaf9` | Page background |
| `--color-surface` | `#ffffff` | Cards, modals, elevated surfaces |
| `--color-surface-muted` | `#f5f5f4` | Subtle background variation |

### Borders

| Token | Value | Usage |
|-------|-------|-------|
| `--color-border` | `#e7e5e4` | Default dividers and outlines |
| `--color-border-strong` | `#d6d3d1` | Emphasized borders |

### Text

| Token | Value | Usage |
|-------|-------|-------|
| `--color-text` | `#1c1917` | Primary body and heading text |
| `--color-text-muted` | `#57534e` | Secondary labels, captions |

### Accent (current)

| Token | Value | Usage |
|-------|-------|-------|
| `--color-accent` | `#0f766e` | Links, primary buttons, active states |
| `--color-accent-hover` | `#115e59` | Hover/focus variant |
| `--color-accent-soft` | `#ccfbf1` | Accent tinted backgrounds |

---

## Proposed Direction — Muted 70s

The current teal is clean but slightly clinical. A muted 70s direction keeps the warm stone base and swaps the accent family toward earthier, more characterful tones — analog warmth over digital precision. Think vintage repair manuals, avocado-era equipment, aged silk-screen print.

Nothing changes at the structural level; only the accent tokens shift.

### Accent (proposed)

| Token | Current | Proposed | Feel |
|-------|---------|----------|------|
| `--color-accent` | `#0f766e` | `#8c6914` | Dark amber / mustard |
| `--color-accent-hover` | `#115e59` | `#6b4e0a` | Deep amber |
| `--color-accent-soft` | `#ccfbf1` | `#f5e9c8` | Warm cream highlight |

### Secondary accents (new additions)

| Token | Value | Usage |
|-------|-------|-------|
| `--color-rust` | `#a8471b` | Accent moments, tags, warnings |
| `--color-olive` | `#5c6b2e` | Tertiary actions, nature/circuit themes |

### Surface refinements (proposed)

| Token | Current | Proposed | Why |
|-------|---------|----------|-----|
| `--color-bg` | `#fafaf9` | `#f7f3ec` | Slightly warmer cream |
| `--color-surface-muted` | `#f5f5f4` | `#ede8df` | Warm beige instead of cool gray |
| `--color-border` | `#e7e5e4` | `#ddd5c8` | Warmer divider tone |

**Text stays the same** — `#1c1917` warm charcoal is already right for a 70s register.

### Reference palette: the 70s feel

```
Amber/Mustard  #8c6914   ████  — primary authority, like aged brass
Deep Amber     #6b4e0a   ████  — hover/pressed state
Rust           #a8471b   ████  — soldering iron, terracotta, repair
Olive          #5c6b2e   ████  — circuit board, vintage military green
Warm Cream     #f5e9c8   ████  — soft highlight, aged paper
Stone Base     #f7f3ec   ████  — background, like cream-white instrument panels
```

---

## Usage Guidelines

- Use the accent color sparingly — buttons, links, active indicators, not decorative fills.
- `--color-surface-muted` for secondary panels and zebra rows.
- Rust and olive are accent-of-accent: use for content-type tagging (e.g., a repair post badge vs. a synth post badge) or the scroll cable variants.
- Avoid pure black (`#000`) — the warm charcoal `#1c1917` is the darkest text you should need.
