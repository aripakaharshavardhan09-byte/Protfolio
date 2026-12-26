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
