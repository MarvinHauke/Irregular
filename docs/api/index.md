# API Reference

Complete API documentation for all Irregular Instruments components and utilities.

## Component Library

The main library exports are available from `$lib`:

```typescript
import {
  // UI Components
  Button,
  Card,
  Container,
  IconBox,

  // Layout Components
  Navigation,
  Footer
} from '$lib';
```

## UI Components

### Button

Versatile button/link component with multiple variants and sizes.

**Source**: `src/lib/components/ui/Button.svelte`

[View Button Documentation →](../components/ui/button.md)

### Card

Container with dark background and hover effects.

**Source**: `src/lib/components/ui/Card.svelte`

[View Card Documentation →](../components/ui/card.md)

### Container

Responsive layout container with max-width constraints.

**Source**: `src/lib/components/ui/Container.svelte`

[View Container Documentation →](../components/ui/container.md)

### IconBox

Decorative icon container with neon color theming.

**Source**: `src/lib/components/ui/IconBox.svelte`

[View IconBox Documentation →](../components/ui/iconbox.md)

## Layout Components

### Navigation

Fixed navigation bar with mobile menu support.

**Source**: `src/lib/components/layout/Navigation.svelte`

[View Navigation Documentation →](../components/layout/navigation.md)

### Footer

Site footer with legal links and copyright.

**Source**: `src/lib/components/layout/Footer.svelte`

[View Footer Documentation →](../components/layout/footer.md)

## TypeScript Interfaces

### ButtonProps

```typescript
interface ButtonProps extends HTMLButtonAttributes {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: Snippet;
  class?: string;
  href?: never;
}
```

### LinkProps

```typescript
interface LinkProps extends HTMLAnchorAttributes {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: Snippet;
  class?: string;
  href: string;
}
```

### CardProps

```typescript
interface Props {
  children: Snippet;
  class?: string;
}
```

### ContainerProps

```typescript
interface Props {
  size?: 'sm' | 'md' | 'lg' | 'full';
  children: Snippet;
  class?: string;
}
```

### IconBoxProps

```typescript
interface Props {
  icon: Snippet;
  color?: 'cyan' | 'magenta';
  class?: string;
}
```

## CSS Custom Properties

### Color Tokens

```css
/* Dark base colors */
--color-noir: #0a0a0f;
--color-void: #13131a;
--color-slate: #1a1a24;
--color-steel: #2a2a38;

/* Text colors */
--color-mist: #8b8b9f;
--color-fog: #c0c0d0;

/* Neon accents */
--color-cyan: #00ffff;
--color-magenta: #ff00ff;
--color-purple: #b366ff;
--color-blue: #4d4dff;
```

### Font Tokens

```css
--font-display: 'Cascadia Code', 'Source Code Pro', 'Menlo', 'Consolas', monospace;
--font-body: system-ui, -apple-system, 'Segoe UI', 'Roboto', sans-serif;
```

## Utility Classes

### Typography

- `.heading-1` through `.heading-5` - Heading styles
- `.text-body` - Body text
- `.text-small` - Small text

### Effects

- `.glow-cyan` - Cyan text glow
- `.glow-magenta` - Magenta text glow
- `.border-glow-cyan` - Cyan border glow

## Dependencies

The component library depends on:

- **Svelte** 5.x - Component framework
- **SvelteKit** 2.x - Application framework
- **TypeScript** 5.x - Type safety
- **Tailwind CSS** 4.x - Utility styling
- **Lucide Svelte** - Icon library

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

Modern browsers with ES2020+ support.

## Source Code

View the complete source code on [GitHub](https://github.com/pforsten/Irregular).
