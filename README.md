# Aripaka Harsha Vardhan — Portfolio

Personal liquid-glass portfolio built with Next.js App Router, React 19, TypeScript, Tailwind CSS, Motion, and Three.js / React Three Fiber.

## Local Development

```bash
cd portfolio-app
npm install
npm run dev -- --hostname 127.0.0.1
```

Open `http://127.0.0.1:3000/`.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev -- --hostname 127.0.0.1` | Start local development server (includes dev-only `/owner/photo`) |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript strict type checking |
| `npm run test` | Run unit tests |
| `npm run test:e2e` | Run Playwright E2E suite |
| `npm run profile:photo -- "/path/to/photo.jpg" [--position "50% 20%"]` | Validate, resize, strip EXIF, and update `public/images/profile.webp` |
| `npm run profile:photo -- --reset` | Revert portrait to the `AHV` initials placeholder |
| `npm run assets:check` | Verify resume PDF, portrait, and all project cover images |
| `npm run links:check` | Non-destructive HTTPS check for configured links |

## Updating Content & Assets

- **Portfolio data (profile, skills, experience, 5 projects, education, links, privacy flags):** Edit `src/data/portfolio.json`.
- **Profile photo (local dev UI):** Visit `http://127.0.0.1:3000/owner/photo` while running `npm run dev`. Returns HTTP 404 in production.
- **Profile photo (CLI):** `npm run profile:photo -- "/absolute/path/to/photo.jpg" --position "50% 20%"`
- **Resume PDF:** Replace `public/resume/Aripaka_Harsha_Vardhan_Resume.pdf`.
- **Project covers & real screenshots:** See `ASSETS.md`.

> Privacy reminder: Phone, email, location, portrait, and resume PDF become public once deployed. Toggle `showPhone` / `showLocation` in `src/data/portfolio.json` and provide a redacted resume PDF if needed.
