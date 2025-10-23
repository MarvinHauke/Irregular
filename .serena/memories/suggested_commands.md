# Suggested Commands

## Development

### Start Development Server

```bash
npm run dev
```

Start development server with hot module replacement.

To open in browser automatically:

```bash
npm run dev -- --open
```

## Building

### Production Build

```bash
npm run build
```

Creates optimized production build.

### Preview Production Build

```bash
npm run preview
```

Preview the production build locally on port 4173.

## Code Quality

### Type Checking

```bash
npm run check
```

Runs SvelteKit sync and svelte-check with TypeScript validation.

### Type Checking (Watch Mode)

```bash
npm run check:watch
```

Continuously check types as files change.

### Linting

```bash
npm run lint
```

Runs Prettier check and ESLint on all files.

### Formatting

```bash
npm run format
```

Formats all files using Prettier (writes changes).

## Testing

### Run All Tests

```bash
npm test
```

Runs unit tests and E2E tests sequentially.

### Unit Tests

```bash
npm run test:unit
```

Runs Vitest in watch mode (interactive).

To run unit tests once:

```bash
npm run test:unit -- --run
```

### E2E Tests

```bash
npm run test:e2e
```

Runs Playwright E2E tests (builds and previews app first).

## Setup

### Prepare/Sync

```bash
npm run prepare
```

Syncs SvelteKit types and configuration.

## System Commands (macOS/Darwin)

Standard Unix commands are available on macOS:

- `ls` - List files
- `cd` - Change directory
- `grep` - Search text
- `find` - Find files
- `git` - Version control

Note: macOS uses BSD versions of some commands, which may have slight differences from GNU versions.
