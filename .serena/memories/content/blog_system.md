# Blog / Content System

## Storage
Posts live at `src/content/posts/[slug]/[locale].svx` (MDsveX format).
Each slug directory has `en.svx` and optionally `de.svx`.

## Frontmatter fields (PostMeta in src/lib/data/projects.ts)
```yaml
title: string
date: YYYY-MM-DD
excerpt: string
tags: [tag1, tag2]       # optional
thumbnail: /path/img.jpg # optional — relative to /static
series: re-808           # optional — groups posts into a series
part: 1                  # optional — sort order within series
```

## Data layer (src/lib/data/projects.ts)
- `postsFor(locale)` — all posts for a locale, sorted newest-first
- `getPost(slug, locale)` — single post
- `availableLocales(slug)` — which locales exist for a slug
- `seriesFor(series, locale)` — all posts in a series, sorted by `part`

## Routes
- Listing: `src/routes/projects/+page.svelte`
- Detail: `src/routes/projects/[slug]/+page.svelte`

## Series navigation
Post detail page shows ← prev / next → strip when `series` + `part` are set in frontmatter.
Logic lives in `src/routes/projects/[slug]/+page.ts` (load function resolves prevPost/nextPost).

## Styling
Post body uses the `.prose-post` CSS class defined in `src/app.css`.
