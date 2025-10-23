# Testing Setup

## Test Frameworks

### Vitest (Unit Tests)

- Version: 3.2.4
- Configuration: `vite.config.ts`
- Requires assertions in all tests (`expect.requireAssertions: true`)

### Playwright (E2E Tests)

- Version: 1.55.1
- Configuration: `playwright.config.ts`
- Test directory: `e2e/`
- Runs against production build on port 4173

## Vitest Project Structure

Vitest uses a multi-project setup with two separate test environments:

### 1. Client Tests (Browser Environment)

- **Name**: `client`
- **Environment**: Browser (Playwright provider with Chromium)
- **Pattern**: `src/**/*.svelte.{test,spec}.{js,ts}`
- **Excludes**: `src/lib/server/**`
- **Setup**: `./vitest-setup-client.ts`
- **Purpose**: Test Svelte components in a real browser environment

### 2. Server Tests (Node Environment)

- **Name**: `server`
- **Environment**: Node.js
- **Pattern**: `src/**/*.{test,spec}.{js,ts}`
- **Excludes**: `src/**/*.svelte.{test,spec}.{js,ts}`
- **Purpose**: Test server-side code, utilities, and API routes

## Test File Naming

### Unit Tests

- Server/utility tests: `*.spec.ts` or `*.test.ts`
- Svelte component tests: `*.svelte.spec.ts` or `*.svelte.test.ts`

### E2E Tests

- Location: `e2e/` directory
- Playwright tests use standard `.spec.ts` or `.test.ts` naming

## Running Tests

### Interactive Mode (Watch)

```bash
npm run test:unit
```

### Single Run

```bash
npm run test:unit -- --run
```

### E2E Tests

```bash
npm run test:e2e
```

Note: Builds and previews the app before running tests.

### All Tests

```bash
npm test
```

Runs unit tests (single run) followed by E2E tests.

## Test Libraries

- `@vitest/browser` - Browser testing utilities
- `vitest-browser-svelte` - Svelte-specific browser test utilities
- `@playwright/test` - E2E testing framework

## Example Test Location

- `src/routes/page.svelte.spec.ts` - Example component test
- `src/demo.spec.ts` - Example demo test
