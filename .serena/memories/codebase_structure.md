# Codebase Structure

## Directory Layout

```
/
├── src/                      # Source code
│   ├── lib/                  # Shared library code
│   │   ├── assets/           # Static assets (favicon, etc.)
│   │   └── index.ts          # Library exports
│   ├── routes/               # SvelteKit routes
│   │   ├── +page.svelte      # Homepage component
│   │   ├── +layout.svelte    # Root layout
│   │   └── page.svelte.spec.ts # Component tests
│   ├── app.html              # HTML template
│   ├── app.css               # Global styles (Tailwind imports)
│   ├── app.d.ts              # TypeScript declarations
│   └── demo.spec.ts          # Demo test file
├── e2e/                      # E2E tests (Playwright)
├── static/                   # Static assets served from root
├── .svelte-kit/              # Generated SvelteKit files
└── node_modules/             # Dependencies
```

## Key Files

- **svelte.config.js**: SvelteKit configuration with mdsvex and Vercel adapter
- **vite.config.ts**: Vite configuration with Tailwind plugin and Vitest setup
- **tsconfig.json**: TypeScript configuration (strict mode)
- **eslint.config.js**: ESLint configuration
- **playwright.config.ts**: E2E test configuration
- **.prettierrc**: Prettier formatting rules

## File Extensions

- `.svelte` - Svelte components
- `.svx` - Markdown files with Svelte support (mdsvex)
- `.ts` - TypeScript files
- `.spec.ts` / `.test.ts` - Test files
- `.svelte.spec.ts` / `.svelte.test.ts` - Svelte component tests

## Routing

SvelteKit uses file-based routing:

- `+page.svelte` - Route pages
- `+layout.svelte` - Layout wrappers
- `+server.ts` - API endpoints
- `+page.ts` / `+page.server.ts` - Load functions
