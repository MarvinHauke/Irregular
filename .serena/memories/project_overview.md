# Project Overview: Irregular

## Purpose

This is a fresh SvelteKit project powered by the `sv` CLI tool. The project appears to be in its initial setup phase with default boilerplate content.

## Tech Stack

### Core Framework

- **Svelte 5** (v5.39.5) - Latest version with modern runes API
- **SvelteKit** (v2.43.2) - Full-stack Svelte framework
- **TypeScript** (v5.9.2) - Strict mode enabled
- **Vite** (v7.1.7) - Build tool and dev server

### Styling

- **Tailwind CSS v4** (v4.1.13) - Utility-first CSS framework
- **@tailwindcss/forms** - Form styling plugin
- **@tailwindcss/typography** - Typography plugin
- **mdsvex** (v0.12.6) - Markdown preprocessor for Svelte (supports `.svx` files)

### Testing

- **Vitest** (v3.2.4) - Unit testing framework
  - Browser-based tests using Playwright provider for Svelte components
  - Server-side tests in Node environment
  - Separate test configurations for client and server code
- **Playwright** (v1.55.1) - E2E testing framework
- **vitest-browser-svelte** - Svelte-specific Vitest browser utilities

### Code Quality

- **ESLint** - Linting with TypeScript and Svelte support
- **Prettier** - Code formatting with Svelte and Tailwind plugins
- **svelte-check** - TypeScript checking for Svelte files

### Deployment

- **@sveltejs/adapter-vercel** - Configured for Vercel deployment

## Project Type

- Module-based project (`"type": "module"`)
- Private package (not intended for npm publishing)
- Version: 0.0.1 (early development stage)
