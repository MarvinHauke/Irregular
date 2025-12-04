# Card Component

A container component with dark background, subtle borders, and hover effects for grouping related content.

## Import

```svelte
<script>
  import { Card } from '$lib';
</script>
```

## Basic Usage

```svelte
<Card>
  <h3 class="heading-4 mb-4">Service Title</h3>
  <p class="text-body">Service description goes here</p>
</Card>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `Snippet` | required | Content to render inside the card |
| `class` | `string` | `undefined` | Additional CSS classes |

## Examples

### With Custom Styling

```svelte
<Card class="hover:shadow-2xl transition-shadow">
  Card content with enhanced hover effect
</Card>
```

### Service Card

```svelte
<script>
  import { Card, IconBox, Button } from '$lib';
  import { Wrench } from 'lucide-svelte';
</script>

<Card>
  <IconBox color="cyan">
    {#snippet icon()}<Wrench />{/snippet}
  </IconBox>
  <h3 class="heading-4 mb-4">Repair Services</h3>
  <p class="text-body mb-6">
    Professional synthesizer maintenance and repair
  </p>
  <Button variant="outline" href="/services">Learn More</Button>
</Card>
```

### Feature Grid

```svelte
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
  <Card>
    <h4 class="heading-5 mb-2">Fast Turnaround</h4>
    <p class="text-small">Most repairs completed within 48 hours</p>
  </Card>
  <Card>
    <h4 class="heading-5 mb-2">Expert Technicians</h4>
    <p class="text-small">Over 20 years of experience</p>
  </Card>
  <Card>
    <h4 class="heading-5 mb-2">Warranty Included</h4>
    <p class="text-small">90-day warranty on all repairs</p>
  </Card>
</div>
```

## Styling

Base styles applied to all cards:

```css
border border-[--color-steel]
bg-[--color-void]/50
p-6
transition-colors duration-300
hover:border-[--color-cyan]/30
```

## Related

- [Container](container.md) - Layout wrapper
- [IconBox](iconbox.md) - Icon container
- [Button](button.md) - Call-to-action button
