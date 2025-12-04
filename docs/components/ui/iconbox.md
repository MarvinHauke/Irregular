# IconBox Component

A decorative container for icons with consistent sizing and neon color theming, typically used with lucide-svelte icons.

## Import

```svelte
<script>
  import { IconBox } from '$lib';
  import { Wrench } from 'lucide-svelte';
</script>
```

## Basic Usage

```svelte
<IconBox color="cyan">
  {#snippet icon()}<Wrench />{/snippet}
</IconBox>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `icon` | `Snippet` | required | Icon snippet to render |
| `color` | `'cyan' \| 'magenta'` | `'cyan'` | Color theme |
| `class` | `string` | `undefined` | Additional CSS classes |

## Colors

| Color | Hex | Usage |
|-------|-----|-------|
| `cyan` | `#00ffff` | Primary icons (default) |
| `magenta` | `#ff00ff` | Secondary icons |

## Examples

### With Lucide Icons

```svelte
<script>
  import { IconBox } from '$lib';
  import { Wrench, Settings, Zap } from 'lucide-svelte';
</script>

<IconBox color="cyan">
  {#snippet icon()}<Wrench size={32} />{/snippet}
</IconBox>

<IconBox color="magenta">
  {#snippet icon()}<Settings size={32} />{/snippet}
</IconBox>
```

### In a Service Card

```svelte
<script>
  import { Card, IconBox, Button } from '$lib';
  import { Wrench } from 'lucide-svelte';
</script>

<Card>
  <IconBox color="cyan">
    {#snippet icon()}<Wrench size={32} />{/snippet}
  </IconBox>
  <h3 class="heading-4 mb-4">Repair Services</h3>
  <p class="text-body mb-6">Expert synthesizer maintenance</p>
  <Button variant="outline">Learn More</Button>
</Card>
```

### Features Grid

```svelte
<script>
  import { IconBox } from '$lib';
  import { Wrench, Settings, Zap } from 'lucide-svelte';
</script>

<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
  <div class="text-center">
    <div class="flex justify-center">
      <IconBox color="cyan">
        {#snippet icon()}<Wrench size={32} />{/snippet}
      </IconBox>
    </div>
    <h3 class="heading-5 mt-4">Repair</h3>
  </div>

  <div class="text-center">
    <div class="flex justify-center">
      <IconBox color="magenta">
        {#snippet icon()}<Settings size={32} />{/snippet}
      </IconBox>
    </div>
    <h3 class="heading-5 mt-4">Maintenance</h3>
  </div>

  <div class="text-center">
    <div class="flex justify-center">
      <IconBox color="cyan">
        {#snippet icon()}<Zap size={32} />{/snippet}
      </IconBox>
    </div>
    <h3 class="heading-5 mt-4">Upgrades</h3>
  </div>
</div>
```

### Custom Sizing

```svelte
<IconBox class="h-20 w-20" color="cyan">
  {#snippet icon()}<Wrench size={40} />{/snippet}
</IconBox>

<IconBox class="h-12 w-12" color="magenta">
  {#snippet icon()}<Settings size={24} />{/snippet}
</IconBox>
```

## Styling

Base styles:

```css
mb-6                                    /* Bottom margin */
flex h-16 w-16                         /* Fixed 64×64px size */
items-center justify-center            /* Center icon */
bg-[--color-slate]                     /* Dark background */
```

## Related

- [Card](card.md) - Container for icon + content
- [Button](button.md) - Call-to-action component
- [Colors](../../design-system/colors.md) - Color system
