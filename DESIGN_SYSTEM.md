# Design System - Synth Repair

## Color Palette

### Dark Base Colors

- `--color-noir`: #0a0a0f (Darkest background)
- `--color-void`: #13131a (Dark background, cards)
- `--color-slate`: #1a1a24 (Elevated surfaces)
- `--color-steel`: #2a2a38 (Borders, dividers)

### Text Colors

- `--color-mist`: #8b8b9f (Secondary text)
- `--color-fog`: #c0c0d0 (Primary text)

### Neon Accents

- `--color-cyan-neon`: #00ffff (Primary actions, links)
- `--color-magenta-neon`: #ff00ff (Accent highlights)
- `--color-purple-neon`: #b366ff (Secondary actions)
- `--color-blue-neon`: #4d4dff (Alternative accent)

## Typography

### Font Families

- **Display/Headings**: Monospace stack (Cascadia Code, Source Code Pro, Menlo, Consolas)
- **Body**: System UI stack (system-ui, -apple-system, Segoe UI, Roboto)

### Usage

```svelte
<!-- Display text (monospace) -->
<h1 class="font-[family-name:--font-display]">SYNTH REPAIR</h1>

<!-- Body text (default) -->
<p class="text-[--color-fog]">Regular paragraph text</p>
```

## Components

### Button

```svelte
import {Button} from '$lib';

<Button variant="primary" size="lg">
	{#snippet children()}Click Me{/snippet}
</Button>
```

**Variants**: `primary`, `secondary`, `outline`, `ghost`
**Sizes**: `sm`, `md`, `lg`

### Card

```svelte
import {Card} from '$lib';

<Card glow="cyan">
	{#snippet children()}Card content{/snippet}
</Card>
```

**Glow options**: `cyan`, `magenta`, `none`

### Container

```svelte
import {Container} from '$lib';

<Container size="lg">
	{#snippet children()}Page content{/snippet}
</Container>
```

**Sizes**: `sm`, `md`, `lg`, `full`

## Utility Classes

### Glow Effects (Text)

- `.glow-cyan` - Cyan neon glow
- `.glow-magenta` - Magenta neon glow
- `.glow-purple` - Purple neon glow

### Box Glow (Borders)

- `.border-glow-cyan` - Cyan border glow
- `.border-glow-magenta` - Magenta border glow

### Example

```svelte
<h1 class="glow-cyan text-[--color-cyan-neon]">Glowing Text</h1>
<div class="border-glow-cyan border border-[--color-cyan-neon]">Glowing border</div>
```

## Image Optimization

Images can be optimized using vite-imagetools:

```svelte
import myImage from './path/to/image.jpg?w=800&format=webp';

<img src={myImage} alt="Description" />
```

Available transformations:

- `?w=800` - Width
- `?h=600` - Height
- `?format=webp` - Convert to WebP
- `?quality=80` - Set quality (0-100)
- `?blur=5` - Apply blur

## Layout Structure

```
Navigation (fixed top)
  ↓
Main Content (flex-1)
  ↓
Footer
```

The layout automatically handles:

- Fixed navigation with spacer
- Responsive mobile menu
- Footer at bottom
- Min-height full screen
