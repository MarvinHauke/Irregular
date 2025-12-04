# Navigation Component

A responsive navigation bar with mobile menu support, fixed positioning, backdrop blur, and active link highlighting.

## Import

```svelte
<script>
  import { Navigation } from '$lib';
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

- **Fixed Positioning** - Stays at top during scroll
- **Backdrop Blur** - Semi-transparent with blur effect
- **Active Link Highlighting** - Cyan color for current page
- **Mobile Menu** - Hamburger menu on smaller screens
- **Smooth Transitions** - Animated menu and hover states

## Navigation Links

Default navigation items (editable in component source):

- Home (`/`)
- Blog (`/blog`)
- About (`/about`)
- Contact (`/contact`)

## Customization

### Modifying Links

Edit the `navLinks` array in `Navigation.svelte`:

```typescript
const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' }
];
```

### Styling

The component uses these key styles:

```css
/* Navigation bar */
fixed top-0 z-50 w-full
bg-[--color-void]/95
backdrop-blur-sm
border-b border-[--color-steel]

/* Active link */
text-[--color-cyan]

/* Link hover */
hover:text-[--color-cyan]
```

## Mobile Behavior

- **Breakpoint**: `md` (768px)
- **Below breakpoint**: Hamburger menu icon
- **Above breakpoint**: Horizontal navigation
- **Menu animation**: Smooth slide-down effect

## Accessibility

- ✅ Semantic `<nav>` element
- ✅ Keyboard navigable
- ✅ Focus indicators
- ✅ ARIA labels for menu button
- ✅ Proper heading hierarchy

## Integration

### With SvelteKit Layout

```svelte
<!-- src/routes/+layout.svelte -->
<script>
  import { Navigation } from '$lib';
  import '../app.css';
</script>

<Navigation />
<div class="mt-16"> <!-- Offset for fixed nav -->
  <slot />
</div>
```

### Fixed Height Consideration

The navigation has a fixed height of 64px (4rem). Add top padding/margin to page content:

```svelte
<main class="pt-16"> <!-- 64px offset -->
  Page content
</main>
```

## Related

- [Footer](footer.md) - Site footer component
- [Container](../ui/container.md) - Content wrapper
