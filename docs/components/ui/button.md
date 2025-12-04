# Button Component

A versatile button component that automatically renders as either a `<button>` or `<a>` tag based on props.

## Import

```svelte
<script>
  import { Button } from '$lib';
</script>
```

## Basic Usage

```svelte
<Button variant="primary" onclick={() => alert('Clicked!')}>
  Click Me
</Button>
```

## As a Link

When you provide an `href` prop, the Button automatically renders as an anchor tag:

```svelte
<Button variant="outline" href="/services">
  View Services
</Button>
```

## Variants

The Button supports six visual variants:

### Primary (default)

Bright cyan background for primary actions. Hovers to magenta with sequencer light glow.

```svelte
<Button variant="primary">
  Primary Button
</Button>
```

### Secondary

Magenta background for secondary actions. Brightens on hover with enhanced glow.

```svelte
<Button variant="secondary">
  Secondary Button
</Button>
```

### Outline

Transparent with cyan border. Hovers to magenta border and text with glow.

```svelte
<Button variant="outline">
  Outline Button
</Button>
```

### Ghost

Minimal styling with hover effects. Hovers to slate background with magenta text.

```svelte
<Button variant="ghost">
  Ghost Button
</Button>
```

### Nav (Desktop Navigation)

Minimal navigation link styling for desktop. Active state shows magenta glow with underline indicator.

```svelte
<script>
  import { page } from '$app/stores';

  function isActive(path: string) {
    return $page.url.pathname === path;
  }
</script>

<Button variant="nav" href="/about" active={isActive('/about')}>
  About
</Button>
```

### Nav Mobile (Mobile Navigation)

Block-level navigation link for mobile menus. Active state shows magenta glow with left border.

```svelte
<Button variant="nav-mobile" href="/contact" active={isActive('/contact')}>
  Contact
</Button>
```

## Sizes

Three size options available:

```svelte
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
```

| Size | Padding | Font Size |
|------|---------|-----------|
| `sm` | 1rem × 0.5rem | 0.875rem (14px) |
| `md` | 1.5rem × 0.75rem | 1rem (16px) |
| `lg` | 2rem × 1rem | 1.125rem (18px) |

## Props

### ButtonProps (when rendered as button)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'nav' \| 'nav-mobile'` | `'primary'` | Visual style variant |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size of the button (not used for nav variants) |
| `active` | `boolean` | `false` | Active state for nav variants |
| `class` | `string` | `undefined` | Additional CSS classes |
| `children` | `Snippet` | required | Button content |
| ...rest | `HTMLButtonAttributes` | - | All standard button attributes |

### LinkProps (when rendered as link)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'nav' \| 'nav-mobile'` | `'primary'` | Visual style variant |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size of the button (not used for nav variants) |
| `href` | `string` | required | URL to navigate to |
| `active` | `boolean` | `false` | Active state for nav variants |
| `class` | `string` | `undefined` | Additional CSS classes |
| `children` | `Snippet` | required | Link content |
| ...rest | `HTMLAnchorAttributes` | - | All standard anchor attributes |

## Examples

### With Custom Classes

```svelte
<Button class="shadow-lg hover:shadow-xl" variant="primary">
  Enhanced Button
</Button>
```

### Disabled State

```svelte
<Button disabled variant="primary">
  Disabled Button
</Button>
```

### Full Width

```svelte
<Button class="w-full" variant="primary">
  Full Width Button
</Button>
```

### With Icons

```svelte
<script>
  import { Button } from '$lib';
  import { ArrowRight } from 'lucide-svelte';
</script>

<Button variant="primary">
  Continue <ArrowRight class="ml-2" size={20} />
</Button>
```

### As External Link

```svelte
<Button href="https://example.com" target="_blank" rel="noopener noreferrer">
  External Link
</Button>
```

### Button Group

```svelte
<div class="flex gap-4">
  <Button variant="primary">Save</Button>
  <Button variant="outline">Cancel</Button>
</div>
```

## Styling

The Button component uses these base styles:

```css
/* Base styles (always applied) */
inline-flex items-center justify-center
font-medium transition-colors duration-200
disabled:opacity-50 disabled:cursor-not-allowed
focus:outline-none focus:ring-2 focus:ring-[--color-cyan]
focus:ring-offset-2 focus:ring-offset-[--color-noir]
```

### Variant Styles

**Primary:**
```css
bg-[--color-cyan] text-[--color-noir]
hover:bg-[--color-magenta] hover:text-[--color-fog]
hover:shadow-[0_0_20px_rgba(182,1,4,0.6)]
```

**Secondary:**
```css
bg-[--color-magenta] text-[--color-fog]
hover:brightness-125 hover:shadow-[0_0_20px_rgba(182,1,4,0.6)]
```

**Outline:**
```css
border-2 border-[--color-cyan] text-[--color-cyan]
hover:border-[--color-magenta] hover:text-[--color-magenta]
hover:shadow-[0_0_20px_rgba(182,1,4,0.5)]
```

**Ghost:**
```css
text-[--color-fog]
hover:bg-[--color-slate] hover:text-[--color-magenta]
hover:shadow-[0_0_15px_rgba(182,1,4,0.4)]
```

**Nav (Desktop):**
```css
font-medium tracking-wide uppercase transition-all
/* Active state */
glow-magenta text-[--color-magenta] + underline indicator
/* Inactive hover */
text-[--color-fog] hover:text-[--color-magenta] + JS glow effect
```

**Nav Mobile:**
```css
block py-3 px-4 font-medium tracking-wide uppercase
/* Active state */
glow-magenta text-[--color-magenta] bg-[--color-magenta]/5 border-l-4
/* Inactive hover */
text-[--color-fog] hover:text-[--color-magenta] hover:bg-[--color-slate]/50
```

## Accessibility

The Button component follows accessibility best practices:

- ✅ Proper semantic HTML (`<button>` vs `<a>`)
- ✅ Focus ring for keyboard navigation
- ✅ Disabled state properly indicated
- ✅ High contrast ratios (WCAG AA+)
- ✅ Touch-friendly sizes (minimum 44×44px)
- ✅ Clear hover/active states

## Source Code

View the [Button component source](https://github.com/pforsten/Irregular/blob/main/src/lib/components/ui/Button.svelte) on GitHub.

## Related

- [Card](card.md) - Container component
- [IconBox](iconbox.md) - Icon container
- [Design System](../../design-system/overview.md) - Color and typography
