# Developing Epik Film

Manual / out-of-sandbox workflow for contributors working directly in git.

## Branch workflow

- Work on the `preview` branch always, unless explicitly asked to update `main` or ship.
- Before push: fetch `main`, rebase `preview` onto it if needed. Keep linear history; no merge commits.
- Never push `main` for normal edits. Production moves when preview ships via Lean.

## Checks

Before pushing:

```bash
bun install && bun run check && bun run smoke
```

Run these only if the scripts exist in `package.json`.
