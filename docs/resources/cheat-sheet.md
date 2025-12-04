# Quick Reference

## 🚀 Common Commands

### Development

```bash
npm run dev              # Start dev server (localhost:5173)
npm run build            # Build for production
npm run preview          # Preview production build
```

### Documentation

```bash
npm run docs:typedoc     # Generate API docs from JSDoc
npm run docs:serve       # Serve docs (localhost:8000)
npm run docs:build       # Build static docs site
npm run docs:deploy      # Deploy to GitHub Pages
```

### Testing

```bash
npm run test             # Run all tests
npm run test:unit        # Run unit tests (Vitest)
npm run test:e2e         # Run E2E tests (Playwright)
```

### Code Quality

```bash
npm run check            # Type check with svelte-check
npm run lint             # Lint with ESLint + Prettier
npm run format           # Format with Prettier
```

## 📦 Import Components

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

## 🎨 Quick Examples

### Button

```svelte
<Button variant="primary" size="lg">Click Me</Button>
<Button variant="outline" href="/page">Link Button</Button>
```

### Card

```svelte
<Card class="p-6">
	<h3>Title</h3>
	<p>Content</p>
</Card>
```

### Container

```svelte
<Container size="lg">
	<!-- Centered content with max-width -->
</Container>
```

### IconBox

```svelte
<script>
	import { Wrench } from 'lucide-svelte';
</script>

<IconBox color="cyan">
	{#snippet icon()}<Wrench />{/snippet}
</IconBox>
```

## 🎨 Design Tokens

### Colors

```css
/* Backgrounds */
bg-[--color-noir]     /* #0a0a0f - Darkest */
bg-[--color-void]     /* #13131a - Dark */
bg-[--color-slate]    /* #1a1a24 - Elevated */

/* Text */
text-[--color-fog]    /* #c0c0d0 - Primary */
text-[--color-mist]   /* #8b8b9f - Secondary */

/* Accents */
text-[--color-cyan]   /* #00ffff - Primary accent */
text-[--color-magenta] /* #ff00ff - Secondary accent */
```

### Typography

```svelte
<h1 class="heading-1">Large Heading</h1>
<h2 class="heading-2">Section Heading</h2>
<p class="text-body">Body text</p>
<p class="text-small">Small text</p>
```

### Effects

```svelte
<h1 class="glow-cyan text-[--color-cyan]">Glowing Text</h1>
<div class="border-glow-cyan border border-[--color-cyan]">Glowing Border</div>
```

## 📐 Layout Pattern

```svelte
<!-- +layout.svelte -->
<script>
	import { Navigation, Footer } from '$lib';
	import '../app.css';
</script>

<div class="flex min-h-screen flex-col">
	<Navigation />
	<main class="flex-1 pt-16">
		<slot />
	</main>
	<Footer />
</div>
```

## 📂 File Paths

| Path                         | Description          |
| ---------------------------- | -------------------- |
| `src/lib/components/ui/`     | UI components        |
| `src/lib/components/layout/` | Layout components    |
| `src/lib/index.ts`           | Public API exports   |
| `src/routes/`                | SvelteKit routes     |
| `src/app.css`                | Global styles        |
| `docs/`                      | Documentation source |
| `static/`                    | Static assets        |

## 🔧 Configuration

| File                 | Purpose                 |
| -------------------- | ----------------------- |
| `svelte.config.js`   | SvelteKit configuration |
| `vite.config.ts`     | Vite build config       |
| `tsconfig.json`      | TypeScript config       |
| `tailwind.config.js` | Tailwind CSS config     |
| `eslint.config.js`   | ESLint rules            |
| `.prettierrc`        | Prettier formatting     |
| `mkdocs.yml`         | Documentation config    |
| `typedoc.json`       | API docs config         |

## 🌐 URLs

| Service      | URL                                   |
| ------------ | ------------------------------------- |
| Dev Server   | http://localhost:5173                 |
| Docs Server  | http://127.0.0.1:8000/Irregular/      |
| GitHub Pages | https://pforsten.github.io/Irregular  |
| Repository   | https://github.com/pforsten/Irregular |

## 📚 Documentation Structure

```
Documentation Homepage
├── Getting Started
│   ├── Installation
│   └── Quick Start
├── Design System
│   ├── Overview
│   ├── Colors
│   └── Typography
├── Components
│   ├── UI Components (Button, Card, Container, IconBox)
│   └── Layout Components (Navigation, Footer)
└── API Reference
    └── Generated TypeDoc docs
```

## 🎯 Component Props Cheatsheet

### Button

- `variant`: `'primary' | 'secondary' | 'outline' | 'ghost'`
- `size`: `'sm' | 'md' | 'lg'`
- `href`: `string` (optional, makes it a link)

### Card

- `class`: `string` (optional)

### Container

- `size`: `'sm' | 'md' | 'lg' | 'full'`
- `class`: `string` (optional)

### IconBox

- `icon`: `Snippet` (required)
- `color`: `'cyan' | 'magenta'`
- `class`: `string` (optional)

## 🐛 Quick Fixes

### Clear Cache

```bash
rm -rf .svelte-kit node_modules
npm install
```

### Rebuild Docs

```bash
npm run docs:typedoc
mkdocs build --clean
```

### Fix Types

```bash
npx svelte-kit sync
npm run check
```

## 📖 Learn More

- [Full Documentation](http://127.0.0.1:8000/Irregular/)
- [Home](../index.md) - Project overview
- [Setup Guide](../getting-started/installation.md) - Detailed setup
- [Documentation Guide](../contributing/documentation-guide.md) - Docs guide

---

⚡ Quick tip: Run `npm run docs:serve` to view full documentation locally!
