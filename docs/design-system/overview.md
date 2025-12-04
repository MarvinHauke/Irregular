# Design System Overview

The Irregular Instruments design system is built around a synth repair shop aesthetic, combining technical precision with vintage analog warmth.

## Philosophy

The design language draws inspiration from:

- **Vintage Synthesizers** - Analog warmth meets digital precision
- **Repair Shop Aesthetics** - Technical, functional, honest
- **Electronic Music Production** - Dark interfaces for extended sessions
- **Neon Signage** - Visual hierarchy through vibrant accents

## Core Principles

### 1. Dark-First Design

Deep backgrounds provide:

- Reduced eye strain for extended use
- Better contrast for neon accents
- Professional, technical atmosphere
- Energy efficiency on OLED displays

### 2. Neon Accents

Strategic use of bright accent colors:

- **Cyan** (#00ffff) - Primary actions and links
- **Magenta** (#ff00ff) - Secondary highlights
- **Purple** (#b366ff) - Tertiary actions

### 3. Technical Typography

Monospace fonts for headings create:

- Technical authenticity
- Clear visual hierarchy
- Strong brand identity
- Readable at all sizes

### 4. Functional Minimalism

Only essential elements:

- No decorative clutter
- Purpose-driven spacing
- Consistent patterns
- Clear affordances

## System Components

The design system consists of:

- **[Color Palette](colors.md)** - Semantic color tokens
- **[Typography](typography.md)** - Font families and scales
- **[Spacing](../components/ui/container.md)** - Consistent layout rhythm
- **[Components](../components/ui/button.md)** - Reusable UI elements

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

All design tokens are defined as CSS custom properties in `app.css`:

```css
:root {
  /* Dark base colors */
  --color-noir: #0a0a0f;
  --color-void: #13131a;
  --color-slate: #1a1a24;
  --color-steel: #2a2a38;

  /* Text colors */
  --color-mist: #8b8b9f;
  --color-fog: #c0c0d0;

  /* Neon accents */
  --color-cyan: #00ffff;
  --color-magenta: #ff00ff;
  --color-purple: #b366ff;
  --color-blue: #4d4dff;

  /* Fonts */
  --font-display: 'Cascadia Code', 'Source Code Pro', 'Menlo', 'Consolas', monospace;
  --font-body: system-ui, -apple-system, 'Segoe UI', 'Roboto', sans-serif;
}
```

### Usage in Components

```svelte
<div style="
  background: var(--color-void);
  border: 1px solid var(--color-steel);
  color: var(--color-fog);
">
  Component content
</div>
```

Or with Tailwind arbitrary values:

```svelte
<div class="bg-[--color-void] border-[--color-steel] text-[--color-fog]">
  Component content
</div>
```

## Accessibility

The design system maintains WCAG 2.1 AA compliance:

- **Contrast Ratios** - All text meets minimum contrast requirements
- **Focus Indicators** - Visible focus rings on interactive elements
- **Semantic HTML** - Proper heading hierarchy and landmarks
- **Keyboard Navigation** - Full keyboard accessibility
- **Screen Reader** - ARIA labels where needed

## Responsive Design

Mobile-first approach with breakpoints:

- **sm** - 640px and up
- **md** - 768px and up (tablet)
- **lg** - 1024px and up (desktop)
- **xl** - 1280px and up (large desktop)

## Next Steps

- Learn about [Colors](colors.md)
- Explore [Typography](typography.md)
- View [Component Examples](../components/ui/button.md)
