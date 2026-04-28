# Design System Overview

The Irregular Instruments design system is built around a synth repair shop aesthetic — warm, analog, and direct. Think 70s print design meets precision electronics.

## Philosophy

The design language draws inspiration from:

- **Vintage Synthesizers** — Analog warmth meets circuit precision
- **Repair Shop Aesthetics** — Technical, functional, honest
- **70s Print & Signage** — Bold typography, warm accent colors, strong contrast
- **Electronic Music Production** — Dark interfaces for extended sessions

## Core Principles

### 1. Dark-First Design

Deep backgrounds provide:

- Reduced eye strain for extended use
- Better contrast for warm accent colors
- Professional, technical atmosphere
- Energy efficiency on OLED displays

### 2. Warm Accents

Strategic use of restrained accent colors:

- **Gold** (`#e7d469`) — Primary actions, active states, links
- **Dark Red** (`#b60104`) — Secondary highlights, hover, emphasis
- **Orange** (`#c16b37`) — Tertiary accent

### 3. Bold Typography (70s Character)

Anton for headings, Oswald for body:

- Anton gives uppercase headings a condensed, poster-like quality
- Oswald body text reads cleanly at all sizes
- Consistent uppercase tracking reinforces technical identity

### 4. Functional Minimalism

Only essential elements:

- No decorative clutter
- Purpose-driven spacing
- Consistent patterns
- Clear affordances

## System Components

The design system consists of:

- **[Color Palette](colors.md)** — Semantic color tokens
- **[Typography](typography.md)** — Font families and scales
- **[Spacing](../components/ui/container.md)** — Consistent layout rhythm
- **[Components](../components/ui/button.md)** — Reusable UI elements

## Image Optimization

Images can be optimized using vite-imagetools:

```svelte
import myImage from './path/to/image.jpg?w=800&format=webp';

<img src={myImage} alt="Description" />
```

Available transformations:

- `?w=800` - Set width
- `?h=600` - Set height
- `?format=webp` - Convert to WebP
- `?quality=80` - Set quality (0-100)
- `?blur=5` - Apply blur effect

## Layout Structure

The application follows a standard layout pattern:

```
Navigation (fixed top)
  ↓
Main Content (flex-1)
  ↓
Footer
```

The layout automatically handles:

- Fixed navigation with proper spacing
- Responsive mobile menu
- Footer positioned at bottom
- Full viewport height minimum

## Design Tokens

### CSS Custom Properties

All design tokens are defined as CSS custom properties in `src/app.css` via the Tailwind `@theme` block:

```css
@theme {
  /* Base backgrounds */
  --color-noir: #0a0a0f;
  --color-void: #13131a;
  --color-slate: #1a1a24;
  --color-steel: #2a2a38;

  /* Text colors */
  --color-mist: #a0a0b8;
  --color-fog: #e0e0e8;

  /* Warm accents */
  --color-cyan: #e7d469;      /* gold — primary */
  --color-orange: #c16b37;    /* orange — secondary */
  --color-magenta: #b60104;   /* dark red — emphasis */

  /* Fonts (loaded via Google Fonts) */
  --font-family-heading: 'Anton', sans-serif;
  --font-family-body: 'Oswald', sans-serif;
}
```

### Usage in Components

```svelte
<div class="bg-[--color-void] border border-[--color-steel] text-[--color-fog]">
  Component content
</div>
```

## Accessibility

The design system maintains WCAG 2.1 AA compliance:

- **Contrast Ratios** — All text meets minimum contrast requirements
- **Focus Indicators** — Visible focus rings on interactive elements
- **Semantic HTML** — Proper heading hierarchy and landmarks
- **Keyboard Navigation** — Full keyboard accessibility
- **Screen Reader** — ARIA labels where needed

## Responsive Design

Mobile-first approach with Tailwind breakpoints:

- **md** — 768px and up (tablet)
- **lg** — 1024px and up (desktop)

## Next Steps

- Learn about [Colors](colors.md)
- Explore [Typography](typography.md)
- View [Component Examples](../components/ui/button.md)
