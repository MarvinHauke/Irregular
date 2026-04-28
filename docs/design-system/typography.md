# Typography

The Irregular Instruments typography system pairs a bold display face with a clean condensed body font — both loaded from Google Fonts.

## Font Families

Both fonts are loaded in `src/routes/+layout.svelte` via Google Fonts:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Anton&family=Oswald:wght@300;400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

### Display Font (Headings) — Anton

```css
--font-family-heading: 'Anton', sans-serif;
```

Anton is a condensed, high-impact sans-serif. Its wide uppercase characters and tight tracking give headings a bold, poster-like quality with a 70s flavor.

**Usage**: All headings (h1–h6), brand name, section titles.

### Body Font — Oswald

```css
--font-family-body: 'Oswald', sans-serif;
```

Oswald is a condensed grotesque with good legibility at body sizes. It reads cleanly while staying consistent with the brand's technical character.

**Usage**: Body text, UI labels, descriptions, navigation links.

## Type Scale

### Heading Classes

| Class | Size (mobile → desktop) | Font | Case | Usage |
|-------|--------------------------|------|------|-------|
| `.heading-1` | 3.75rem → 6rem | Anton | Uppercase | Page titles |
| `.heading-2` | 2.25rem → 3rem | Anton | Uppercase | Section titles |
| `.heading-3` | 1.5rem → 1.875rem | Anton | Uppercase | Subsections |
| `.heading-4` | 1.25rem | Anton | Uppercase | Card titles |
| `.heading-5` | 1.125rem | Anton | Uppercase | Small headings |
| `.heading-6` | 1rem | Anton | Uppercase | Labels |

### Body Classes

| Class | Size | Font | Color | Usage |
|-------|------|------|-------|-------|
| `.text-hero` | 1.25rem → 1.5rem | Oswald | Mist | Hero subtext |
| `.text-lead` | 1.125rem | Oswald | Mist | Lead paragraphs |
| `.text-body` | 1rem | Oswald | Fog | Paragraph text |
| `.text-body-secondary` | 1rem | Oswald | Mist | Supporting text |
| `.text-small` | 0.875rem | Oswald | Mist | Captions, labels |

## Usage Examples

### Headings

```svelte
<h1 class="heading-1">Page Title</h1>
<h2 class="heading-2">Section Title</h2>
<h3 class="heading-3">Subsection</h3>
```

### Body Text

```svelte
<p class="text-hero">Hero subtext with mist color</p>
<p class="text-body">Regular paragraph text.</p>
<p class="text-body-secondary">Supporting or secondary content.</p>
```

### Brand Typography

The hero uses `<LogoSvg />` (animated SVG). For plain text fallback:

```svelte
<h1 class="heading-1">
  <span class="text-[--color-cyan]">IRREGULAR</span>
  INSTRUMENTS
</h1>
```

## Responsive Typography

All heading classes scale up at `md` breakpoint via Tailwind responsive utilities in `app.css`.

## Text Colors

```svelte
<p class="text-[--color-fog]">Primary text (high emphasis)</p>
<p class="text-[--color-mist]">Secondary text (medium emphasis)</p>
<p class="text-[--color-cyan]">Gold accent — active, links</p>
<p class="text-[--color-magenta]">Dark red — hover, emphasis</p>
```

## Glow Effects

```svelte
<h1 class="glow-cyan text-[--color-cyan]">Gold Glow Heading</h1>
<h2 class="glow-magenta text-[--color-magenta]">Red Glow Heading</h2>
```

## Accessibility

- Minimum body font size: 16px (1rem)
- Line height: 1.7 for body, 1.2–1.3 for headings
- All text meets WCAG AA contrast on dark backgrounds
- Uppercase headings use `letter-spacing` to maintain readability

## Next Steps

- Explore [Component Examples](../components/ui/button.md)
- Learn about [Colors](colors.md)
- View [Design System Overview](overview.md)
