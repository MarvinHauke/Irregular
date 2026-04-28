/**
 * Irregular Instruments Component Library
 *
 * A collection of reusable UI and layout components with a synth repair theme.
 * Features a dark, neon-accented design system optimized for technical interfaces.
 *
 * @module irregular-instruments
 */

// UI Components
/**
 * A versatile button component that can render as either a button or link.
 * Supports multiple variants (primary, secondary, outline, ghost) and sizes (sm, md, lg).
 *
 * @example
 * ```svelte
 * <Button variant="primary" size="lg">Click Me</Button>
 * ```
 */
export { default as Button } from './components/ui/Button.svelte';

/**
 * A card container with optional neon glow effects.
 * Used for grouping related content with visual elevation.
 *
 * @example
 * ```svelte
 * <Card glow="cyan">Card content</Card>
 * ```
 */
export { default as Card } from './components/ui/Card.svelte';

/**
 * A responsive container component with predefined max-widths.
 * Provides consistent content spacing and centering.
 *
 * @example
 * ```svelte
 * <Container size="lg">Page content</Container>
 * ```
 */
export { default as Container } from './components/ui/Container.svelte';

/**
 * A decorative icon container with optional glow effects.
 * Wraps lucide-svelte icons with consistent styling.
 *
 * @example
 * ```svelte
 * <IconBox icon={Wrench} glow="cyan" />
 * ```
 */
export { default as IconBox } from './components/ui/IconBox.svelte';

/**
 * Card component for DIY project post previews (listing + home feed).
 */
export { default as PostCard } from './components/ui/PostCard.svelte';

// Layout Components
/**
 * The main navigation component with responsive mobile menu.
 * Features fixed positioning and smooth color transitions.
 *
 * @example
 * ```svelte
 * <Navigation />
 * ```
 */
export { default as Navigation } from './components/layout/Navigation.svelte';

/**
 * Footer component with social links and copyright information.
 * Provides consistent bottom spacing and styling.
 *
 * @example
 * ```svelte
 * <Footer />
 * ```
 */
export { default as Footer } from './components/layout/Footer.svelte';
