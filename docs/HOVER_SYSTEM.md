# Interactive Hover & Highlight System

## 🎨 Color Palette

The Irregular Instruments design uses three accent colors for interactive elements:

| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| **Cyan** | `#e7d469` | `rgb(231, 212, 105)` | Primary actions, default state |
| **Orange** | `#c16b37` | `rgb(193, 107, 55)` | Secondary highlights |
| **Magenta** | `#b60104` | `rgb(182, 1, 4)` | Hover states, active/selected (sequencer light) |

## 🎯 Design Concept

### Sequencer-Inspired Interaction Model

The design is inspired by hardware synthesizer sequencers, where lit steps indicate active states. Magenta represents "powered on" or "active" states, creating that distinctive electronic music hardware aesthetic.

### Hierarchy of Interaction

1. **Default State**: Cyan (primary accent) or Fog (neutral)
2. **Hover State**: Magenta (sequencer light activation)
3. **Active/Selected**: Magenta with persistent glow + underline indicator
4. **Focus State**: Ring matching the element's primary color

### Transition Flow

```
Default (Cyan/Fog) → Hover (Magenta Glow) → Active/Click (Scale + Glow) → Selected (Magenta + Indicator)
```

## 🔧 Button Variants

### Primary Button
- **Default**: Cyan background, noir text
- **Hover**: Magenta background with glow effect (sequencer light)
- **Active**: Scale down (0.95) for tactile feedback
- **Focus**: Cyan ring

```svelte
<Button variant="primary">Primary Action</Button>
```

### Secondary Button
- **Default**: Magenta background, fog text
- **Hover**: Brighter magenta with enhanced glow
- **Active**: Scale down
- **Focus**: Magenta ring

```svelte
<Button variant="secondary">Secondary Action</Button>
```

### Outline Button
- **Default**: Transparent with cyan border and text
- **Hover**: Magenta border and text with glow
- **Active**: Scale down
- **Focus**: Cyan ring

```svelte
<Button variant="outline">Outline Action</Button>
```

### Ghost Button
- **Default**: Transparent with fog text
- **Hover**: Slate background, magenta text with glow
- **Active**: Scale down
- **Focus**: Magenta ring

```svelte
<Button variant="ghost">Ghost Action</Button>
```

### Nav Button (Desktop)
- **Default**: Fog text, minimal styling
- **Hover**: Magenta text with glow effect
- **Active**: Magenta glow + underline indicator below
- **Focus**: Standard focus ring

```svelte
<Button variant="nav" href="/about" active={isActive('/about')}>
  About
</Button>
```

### Nav Mobile Button
- **Default**: Fog text, block layout with padding
- **Hover**: Magenta text with glow + slate background
- **Active**: Magenta glow + background tint + left border
- **Focus**: Standard focus ring

```svelte
<Button variant="nav-mobile" href="/contact" active={isActive('/contact')}>
  Contact
</Button>
```

## ✨ Utility Classes

### Text Glow Effects

Add luminous glow to text elements:

```svelte
<h1 class="glow-cyan text-[--color-cyan]">Cyan Glow</h1>
<h2 class="glow-orange text-[--color-orange]">Orange Glow</h2>
<h3 class="glow-magenta text-[--color-magenta]">Magenta Glow</h3>
```

**Effect**: Multi-layer text shadow with decreasing opacity

### Border Glow Effects

Add glowing borders to containers:

```svelte
<div class="border border-[--color-cyan] border-glow-cyan">
  Glowing cyan border
</div>

<div class="border border-[--color-orange] border-glow-orange">
  Glowing orange border
</div>

<div class="border border-[--color-magenta] border-glow-magenta">
  Glowing magenta border
</div>
```

**Effect**: Outer glow + inner glow on borders

### Hover Underline

Animated underline that grows on hover:

```svelte
<a href="/page" class="hover-underline-cyan">Link with cyan underline</a>
<a href="/page" class="hover-underline-orange">Link with orange underline</a>
<a href="/page" class="hover-underline-magenta">Link with magenta underline</a>
```

**Effect**: 0 → 100% width transition on hover

### Selected/Active States

Highlight selected items:

```svelte
<div class="border selected-cyan">Selected item (cyan)</div>
<div class="border selected-orange">Selected item (orange)</div>
<div class="border selected-magenta">Selected item (magenta)</div>
```

**Effect**: Colored border + subtle background + glow

### Card Hover Effects

Interactive cards with lift effect:

```svelte
<div class="border card-hover-cyan">Hover me (cyan)</div>
<div class="border card-hover-orange">Hover me (orange)</div>
<div class="border card-hover-magenta">Hover me (magenta)</div>
```

**Effect**: Border color change + glow + translateY(-2px)

## 🎨 Usage Examples

### Navigation Links (Using Button Component)

The navigation links use the Button component with special `nav` and `nav-mobile` variants that provide built-in hover effects and active state indicators.

```svelte
<script>
  import { page } from '$app/stores';
  import { Button } from '$lib';

  function isActive(path: string) {
    return $page.url.pathname === path;
  }
</script>

<!-- Desktop Navigation -->
<nav class="hidden md:flex md:items-center md:space-x-12">
  <Button variant="nav" href="/" active={isActive('/')}>
    Home
  </Button>
  <Button variant="nav" href="/about" active={isActive('/about')}>
    About
  </Button>
  <Button variant="nav" href="/services" active={isActive('/services')}>
    Services
  </Button>
</nav>

<!-- Mobile Navigation -->
<div class="md:hidden space-y-2">
  <Button variant="nav-mobile" href="/" active={isActive('/')}>
    Home
  </Button>
  <Button variant="nav-mobile" href="/about" active={isActive('/about')}>
    About
  </Button>
</div>
```

**Features:**
- Active links show magenta glow with underline indicator (desktop) or left border (mobile)
- Hover shows magenta glow effect on inactive links
- Fully accessible with keyboard navigation

### Interactive Cards

```svelte
<div class="border border-[--color-steel] card-hover-orange p-6">
  <h3 class="heading-4 mb-4">Service Title</h3>
  <p class="text-body mb-4">Service description</p>
  <Button variant="outline">Learn More</Button>
</div>
```

### Hero Section with Glow

```svelte
<section class="py-20 text-center">
  <h1 class="heading-1 glow-cyan text-[--color-cyan] mb-6">
    IRREGULAR INSTRUMENTS
  </h1>
  <p class="text-hero mb-8">Synth repair and circuit care</p>
  <div class="flex gap-4 justify-center">
    <Button variant="primary">Get Started</Button>
    <Button variant="outline">Learn More</Button>
  </div>
</section>
```

### Tabbed Interface

```svelte
<div class="flex border-b border-[--color-steel]">
  <button class="px-6 py-3 selected-cyan">Active Tab</button>
  <button class="px-6 py-3 hover-underline-orange">Tab 2</button>
  <button class="px-6 py-3 hover-underline-orange">Tab 3</button>
</div>
```

### Icon Buttons with States

```svelte
<button class="
  p-3
  border border-[--color-steel]
  hover:border-[--color-orange]
  hover:shadow-[0_0_15px_rgba(193,107,55,0.4)]
  transition-all duration-300
  active:scale-95
">
  <Icon name="settings" />
</button>
```

## 🎭 Animation Timings

All transitions use consistent timing for cohesive feel:

- **Default transition**: `300ms` (most hover effects)
- **Quick feedback**: `200ms` (active states)
- **Slow reveal**: `500ms` (entrance animations)

```css
transition-all duration-300  /* Standard */
transition-colors duration-200  /* Color only */
```

## 🔍 Focus States

All interactive elements include visible focus rings:

```css
focus:outline-none
focus:ring-2
focus:ring-[--color-cyan]
focus:ring-offset-2
focus:ring-offset-[--color-noir]
```

Colors adapt based on element:
- **Primary/Outline**: Cyan ring
- **Secondary**: Magenta ring
- **Ghost**: Orange ring

## ♿ Accessibility

- **Keyboard navigation**: All focus states clearly visible
- **Touch targets**: Minimum 44×44px for interactive elements
- **Color contrast**: All text meets WCAG AA standards
- **Reduced motion**: Respects `prefers-reduced-motion`

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## 📱 Responsive Considerations

- **Mobile**: Hover effects become tap states
- **Touch devices**: Focus rings appear on tap
- **Desktop**: Full hover/focus interaction

```svelte
<!-- Adapts to touch vs mouse -->
<button class="
  hover:bg-[--color-orange]
  active:scale-95
  transition-all
">
  Works on all devices
</button>
```

## 🎨 Color Combination Matrix

| Element | Default | Hover | Active/Selected | Focus |
|---------|---------|-------|----------------|-------|
| Primary Button | Cyan BG | Magenta BG + Glow | Scale | Cyan Ring |
| Secondary Button | Magenta BG | Brighter Magenta + Glow | Scale | Magenta Ring |
| Outline Button | Cyan Border | Magenta Border/Text + Glow | Scale | Cyan Ring |
| Ghost Button | Transparent | Slate BG + Magenta Text + Glow | Scale | Magenta Ring |
| Nav Link (Desktop) | Fog Text | Magenta Text + Glow | Magenta + Underline | Standard Ring |
| Nav Link (Mobile) | Fog Text | Magenta Text + Glow + Slate BG | Magenta + Left Border + BG Tint | Standard Ring |
| Card | Steel Border | Magenta Border + Glow | Lift | - |
| Tab (Active) | Cyan BG + Glow | - | - | Cyan Ring |
| Tab (Inactive) | Transparent | Orange Underline | - | Orange Ring |

## 🎛️ Sequencer Light Effect

The signature "sequencer light" effect uses magenta to mimic hardware synthesizer step sequencers:

### Desktop Navigation Active Indicator

```svelte
<!-- Magenta underline with multi-layer glow -->
<span
  class="absolute -bottom-[21px] left-0 h-[3px] w-full bg-[--color-magenta]"
  style="
    box-shadow:
      0 0 8px rgba(182, 1, 4, 0.8),
      0 0 15px rgba(182, 1, 4, 0.5),
      0 2px 10px rgba(182, 1, 4, 0.4);
  "
></span>
```

### Hover Glow Effect

The magenta glow on hover is applied via JavaScript for smooth transitions:

```javascript
// Applied on mouseenter
elementRef.style.textShadow =
  '0 0 10px rgba(182, 1, 4, 0.8), 0 0 20px rgba(182, 1, 4, 0.5), 0 0 30px rgba(182, 1, 4, 0.3)';

// Removed on mouseleave
elementRef.style.textShadow = '';
```

This creates that authentic "lit LED" effect found on classic hardware.

## 🚀 Implementation Tips

1. **Use sparingly**: Not every element needs a glow effect
2. **Hierarchy matters**: Primary actions get cyan, secondary get orange
3. **Consistency**: Use the same color for similar actions across the site
4. **Performance**: Glow effects use box-shadow which is GPU-accelerated
5. **Testing**: Check hover states on both light/dark displays

## 📝 Component Integration

To add these effects to custom components:

```svelte
<script>
  let isSelected = $state(false);
</script>

<button
  class="
    px-6 py-3
    border border-[--color-steel]
    {isSelected ? 'selected-cyan' : ''}
    hover:border-[--color-orange]
    hover:shadow-[0_0_15px_rgba(193,107,55,0.4)]
    transition-all duration-300
    active:scale-95
  "
  onclick={() => isSelected = !isSelected}
>
  Toggle Selection
</button>
```

---

This hover system creates a cohesive, visually rich interaction model while maintaining performance and accessibility. 🎨✨
