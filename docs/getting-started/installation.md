# Installation & Setup Guide

Complete setup instructions for the Irregular Instruments project.

## 🚀 Quick Start

```bash
# 1. Clone and install
git clone https://github.com/pforsten/Irregular.git
cd Irregular
npm install

# 2. Start development
npm run dev
```

Visit `http://localhost:5173`

## 📚 Documentation Setup

### Install Documentation Tools

**macOS (recommended):**

```bash
brew install mkdocs-material
```

**Linux/Windows:**

```bash
pip install -r requirements.txt
```

### Build and Serve Documentation

```bash
# Generate API docs from JSDoc
npm run docs:typedoc

# Serve documentation locally
npm run docs:serve
```

Visit `http://127.0.0.1:8000/Irregular/`

## 🛠️ Development Environment

### Required Software

- **Node.js** 18+ (with npm)
- **Python** 3.8+ (for documentation)
- **Git**

### Recommended Tools

- **VS Code** with extensions:
  - Svelte for VS Code
  - TypeScript
  - Tailwind CSS IntelliSense
  - Prettier
  - ESLint

### Browser DevTools

- **Chrome/Edge DevTools**
- **Svelte DevTools** extension

## 🧪 Testing Setup

### Unit Tests (Vitest)

```bash
# Run unit tests
npm run test:unit

# Watch mode
npm run test:unit -- --watch
```

### E2E Tests (Playwright)

```bash
# Install Playwright browsers (first time)
npx playwright install

# Run E2E tests
npm run test:e2e

# Run in headed mode
npm run test:e2e -- --headed

# Run specific test
npm run test:e2e -- tests/example.spec.ts
```

### Run All Tests

```bash
npm run test
```

## 📝 Code Quality

### Linting

```bash
# Check for issues
npm run lint

# Fix auto-fixable issues
npm run lint -- --fix
```

### Formatting

```bash
# Format all files
npm run format

# Check formatting
npm run format -- --check
```

### Type Checking

```bash
# Run type checker
npm run check

# Watch mode
npm run check:watch
```

## 🏗️ Building

### Development Build

```bash
npm run dev
```

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Build Documentation

```bash
# Build static docs site
npm run docs:build
```

Output in `site/` directory.

## 📦 Project Structure

```
Irregular/
├── .github/
│   └── workflows/
│       └── docs.yml              # GitHub Actions for docs
├── docs/                         # Documentation source
│   ├── getting-started/
│   ├── design-system/
│   ├── components/
│   ├── api/
│   └── stylesheets/
├── e2e/                          # End-to-end tests
├── src/
│   ├── lib/
│   │   ├── components/
│   │   │   ├── ui/              # UI components
│   │   │   └── layout/          # Layout components
│   │   └── index.ts             # Public API
│   ├── routes/                  # SvelteKit routes
│   ├── app.css                  # Global styles
│   ├── app.d.ts                 # Type definitions
│   └── app.html                 # HTML template
├── static/                       # Static assets
├── .gitignore
├── eslint.config.js
├── mkdocs.yml                   # MkDocs config
├── package.json
├── playwright.config.ts
├── README.md
├── requirements.txt             # Python dependencies
├── svelte.config.js
├── tailwind.config.js
├── tsconfig.json
├── typedoc.json                 # TypeDoc config
└── vite.config.ts
```

## 🎨 Design System

### Color Variables

```css
/* Dark base colors */
--color-noir: #0a0a0f
--color-void: #13131a
--color-slate: #1a1a24
--color-steel: #2a2a38

/* Text colors */
--color-fog: #c0c0d0
--color-mist: #8b8b9f

/* Neon accents */
--color-cyan: #00ffff
--color-magenta: #ff00ff;
```

### Typography Classes

- `.heading-1` through `.heading-5` - Display headings
- `.text-body` - Body text
- `.text-small` - Small text

### Utility Classes

- `.glow-cyan` - Cyan text glow
- `.glow-magenta` - Magenta text glow
- `.border-glow-cyan` - Cyan border glow

## 🔧 Configuration Files

### TypeScript (`tsconfig.json`)

Configured for SvelteKit with path aliases:

- `$lib` → `src/lib`
- `$app` → `.svelte-kit/...`

### Tailwind (`tailwind.config.js`)

Custom configuration with CSS variables for theming.

### ESLint (`eslint.config.js`)

Linting rules for TypeScript and Svelte.

### Prettier (`.prettierrc`)

Code formatting with Svelte and Tailwind plugins.

### Vite (`vite.config.ts`)

Build configuration with SvelteKit integration.

## 🌐 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### GitHub Pages (Documentation)

Documentation automatically deploys to GitHub Pages on push to main.

**Enable GitHub Pages:**

1. Go to repository Settings → Pages
2. Set Source to "GitHub Actions"
3. Push to main branch

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Change dev server port
npm run dev -- --port 3000

# Change docs server port
mkdocs serve -a localhost:8001
```

### Module Not Found

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### SvelteKit Sync Issues

```bash
# Re-sync SvelteKit
npx svelte-kit sync
```

### TypeScript Errors

```bash
# Clear .svelte-kit and rebuild
rm -rf .svelte-kit
npm run check
```

### Playwright Issues

```bash
# Reinstall browsers
npx playwright install --force
```

### MkDocs Build Errors

```bash
# Rebuild from scratch
rm -rf site
npm run docs:typedoc
mkdocs build --clean
```

## 📞 Getting Help

- **Documentation**: Check `docs/` and [Documentation Guide](../contributing/documentation-guide.md)
- **Issues**: [GitHub Issues](https://github.com/pforsten/Irregular/issues)
- **SvelteKit**: [SvelteKit Docs](https://kit.svelte.dev/)
- **MkDocs**: [MkDocs Material](https://squidfunk.github.io/mkdocs-material/)

## 🎯 Next Steps

1. ✅ Development environment set up
2. ✅ Documentation tools installed
3. ✅ Run `npm run dev` to start coding
4. ✅ Run `npm run docs:serve` to view docs
5. 📖 Read the [Quick Start Guide](quick-start.md)
6. 🎨 Explore the [Design System Overview](../design-system/overview.md)
7. 🧩 Check out [Components](../components/ui/button.md)

---

Happy coding! 🚀