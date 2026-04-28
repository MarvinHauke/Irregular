# Svelte Actions

Actions live in `src/lib/actions/`.

## clampText (`src/lib/actions/clampText.ts`)

Measures and clamps text to an exact line count using the **pretext** library (`@chenglou/pretext`) via Canvas 2D — no DOM reflow.

### Usage
```svelte
<p use:clampText={{ text: someString, lines: 3, font: '400 16px Inter', lineHeight: 26 }}>
  {someString}
</p>
```

### Options
| Option | Type | Description |
|---|---|---|
| `text` | `string` | Full text to measure/clamp |
| `lines` | `number` | Max lines before truncation |
| `font` | `string` | Canvas 2D font string, must match CSS exactly |
| `lineHeight` | `number` | px value — match `font-size × line-height` from app.css |

### Font strings for this project (from app.css)
- `text-sm` (14px, lh 1.65) → `'400 14px Inter'`, lineHeight: `23`
- `text-base` / `.text-body-secondary` (16px, lh 1.65) → `'400 16px Inter'`, lineHeight: `26`

### How it works
1. Awaits `document.fonts.ready` (ensures Inter is loaded before measuring)
2. Gets container width from `el.clientWidth`
3. Calls pretext `prepare()` + `layout()` to get `lineCount`
4. If `lineCount > lines`: binary-searches for exact character cutoff, appends `…`
5. Sets `aria-label` to full text when clamped (screen reader accessibility)
6. `ResizeObserver` re-clamps on container width changes (responsive)

### SSR safety
**Never** call pretext functions outside a browser context — Canvas 2D is browser-only.
The action only runs client-side (actions never execute during SSR). Server renders full text.

### Where it's applied
- `PostCard.svelte` excerpt `<p>`: `lines: compact ? 2 : 3`, font `400 14px Inter`
- `src/routes/+page.svelte` service `shortDescription`: `lines: 3`, font `400 16px Inter`
- `src/routes/services/+page.svelte` service `shortDescription` (both hardware + development grids): same as above
