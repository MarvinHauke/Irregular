# Quick Start

Get up and running with Irregular Instruments components in minutes.

## Basic Usage

### Importing Components

All components are exported from the main library entry point:

```svelte
<script>
  import { Button, Card, Container } from '$lib';
</script>
```

### Creating a Simple Page

Here's a minimal example using core components:

```svelte
<script>
  import { Container, Card, Button } from '$lib';
</script>

<Container size="lg">
  <h1 class="heading-1 mb-8">Welcome to Irregular Instruments</h1>

  <Card class="mb-6">
    <h2 class="heading-3 mb-4">Synth Repair Services</h2>
    <p class="text-body mb-4">
      Professional repair and maintenance for all your synthesizers.
    </p>
    <Button variant="primary" href="/services">
      Learn More
    </Button>
  </Card>
</Container>
```

## Using the Design System

### CSS Custom Properties

The design system uses CSS custom properties for theming:

```svelte
<div style="background: var(--color-void); color: var(--color-fog);">
  Dark-themed content
</div>
```

### Typography Classes

Predefined typography classes for consistent text styling:

```svelte
<h1 class="heading-1">Large Display Heading</h1>
<h2 class="heading-2">Section Heading</h2>
<p class="text-body">Regular body text</p>
<p class="text-small">Small text for captions</p>
```

### Color Palette

```svelte
<!-- Background colors -->
<div class="bg-[--color-noir]">Darkest background</div>
<div class="bg-[--color-void]">Dark background</div>
<div class="bg-[--color-slate]">Elevated surface</div>

<!-- Text colors -->
<p class="text-[--color-fog]">Primary text</p>
<p class="text-[--color-mist]">Secondary text</p>

<!-- Accent colors -->
<span class="text-[--color-cyan]">Cyan accent</span>
<span class="text-[--color-magenta]">Magenta accent</span>
```

## Component Examples

### Button Variants

```svelte
<script>
  import { Button } from '$lib';
</script>

<Button variant="primary">Primary Action</Button>
<Button variant="secondary">Secondary Action</Button>
<Button variant="outline">Outline Style</Button>
<Button variant="ghost">Ghost Button</Button>
```

### Button Sizes

```svelte
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
```

### Cards with Icons

```svelte
<script>
  import { Card, IconBox } from '$lib';
  import { Wrench } from 'lucide-svelte';
</script>

<Card>
  <IconBox color="cyan">
    {#snippet icon()}<Wrench />{/snippet}
  </IconBox>
  <h3 class="heading-4">Repair Services</h3>
  <p class="text-body">Expert synthesizer maintenance</p>
</Card>
```

### Responsive Container

```svelte
<script>
  import { Container } from '$lib';
</script>

<Container size="sm">Narrow content (768px max)</Container>
<Container size="md">Medium content (1024px max)</Container>
<Container size="lg">Large content (1280px max)</Container>
<Container size="full">Full width</Container>
```

## Layout Structure

A typical page layout using the framework:

```svelte
<!-- +layout.svelte -->
<script>
  import { Navigation, Footer } from '$lib';
  import '../app.css';
</script>

<div class="flex min-h-screen flex-col">
  <Navigation />

  <main class="flex-1">
    <slot />
  </main>

  <Footer />
</div>
```

## Next Steps

- Explore the [Design System](../design-system/overview.md)
- Browse [Component Documentation](../components/ui/button.md)
- Check out the [API Reference](../api/index.md)
