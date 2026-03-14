# AGENTS.md

This is an Astro + Preact site. Follow the conventions below so the codebase stays consistent and the AI agent can help effectively.

## Principles

### Use Best Practices

- Use type checking and linters where appropriate.
- Keep formatting consistent (e.g. editor format on save).
- Add tests when complexity or criticality warrants it.

### Feature Colocation

Group by feature, not by technical type:

```
src/
  core/            # Shared types, config, env, utilities
  features/
    feature-a/     # Everything for feature A together
    feature-b/
```

Keep things close — if it's only used in one feature, it lives there.

### DRY - Don't Repeat Yourself

Keep definitions in one place. Notice duplication? Consolidate it. Used across features? Move to `core/`.

### KISS - Keep It Simple

**Naming**: Files, functions, and modules should clearly indicate their purpose.

**Documentation**: Explain why and intent, not what. Code should be self-explanatory.

## Stack

- **Runtime / package manager**: Bun.
- **Frontend**: Astro (output: server, Node adapter) for pages and layout; Preact with `client:load` for interactive components. Keep `.astro` files minimal; put interactive logic in Preact components.
- **Styling**: Tailwind CSS v4 via `@tailwindcss/vite`.
- **Quality**: TypeScript strict; `bun run check` runs Prettier and `astro check`. E2E tests with Playwright (`bun run test`).
- **SEO**: Sitemap and `/robots.txt` (SSR, from [src/pages/robots.txt.ts](src/pages/robots.txt.ts)). Base URL comes from `SITE_URL` env var via [src/core/config.ts](src/core/config.ts).

## i18n and route translations

- **Translated routes** are defined in [src/core/i18n/routes.ts](src/core/i18n/routes.ts). Canonical route keys (English, dashes) map to locale-specific URL segments (e.g. DE `ueber-uns` for “about us”).
- **Check that all sitemap routes have i18n entries:** run `bun run check:i18n` after build (reads from `dist/`), or `bun run check:i18n:preview` against a running preview at `http://localhost:4445`. The script lives in [src/core/i18n/check-sitemap-translations.ts](src/core/i18n/check-sitemap-translations.ts); it fails if any sitemap URL uses a first path segment not listed in the route map for that locale.
