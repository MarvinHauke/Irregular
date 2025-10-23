# Development Workflow

## Dev Server

The user already runs the dev server manually. **DO NOT** start the dev server with `npm run dev` unless explicitly asked.

The dev server is typically running at `http://localhost:5174/` (or similar port if 5173 is taken).

## Workflow Notes

- User prefers to manage the dev server themselves
- Hot module replacement (HMR) automatically reloads changes
- Only mention checking the browser after making changes, don't run server commands

## When Making Changes

After editing files, simply remind the user that changes will be visible in the browser thanks to HMR, rather than running any server commands.
