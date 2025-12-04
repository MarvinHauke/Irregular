# Documentation Guide

This directory contains the source files for the Irregular Instruments documentation site. This guide explains how to build, maintain, and contribute to the documentation.

## 📖 Overview

The project uses a two-tier documentation approach:

1. **JSDoc Comments** - Inline code documentation in source files
2. **MkDocs Site** - Comprehensive user-facing documentation with TypeDoc-generated API reference

## 🏗️ Documentation Architecture

```
Documentation System
│
├── Source Code JSDoc
│   ├── src/lib/index.ts (module-level docs)
│   ├── src/lib/components/ui/*.svelte (component docs)
│   └── src/lib/components/layout/*.svelte (layout docs)
│
├── MkDocs Site (docs/)
│   ├── Getting Started (installation, quick start)
│   ├── Branding (brand guidelines)
│   ├── Design System (colors, typography, patterns)
│   ├── Component Docs (detailed usage examples)
│   └── API Reference (TypeDoc-generated)
│
└── Build Pipeline
    ├── TypeDoc → Markdown API docs
    ├── MkDocs → Static HTML site
    └── GitHub Actions → Auto-deploy to Pages
```

## 📂 Directory Structure

```
docs/
├── index.md                    # Homepage
├── branding.md                 # Brand identity and guidelines
├── getting-started/            # Installation and quick start
│   ├── installation.md
│   └── quick-start.md
├── design-system/              # Design system documentation
│   ├── overview.md
│   ├── colors.md
│   └── typography.md
├── components/                 # Component documentation
│   ├── ui/                    # UI components
│   │   ├── button.md
│   │   ├── card.md
│   │   ├── container.md
│   │   └── iconbox.md
│   └── layout/                # Layout components
│       ├── navigation.md
│       └── footer.md
├── api/                       # API reference
│   ├── index.md
│   └── generated/             # TypeDoc generated API docs (gitignored)
├── stylesheets/               # Custom CSS
│   └── extra.css
└── README.md                  # This file
```

## 🔧 Building Documentation

### Prerequisites

**Node.js dependencies:**
```bash
npm install
```

**MkDocs installation:**

macOS (recommended):
```bash
brew install mkdocs-material
```

Other platforms or pip:
```bash
pip install -r requirements.txt
```

Or using a virtual environment (recommended for non-macOS):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Build Commands

**Generate TypeDoc API documentation:**
```bash
npm run docs:typedoc
```

**Serve documentation locally:**
```bash
npm run docs:serve
```

The site will be available at `http://127.0.0.1:8000/Irregular/`

**Build static site:**
```bash
npm run docs:build
```

Output will be in the `site/` directory.

**Deploy to GitHub Pages:**
```bash
npm run docs:deploy
```

### Development Workflow

1. **Edit JSDoc comments** in source files
2. **Generate API docs**: `npm run docs:typedoc`
3. **Edit markdown files** in `docs/` directory
4. **Preview locally**: `npm run docs:serve`
5. **Build for production**: `npm run docs:build`

### Available Commands

| Command | Purpose |
|---------|---------|
| `npm run docs:typedoc` | Generate API reference from JSDoc |
| `npm run docs:serve` | Start local development server (port 8000) |
| `npm run docs:build` | Build static site to `site/` directory |
| `npm run docs:deploy` | Deploy to GitHub Pages (manual) |

## ✍️ Writing Documentation

### JSDoc Comments

All TypeScript/JavaScript files should include JSDoc comments:

#### Module Documentation

```typescript
/**
 * Module description
 *
 * Detailed explanation of what this module provides.
 *
 * @module module-name
 */
```

#### Interface Documentation

```typescript
/**
 * Brief description of interface
 * @interface InterfaceName
 */
interface Props {
  /** Property description */
  propName: string;
}
```

#### Function Documentation

```typescript
/**
 * Brief function description
 *
 * @param paramName - Parameter description
 * @returns Return value description
 */
function myFunction(paramName: string): boolean {
  // ...
}
```

#### Component Documentation

```svelte
<script lang="ts">
/**
 * Component Name
 *
 * Brief description of what the component does.
 *
 * @component
 * @example
 * ```svelte
 * <Component prop="value">
 *   Content
 * </Component>
 * ```
 */
</script>
```

### Markdown Pages

Documentation pages use Markdown with extended features:

#### File Structure

```markdown
# Page Title

Brief introduction to the topic.

## Section Heading

Content goes here.

### Subsection

More specific content.
```

#### Code Blocks

Use fenced code blocks with language identifiers:

\`\`\`svelte
<script>
  import { Button } from '$lib';
</script>

<Button variant="primary">Click Me</Button>
\`\`\`

#### Admonitions

Create callouts for important information:

\`\`\`markdown
!!! note "Optional Title"
    Important information for the reader

!!! warning
    Something to be careful about

!!! tip
    Helpful suggestion
\`\`\`

#### Tables

```markdown
| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Value 1  | Value 2  | Value 3  |
```

#### Internal Links

Link to other documentation pages:

```markdown
[Button Component](../components/ui/button.md)
[Design System](../design-system/overview.md)
```

## 🚀 Deployment

### Automatic Deployment (GitHub Actions)

Documentation automatically deploys to GitHub Pages when you push to `main`:

1. Edit documentation files
2. Commit and push to main branch
3. GitHub Actions builds and deploys
4. Site available at `https://pforsten.github.io/Irregular`

The workflow is defined in `.github/workflows/docs.yml`.

### Manual Deployment

```bash
# Build and deploy manually
npm run docs:deploy
```

This runs the build and uses `mkdocs gh-deploy` to push to the `gh-pages` branch.

### Enabling GitHub Pages

1. Go to repository Settings → Pages
2. Set Source to "GitHub Actions"
3. Push to main branch to trigger deployment

## 🎨 Customization

### Theme Colors

Edit `mkdocs.yml` to change theme colors:

```yaml
theme:
  palette:
    primary: cyan    # Change primary color
    accent: pink     # Change accent color
```

### Navigation

Edit the `nav` section in `mkdocs.yml`:

```yaml
nav:
  - Home: index.md
  - New Section:
      - Page: section/page.md
```

### Custom CSS

Add custom styles in `docs/stylesheets/extra.css`:

```css
.my-custom-class {
  color: var(--md-primary-fg-color);
}
```

## 📋 Best Practices

### JSDoc Comments

✅ **Do:**
- Write clear, concise descriptions
- Document all public APIs
- Include examples for components
- Use proper JSDoc tags (@param, @returns, etc.)
- Keep examples up to date

❌ **Don't:**
- Document obvious code
- Use vague descriptions
- Forget to update docs when code changes
- Include implementation details in public docs

### MkDocs Pages

✅ **Do:**
- Start with a clear introduction
- Use headings hierarchically (h1 → h2 → h3)
- Include code examples
- Link to related documentation
- Use tables for structured data
- Add images/screenshots when helpful

❌ **Don't:**
- Make pages too long (split into sections)
- Skip navigation structure
- Forget to test code examples
- Use absolute URLs for internal links

### Component Documentation

Each component should have:

1. **Brief description** - What it does
2. **Import statement** - How to import
3. **Props table** - All available props
4. **Examples** - Common use cases
5. **Styling section** - CSS classes applied
6. **Accessibility notes** - A11y features
7. **Related links** - Other relevant components

## 🐛 Troubleshooting

### MkDocs Server Won't Start

```bash
# Check if dependencies are installed
brew install mkdocs-material  # macOS
pip install -r requirements.txt  # Other platforms

# Try a different port
mkdocs serve -a localhost:8001
```

### TypeDoc Generation Fails

```bash
# Ensure TypeScript is properly installed
npm install --save-dev typescript typedoc

# Check tsconfig.json is valid
npx tsc --noEmit
```

### GitHub Pages Not Updating

1. Check GitHub Actions workflow status
2. Verify repository Settings → Pages is set to "GitHub Actions"
3. Check `.github/workflows/docs.yml` for errors
4. Ensure push was to `main` branch

### Broken Links in Documentation

```bash
# Build with strict mode to catch broken links
mkdocs build --strict
```

### Port Already in Use

```bash
# Use a different port
mkdocs serve -a localhost:8001
```

## 🔗 Configuration Files

### MkDocs Configuration (`mkdocs.yml`)

Main configuration file containing:
- Site metadata
- Theme settings
- Navigation structure
- Plugins and extensions
- Custom CSS

### TypeDoc Configuration (`typedoc.json`)

TypeDoc settings:
- Entry points (src/lib/index.ts)
- Output directory (docs/api/generated)
- Plugin configuration
- Formatting options

## 📚 Resources

- [MkDocs Documentation](https://www.mkdocs.org/)
- [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/)
- [TypeDoc Documentation](https://typedoc.org/)
- [JSDoc Reference](https://jsdoc.app/)
- [Markdown Guide](https://www.markdownguide.org/)
- [GitHub Pages Docs](https://docs.github.com/en/pages)

## 🎯 Next Steps

1. Review the generated documentation at `http://127.0.0.1:8000/Irregular/` (run `npm run docs:serve`)
2. Update component examples as needed
3. Add more detailed usage guides
4. Include screenshots and diagrams
5. Set up GitHub Pages in repository settings
6. Push to main to trigger automatic deployment

---

Happy documenting! 📖✨
