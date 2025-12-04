# Installation

Get started with Irregular Instruments in your SvelteKit project.

## Prerequisites

Make sure you have the following installed:

- **Node.js** 18.x or later
- **npm** 9.x or later (or pnpm/yarn)

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/pforsten/Irregular.git
cd Irregular
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required dependencies including:

- SvelteKit 2
- Svelte 5
- Tailwind CSS 4
- TypeScript
- Lucide Svelte (icons)
- Development tools (Vitest, Playwright, ESLint, Prettier)

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Project Structure

```
Irregular/
├── src/
│   ├── lib/
│   │   ├── components/
│   │   │   ├── ui/          # UI components
│   │   │   └── layout/      # Layout components
│   │   └── index.ts         # Public API exports
│   ├── routes/              # SvelteKit routes
│   ├── app.css              # Global styles
│   └── app.html             # HTML template
├── static/                  # Static assets
├── docs/                    # Documentation
└── package.json
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run all tests
- `npm run test:unit` - Run unit tests with Vitest
- `npm run test:e2e` - Run end-to-end tests with Playwright
- `npm run lint` - Lint code with ESLint and Prettier
- `npm run format` - Format code with Prettier
- `npm run check` - Type-check with svelte-check

## Next Steps

- [Quick Start Guide](quick-start.md)
- [Design System Overview](../design-system/overview.md)
- [Component Documentation](../components/ui/button.md)
