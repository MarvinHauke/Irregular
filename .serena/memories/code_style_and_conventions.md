# Code Style and Conventions

## Formatting (Prettier)

### General Settings

- **Tabs**: Uses tabs for indentation (`useTabs: true`)
- **Quotes**: Single quotes (`singleQuote: true`)
- **Trailing Commas**: None (`trailingComma: "none"`)
- **Line Width**: 100 characters (`printWidth: 100`)

### Plugins

- `prettier-plugin-svelte` - Svelte formatting
- `prettier-plugin-tailwindcss` - Tailwind class sorting
- Tailwind stylesheet reference: `./src/app.css`

## Linting (ESLint)

### Configuration

- Based on recommended configs from:
  - `@eslint/js` (JavaScript)
  - `typescript-eslint` (TypeScript)
  - `eslint-plugin-svelte` (Svelte)
  - `eslint-config-prettier` (Prettier compatibility)

### Rules

- `no-undef: off` - Disabled for TypeScript (as recommended by typescript-eslint)

### File-Specific Settings

- Svelte files use TypeScript parser with `projectService` enabled
- Extra file extensions: `.svelte`
- Respects `.gitignore` patterns

## TypeScript Configuration

### Compiler Options

- **Strict Mode**: Enabled (`strict: true`)
- **Source Maps**: Enabled for debugging
- **Module Resolution**: Bundler mode
- **Additional Checks**:
  - `allowJs: true` - Allow JavaScript files
  - `checkJs: true` - Type-check JavaScript
  - `forceConsistentCasingInFileNames: true`
  - `esModuleInterop: true`

## Svelte Configuration

### Preprocessors

1. `vitePreprocess()` - Vite-based preprocessing
2. `mdsvex()` - Markdown support

### File Extensions

- `.svelte` - Standard Svelte components
- `.svx` - Markdown with Svelte

## Naming Conventions

- **Routes**: Use `+` prefix for special files (`+page.svelte`, `+layout.svelte`, `+server.ts`)
- **Tests**: Use `.spec.ts` or `.test.ts` suffix
- **Component Tests**: Use `.svelte.spec.ts` or `.svelte.test.ts`

## Import Aliases

- `$lib` - Alias for `src/lib` (SvelteKit built-in)
- Additional aliases can be configured in `svelte.config.js`
