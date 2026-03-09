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
