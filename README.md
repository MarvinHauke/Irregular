# Irregular Instruments

A modern SvelteKit component library with a synth repair theme. Features a dark, neon-accented design system optimized for technical interfaces.

## 🎨 Features

- **Modern Tech Stack** - SvelteKit 2 + Svelte 5 + TypeScript + Tailwind CSS 4
- **Component Library** - Reusable UI and layout components
- **Dark Theme** - Neon cyan and magenta accents on dark backgrounds
- **Fully Responsive** - Mobile-first design with adaptive layouts
- **Type-Safe** - Complete TypeScript coverage with JSDoc comments
- **Well Documented** - Comprehensive documentation with MkDocs + TypeDoc

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/pforsten/Irregular.git
cd Irregular

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🚀 Quick Start

```svelte
<script>
  import { Button, Card, Container } from '$lib';
</script>

<Container size="lg">
  <Card>
    <h2 class="heading-3 mb-4">Welcome</h2>
    <p class="text-body mb-6">Start building with Irregular Instruments</p>
    <Button variant="primary" href="/docs">View Documentation</Button>
  </Card>
</Container>
```

## 📚 Documentation

**📖 [View Full Documentation](https://pforsten.github.io/Irregular)** *(Will be live after first deployment)*

Comprehensive documentation including:

- **Getting Started** - Installation and quick start guides
- **Branding** - Brand identity, voice, and visual guidelines
- **Design System** - Colors, typography, and design principles
- **Components** - Detailed component documentation with examples
- **API Reference** - Auto-generated from JSDoc comments

### Local Documentation

Build and serve documentation locally:

```bash
# Install MkDocs (first time only)
# macOS (recommended):
brew install mkdocs-material

# Other platforms:
pip install -r requirements.txt

# Generate API docs and serve
npm run docs:typedoc
npm run docs:serve
```

Documentation will be available at `http://127.0.0.1:8000/Irregular/`

## 🧩 Components

### UI Components

- **Button** - Versatile button/link with multiple variants
- **Card** - Container with dark background and hover effects
- **Container** - Responsive layout wrapper with max-widths
- **IconBox** - Decorative icon container with neon colors

### Layout Components

- **Navigation** - Fixed navbar with mobile menu
- **Footer** - Site footer with legal links

## 🎨 Design System

The design system features:

- **Dark-first** - Optimized for extended viewing
- **Neon Accents** - Cyan (#00ffff) and Magenta (#ff00ff)
- **Technical Typography** - Monospace headings, system body fonts
- **Consistent Spacing** - Predefined spacing scale
- **Glow Effects** - Optional neon glow utilities

## 🛠️ Development

```bash
# Development server
npm run dev

# Type checking
npm run check

# Linting
npm run lint

# Formatting
npm run format

# Run tests
npm run test

# Build for production
npm run build
```

## 📖 Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run check` | Type-check with svelte-check |
| `npm run lint` | Lint with ESLint + Prettier |
| `npm run format` | Format code with Prettier |
| `npm run test` | Run all tests |
| `npm run test:unit` | Run unit tests (Vitest) |
| `npm run test:e2e` | Run E2E tests (Playwright) |
| `npm run docs:typedoc` | Generate API documentation |
| `npm run docs:serve` | Serve documentation locally |
| `npm run docs:build` | Build documentation site |
| `npm run docs:deploy` | Deploy docs to GitHub Pages |

## 🧪 Testing

```bash
# Run all tests
npm run test

# Unit tests with Vitest
npm run test:unit

# E2E tests with Playwright
npm run test:e2e
```

## 📐 Project Structure

```
Irregular/
├── src/
│   ├── lib/
│   │   ├── components/
│   │   │   ├── ui/          # UI components
│   │   │   └── layout/      # Layout components
│   │   └── index.ts         # Public API
│   ├── routes/              # SvelteKit routes
│   ├── app.css              # Global styles
│   └── app.html             # HTML template
├── docs/                    # Documentation source
│   ├── getting-started/
│   ├── design-system/
│   ├── components/
│   └── api/
├── static/                  # Static assets
├── e2e/                     # E2E tests
├── mkdocs.yml              # MkDocs configuration
├── typedoc.json            # TypeDoc configuration
└── package.json
```

## 🎯 Tech Stack

- **Framework** - [SvelteKit 2](https://kit.svelte.dev/)
- **UI Library** - [Svelte 5](https://svelte.dev/)
- **Language** - [TypeScript](https://www.typescriptlang.org/)
- **Styling** - [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons** - [Lucide Svelte](https://lucide.dev/)
- **Testing** - [Vitest](https://vitest.dev/) + [Playwright](https://playwright.dev/)
- **Documentation** - [MkDocs Material](https://squidfunk.github.io/mkdocs-material/) + [TypeDoc](https://typedoc.org/)
- **Deployment** - [Vercel](https://vercel.com/)

## 📄 License

Private and proprietary.

## 🤝 Contributing

This is a private project. For questions or support, please contact the maintainer.

## 📧 Contact

- GitHub: [@pforsten](https://github.com/pforsten)
- Repository: [Irregular](https://github.com/pforsten/Irregular)

---

Built with ❤️ using SvelteKit
