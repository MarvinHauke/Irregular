# Color System

The Irregular Instruments color palette is designed for dark-themed interfaces with warm, restrained accents — a 70s-inflected professional aesthetic.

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
    <div style="color: #e0e0e8; font-weight: bold;">Noir</div>
    <div style="color: #a0a0b8; font-size: 0.875rem;">#0a0a0f</div>
  </div>
  <div style="background: #13131a; padding: 2rem; border-radius: 0.5rem; border: 1px solid #2a2a38;">
    <div style="color: #e0e0e8; font-weight: bold;">Void</div>
    <div style="color: #a0a0b8; font-size: 0.875rem;">#13131a</div>
  </div>
  <div style="background: #1a1a24; padding: 2rem; border-radius: 0.5rem; border: 1px solid #2a2a38;">
    <div style="color: #e0e0e8; font-weight: bold;">Slate</div>
    <div style="color: #a0a0b8; font-size: 0.875rem;">#1a1a24</div>
  </div>
  <div style="background: #2a2a38; padding: 2rem; border-radius: 0.5rem; border: 1px solid #2a2a38;">
    <div style="color: #e0e0e8; font-weight: bold;">Steel</div>
    <div style="color: #a0a0b8; font-size: 0.875rem;">#2a2a38</div>
  </div>
</div>

### Text Colors

For readable content at different importance levels.

| Token | Value | Usage |
|-------|-------|-------|
| `--color-fog` | `#e0e0e8` | Primary text, high emphasis |
| `--color-mist` | `#a0a0b8` | Secondary text, lower emphasis |

### Warm Accents

Restrained colors for interactive elements and visual hierarchy.

| Token | Value | Usage |
|-------|-------|-------|
| `--color-cyan` | `#e7d469` | Primary accent — gold. Active states, links, focus |
| `--color-orange` | `#c16b37` | Secondary accent — amber. Decoration, icons |
| `--color-magenta` | `#b60104` | Emphasis accent — dark red. Hover, highlights |

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 2rem 0;">
  <div style="background: #0a0a0f; padding: 2rem; border-radius: 0.5rem; border: 2px solid #e7d469;">
    <div style="color: #e7d469; font-weight: bold;">Gold (cyan)</div>
    <div style="color: #a0a0b8; font-size: 0.875rem;">#e7d469</div>
  </div>
  <div style="background: #0a0a0f; padding: 2rem; border-radius: 0.5rem; border: 2px solid #c16b37;">
    <div style="color: #c16b37; font-weight: bold;">Amber (orange)</div>
    <div style="color: #a0a0b8; font-size: 0.875rem;">#c16b37</div>
  </div>
  <div style="background: #0a0a0f; padding: 2rem; border-radius: 0.5rem; border: 2px solid #b60104;">
    <div style="color: #b60104; font-weight: bold;">Dark Red (magenta)</div>
    <div style="color: #a0a0b8; font-size: 0.875rem;">#b60104</div>
  </div>
</div>

## Usage

### With Tailwind Arbitrary Values

```svelte
<div class="bg-[--color-void] border border-[--color-steel] text-[--color-fog]">
  Content
</div>

<button class="text-[--color-cyan] hover:text-[--color-magenta]">
  Click me
</button>
```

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

## Glow Effects

Utility classes for accent glow:

### Text Glow

```svelte
<h1 class="glow-cyan text-[--color-cyan]">Gold Glow</h1>
<h2 class="glow-magenta text-[--color-magenta]">Red Glow</h2>
```

### Border Glow

```svelte
<div class="border-glow-cyan border border-[--color-cyan]">
  Gold border glow
</div>
```

### CSS Definition

```css
.glow-cyan {
  text-shadow:
    0 0 10px rgba(231, 212, 105, 0.8),
    0 0 20px rgba(231, 212, 105, 0.5),
    0 0 30px rgba(231, 212, 105, 0.3);
}

.border-glow-cyan {
  box-shadow:
    0 0 10px rgba(231, 212, 105, 0.5),
    0 0 20px rgba(231, 212, 105, 0.3),
    inset 0 0 10px rgba(231, 212, 105, 0.2);
}
```

## Semantic Usage

| Use Case | Background | Text | Border | Interactive |
|----------|------------|------|--------|-------------|
| Page base | Noir | Fog | — | — |
| Card | Void | Fog | Steel | Gold hover |
| Button primary | Gold | Noir | — | Gold/90 hover |
| Button outline | Transparent | Gold | Gold | Gold bg hover |
| Input | Void | Fog | Steel | Gold focus |
| Active nav link | — | Gold | Gold bottom | — |

## Next Steps

- Learn about [Typography](typography.md)
- See colors in [Component Examples](../components/ui/button.md)
