# Footer Component

Site footer with brand name, legal links (Impressum/Datenschutz), and copyright notice. Features responsive layout.

## Import

```svelte
<script>
  import { Footer } from '$lib';
</script>
```

## Basic Usage

```svelte
<!-- In +layout.svelte -->
<script>
  import { Navigation, Footer } from '$lib';
</script>

<div class="flex min-h-screen flex-col">
  <Navigation />
  <main class="flex-1">
    <slot />
  </main>
  <Footer />
</div>
```

## Features

- **Responsive Layout** - Stacks on mobile, horizontal on desktop
- **Brand Display** - "IRREGULAR INSTRUMENTS" with cyan accent
- **Legal Links** - Impressum and Datenschutz pages
- **Auto Copyright** - Current year automatically updated
- **Consistent Styling** - Matches overall theme

## Structure

The footer contains three sections:

1. **Brand** - Company/project name
2. **Legal Links** - Impressum, Datenschutz
3. **Copyright** - Current year

## Responsive Behavior

- **Mobile** (`< 768px`): Stacked vertically, centered
- **Desktop** (`>= 768px`): Horizontal layout, space-between

## Customization

### Adding Links

Edit the footer markup to add social links or additional pages:

```svelte
<div class="flex gap-6">
  <a href="/impressum">Impressum</a>
  <a href="/datenschutz">Datenschutz</a>
  <a href="/terms">Terms</a>
  <a href="/privacy">Privacy</a>
</div>
```

### Social Media Icons

```svelte
<script>
  import { Footer } from '$lib';
  import { Github, Twitter, Instagram } from 'lucide-svelte';
</script>

<!-- Extend the footer -->
<footer class="bg-[--color-void] py-12">
  <Container>
    <!-- Brand section -->
    <!-- ... -->

    <!-- Social links -->
    <div class="flex gap-4">
      <a href="https://github.com" class="hover:text-[--color-cyan]">
        <Github size={24} />
      </a>
      <a href="https://twitter.com" class="hover:text-[--color-cyan]">
        <Twitter size={24} />
      </a>
    </div>
  </Container>
</footer>
```

## Styling

Key styles applied:

```css
/* Footer container */
bg-[--color-void]
py-12

/* Layout */
flex flex-col md:flex-row
items-center justify-between
gap-4

/* Links */
text-small
transition-colors
hover:text-[--color-cyan]
```

## Accessibility

- ✅ Semantic `<footer>` element
- ✅ Keyboard navigable links
- ✅ Proper contrast ratios
- ✅ Clear hover states

## Integration

### Full Page Layout

```svelte
<!-- src/routes/+layout.svelte -->
<script>
  import { Navigation, Footer } from '$lib';
</script>

<div class="flex min-h-screen flex-col bg-[--color-noir]">
  <Navigation />

  <main class="flex-1 pt-16">
    <slot />
  </main>

  <Footer />
</div>
```

## Related

- [Navigation](navigation.md) - Site navigation
- [Container](../ui/container.md) - Layout wrapper
