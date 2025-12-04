# Container Component

A responsive container that centers content and provides consistent horizontal padding with predefined max-widths.

## Import

```svelte
<script>
  import { Container } from '$lib';
</script>
```

## Basic Usage

```svelte
<Container size="lg">
  <h1>Page Content</h1>
  <p>Content automatically centered with proper spacing</p>
</Container>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'sm' \| 'md' \| 'lg' \| 'full'` | `'lg'` | Maximum width of container |
| `children` | `Snippet` | required | Content to render |
| `class` | `string` | `undefined` | Additional CSS classes |

## Sizes

| Size | Max Width | Tailwind Class | Usage |
|------|-----------|----------------|-------|
| `sm` | 768px | `max-w-3xl` | Narrow content, articles |
| `md` | 1024px | `max-w-5xl` | Medium layouts |
| `lg` | 1280px | `max-w-7xl` | Standard pages (default) |
| `full` | 100% | `max-w-full` | Full-width layouts |

## Examples

### Different Sizes

```svelte
<Container size="sm">
  <article class="prose">
    <p>Narrow content for better readability</p>
  </article>
</Container>

<Container size="md">
  <div class="grid grid-cols-2 gap-6">
    {/* Medium width for grids */}
  </div>
</Container>

<Container size="lg">
  <section>
    {/* Standard page content */}
  </section>
</Container>

<Container size="full">
  <div class="hero-section">
    {/* Full-width hero */}
  </div>
</Container>
```

### Nested Containers

```svelte
<Container size="full" class="bg-[--color-void]">
  <Container size="lg">
    <h2>Section Title</h2>
    <p>Inner content with proper max-width</p>
  </Container>
</Container>
```

### Page Layout

```svelte
<!-- +page.svelte -->
<script>
  import { Container } from '$lib';
</script>

<Container size="lg">
  <header class="py-12">
    <h1 class="heading-1 mb-4">Page Title</h1>
    <p class="text-body">Introduction text</p>
  </header>

  <main class="py-12">
    {/* Main content */}
  </main>
</Container>
```

## Styling

Container applies these responsive padding classes:

```css
mx-auto          /* Center horizontally */
px-4            /* 1rem on mobile */
sm:px-6         /* 1.5rem on small screens */
lg:px-8         /* 2rem on large screens */
```

## Accessibility

- Semantic HTML (uses `<div>`)
- Proper spacing for readability
- Responsive padding scales naturally
- Works with screen readers

## Related

- [Card](card.md) - Content container
- [Design System](../../design-system/overview.md) - Layout principles
