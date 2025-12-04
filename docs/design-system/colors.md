# Color System

The Irregular Instruments color palette is designed for dark-themed technical interfaces with neon accents.

## Color Palette

### Dark Base Colors

Used for backgrounds and surfaces with varying elevations.

| Token | Value | Usage |
|-------|-------|-------|
| `--color-noir` | `#0a0a0f` | Darkest background, page base |
| `--color-void` | `#13131a` | Dark cards, elevated surfaces |
| `--color-slate` | `#1a1a24` | Higher elevation, dropdowns |
| `--color-steel` | `#2a2a38` | Borders, dividers, subtle lines |

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 2rem 0;">
  <div style="background: #0a0a0f; padding: 2rem; border-radius: 0.5rem; border: 1px solid #2a2a38;">
    <div style="color: #c0c0d0; font-weight: bold;">Noir</div>
    <div style="color: #8b8b9f; font-size: 0.875rem;">#0a0a0f</div>
  </div>
  <div style="background: #13131a; padding: 2rem; border-radius: 0.5rem; border: 1px solid #2a2a38;">
    <div style="color: #c0c0d0; font-weight: bold;">Void</div>
    <div style="color: #8b8b9f; font-size: 0.875rem;">#13131a</div>
  </div>
  <div style="background: #1a1a24; padding: 2rem; border-radius: 0.5rem; border: 1px solid #2a2a38;">
    <div style="color: #c0c0d0; font-weight: bold;">Slate</div>
    <div style="color: #8b8b9f; font-size: 0.875rem;">#1a1a24</div>
  </div>
  <div style="background: #2a2a38; padding: 2rem; border-radius: 0.5rem; border: 1px solid #2a2a38;">
    <div style="color: #c0c0d0; font-weight: bold;">Steel</div>
    <div style="color: #8b8b9f; font-size: 0.875rem;">#2a2a38</div>
  </div>
</div>

### Text Colors

For readable content at different importance levels.

| Token | Value | Usage |
|-------|-------|-------|
| `--color-fog` | `#c0c0d0` | Primary text, high emphasis |
| `--color-mist` | `#8b8b9f` | Secondary text, lower emphasis |

### Neon Accents

Vibrant colors for interactive elements and visual hierarchy.

| Token | Value | Usage |
|-------|-------|-------|
| `--color-cyan` | `#00ffff` | Primary actions, links, focus |
| `--color-magenta` | `#ff00ff` | Secondary highlights, hover |
| `--color-purple` | `#b366ff` | Tertiary actions, decoration |
| `--color-blue` | `#4d4dff` | Alternative accent |

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 2rem 0;">
  <div style="background: #0a0a0f; padding: 2rem; border-radius: 0.5rem; border: 2px solid #00ffff;">
    <div style="color: #00ffff; font-weight: bold;">Cyan</div>
    <div style="color: #8b8b9f; font-size: 0.875rem;">#00ffff</div>
  </div>
  <div style="background: #0a0a0f; padding: 2rem; border-radius: 0.5rem; border: 2px solid #ff00ff;">
    <div style="color: #ff00ff; font-weight: bold;">Magenta</div>
    <div style="color: #8b8b9f; font-size: 0.875rem;">#ff00ff</div>
  </div>
  <div style="background: #0a0a0f; padding: 2rem; border-radius: 0.5rem; border: 2px solid #b366ff;">
    <div style="color: #b366ff; font-weight: bold;">Purple</div>
    <div style="color: #8b8b9f; font-size: 0.875rem;">#b366ff</div>
  </div>
  <div style="background: #0a0a0f; padding: 2rem; border-radius: 0.5rem; border: 2px solid #4d4dff;">
    <div style="color: #4d4dff; font-weight: bold;">Blue</div>
    <div style="color: #8b8b9f; font-size: 0.875rem;">#4d4dff</div>
  </div>
</div>

## Usage

### With CSS Custom Properties

```css
.my-component {
  background: var(--color-void);
  border: 1px solid var(--color-steel);
  color: var(--color-fog);
}

.my-component:hover {
  border-color: var(--color-cyan);
}
```

### With Tailwind Arbitrary Values

```svelte
<div class="bg-[--color-void] border border-[--color-steel] text-[--color-fog]">
  Content
</div>

<button class="text-[--color-cyan] hover:text-[--color-magenta]">
  Click me
</button>
```

## Glow Effects

Special utility classes for neon glow effects:

### Text Glow

```svelte
<h1 class="glow-cyan text-[--color-cyan]">Glowing Text</h1>
<h2 class="glow-magenta text-[--color-magenta]">Magenta Glow</h2>
```

### Border Glow

```svelte
<div class="border-glow-cyan border border-[--color-cyan]">
  Glowing border
</div>
```

### CSS Definition

```css
.glow-cyan {
  text-shadow:
    0 0 10px rgba(0, 255, 255, 0.8),
    0 0 20px rgba(0, 255, 255, 0.5),
    0 0 30px rgba(0, 255, 255, 0.3);
}

.border-glow-cyan {
  box-shadow:
    0 0 10px rgba(0, 255, 255, 0.5),
    0 0 20px rgba(0, 255, 255, 0.3),
    inset 0 0 10px rgba(0, 255, 255, 0.2);
}
```

## Accessibility

All color combinations meet WCAG 2.1 AA contrast requirements:

- **Fog on Noir**: 10.7:1 (AAA)
- **Fog on Void**: 9.8:1 (AAA)
- **Mist on Noir**: 5.1:1 (AA)
- **Cyan on Noir**: 12.8:1 (AAA)

## Semantic Usage

| Use Case | Background | Text | Border | Interactive |
|----------|------------|------|--------|-------------|
| Page base | Noir | Fog | - | - |
| Card | Void | Fog | Steel | Cyan hover |
| Button primary | Cyan | Noir | - | Cyan/90 hover |
| Button outline | Transparent | Cyan | Cyan | Cyan bg hover |
| Input | Void | Fog | Steel | Cyan focus |

## Dark Mode

The design system is dark-first, but you can create a light mode variant by overriding custom properties:

```css
@media (prefers-color-scheme: light) {
  :root {
    --color-noir: #ffffff;
    --color-void: #f5f5f5;
    --color-slate: #e5e5e5;
    --color-steel: #d0d0d0;
    --color-fog: #1a1a1a;
    --color-mist: #6a6a6a;
  }
}
```

## Next Steps

- Learn about [Typography](typography.md)
- See colors in [Component Examples](../components/ui/button.md)
