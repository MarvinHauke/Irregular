# Typography

The Irregular Instruments typography system combines monospace technical fonts with clean system fonts for optimal readability.

## Font Families

### Display Font (Headings)

Monospace stack for technical authenticity:

```css
--font-display: 'Cascadia Code', 'Source Code Pro', 'Menlo', 'Consolas', 'Courier New', monospace;
```

**Usage**: Headings, brand name, technical labels

### Body Font (Content)

System UI stack for readability:

```css
--font-body: system-ui, -apple-system, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
```

**Usage**: Paragraphs, descriptions, UI text

## Type Scale

### Heading Classes

| Class | Size | Line Height | Font | Weight | Usage |
|-------|------|-------------|------|--------|-------|
| `.heading-1` | 3rem (48px) | 1.2 | Display | 700 | Page titles |
| `.heading-2` | 2.25rem (36px) | 1.3 | Display | 700 | Section titles |
| `.heading-3` | 1.875rem (30px) | 1.3 | Display | 600 | Subsections |
| `.heading-4` | 1.5rem (24px) | 1.4 | Display | 600 | Card titles |
| `.heading-5` | 1.25rem (20px) | 1.4 | Display | 600 | Small headings |

### Body Classes

| Class | Size | Line Height | Font | Weight | Usage |
|-------|------|-------------|------|--------|-------|
| `.text-body` | 1rem (16px) | 1.6 | Body | 400 | Paragraph text |
| `.text-small` | 0.875rem (14px) | 1.5 | Body | 400 | Captions, labels |

## Usage Examples

### Headings

```svelte
<h1 class="heading-1">Page Title</h1>
<h2 class="heading-2">Section Title</h2>
<h3 class="heading-3">Subsection</h3>
<h4 class="heading-4">Card Title</h4>
<h5 class="heading-5">Small Heading</h5>
```

### Body Text

```svelte
<p class="text-body">
  Regular paragraph text with comfortable line height for reading.
</p>

<p class="text-small">
  Smaller text for captions and supplementary information.
</p>
```

### Brand Typography

```svelte
<h1 class="font-[family-name:--font-display] text-4xl font-bold uppercase tracking-wider">
  <span class="text-[--color-cyan]">IRREGULAR</span>
  INSTRUMENTS
</h1>
```

## Responsive Typography

Typography scales responsively using Tailwind's responsive utilities:

```svelte
<h1 class="text-3xl md:text-4xl lg:text-5xl">
  Responsive Heading
</h1>

<p class="text-sm md:text-base lg:text-lg">
  Responsive body text
</p>
```

## Text Colors

Semantic text color classes:

```svelte
<p class="text-[--color-fog]">Primary text (high emphasis)</p>
<p class="text-[--color-mist]">Secondary text (medium emphasis)</p>
<p class="text-[--color-cyan]">Accent text (links, highlights)</p>
<p class="text-[--color-magenta]">Secondary accent</p>
```

## Text Utilities

### Letter Spacing

```svelte
<h1 class="tracking-wider">Expanded Letter Spacing</h1>
<h2 class="tracking-wide">Normal Tracking</h2>
```

### Text Transform

```svelte
<h1 class="uppercase">Uppercase Text</h1>
<p class="capitalize">Capitalized Text</p>
```

### Font Weight

```svelte
<p class="font-bold">Bold text (700)</p>
<p class="font-semibold">Semi-bold text (600)</p>
<p class="font-medium">Medium text (500)</p>
<p class="font-normal">Normal text (400)</p>
```

## Glow Effects

Add neon glow to text for visual impact:

```svelte
<h1 class="glow-cyan text-[--color-cyan] text-4xl font-bold">
  Glowing Cyan Text
</h1>

<h2 class="glow-magenta text-[--color-magenta] text-3xl font-bold">
  Glowing Magenta Text
</h2>
```

## Accessibility

Typography follows accessibility best practices:

- **Minimum font size**: 14px for body text
- **Line height**: 1.5+ for comfortable reading
- **Color contrast**: All text meets WCAG AA standards
- **Responsive sizes**: Scales appropriately on all devices
- **Readable fonts**: System fonts ensure consistent rendering

## CSS Definition

```css
/* Heading classes */
.heading-1 {
  font-family: var(--font-display);
  font-size: 3rem;
  line-height: 1.2;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.heading-2 {
  font-family: var(--font-display);
  font-size: 2.25rem;
  line-height: 1.3;
  font-weight: 700;
  letter-spacing: -0.01em;
}

/* Body classes */
.text-body {
  font-size: 1rem;
  line-height: 1.6;
  color: var(--color-fog);
}

.text-small {
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--color-mist);
}
```

## Next Steps

- Explore [Component Examples](../components/ui/button.md)
- Learn about [Colors](colors.md)
- View [Design System Overview](overview.md)
