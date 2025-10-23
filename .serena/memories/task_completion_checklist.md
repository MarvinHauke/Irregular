# Task Completion Checklist

When completing a coding task, ensure the following steps are performed:

## 1. Code Quality Checks

### Type Checking

```bash
npm run check
```

- Ensures TypeScript types are correct
- Validates Svelte component types
- Must pass with no errors

### Linting

```bash
npm run lint
```

- Checks code style with Prettier
- Validates ESLint rules
- Must pass with no errors

If linting fails, format the code:

```bash
npm run format
```

## 2. Testing

### Unit Tests

```bash
npm run test:unit -- --run
```

- Run all Vitest unit tests
- Includes both client (browser) and server tests
- All tests must pass

### E2E Tests (if applicable)

```bash
npm run test:e2e
```

- Run Playwright E2E tests
- Required if user-facing features were changed
- All tests must pass

Or run all tests at once:

```bash
npm test
```

## 3. Build Verification

```bash
npm run build
```

- Ensures production build succeeds
- Verifies no build-time errors
- Required before deployment

## 4. Git Workflow (if changes are ready to commit)

Only commit if explicitly requested by the user:

```bash
git add .
git commit -m "descriptive message"
```

## Summary Checklist

- [ ] Type check passes (`npm run check`)
- [ ] Linting passes (`npm run lint`)
- [ ] Code is formatted (`npm run format`)
- [ ] Unit tests pass (`npm run test:unit -- --run`)
- [ ] E2E tests pass if applicable (`npm run test:e2e`)
- [ ] Production build succeeds (`npm run build`)
- [ ] Changes committed if requested by user

## Notes

- Always run type checking and linting before committing
- Format code automatically with `npm run format` if linting fails
- Run the full test suite (`npm test`) to ensure everything works
- Build the project to catch any production-only issues
