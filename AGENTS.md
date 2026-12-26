# AGENTS.md

Project conventions for `portfolio-app/`:

- Single source of truth: `src/data/portfolio.json`, validated by `src/lib/schema.ts`.
- Never invent credentials, dates, CGPA, stats, percentages, or deployment URLs.
- All external URLs must be HTTPS and explicitly listed or verified.
- Keep `/owner/photo` and `/api/owner/photo` strictly `development` + loopback-only (return 404 in production).
- Keep the portfolio functional with zero external API keys.
- Prefer semantic HTML and CSS/HTML fallbacks so critical content is never canvas-only.

# AGENTS.md

Project conventions for `portfolio-app/`:

- Single source of truth: `src/data/portfolio.json`, validated by `src/lib/schema.ts`.
- Never invent credentials, dates, CGPA, stats, percentages, or deployment URLs.
- All external URLs must be HTTPS and explicitly listed or verified.
- Keep `/owner/photo` and `/api/owner/photo` strictly `development` + loopback-only (return 404 in production).
- Keep the portfolio functional with zero external API keys.
- Prefer semantic HTML and CSS/HTML fallbacks so critical content is never canvas-only.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
