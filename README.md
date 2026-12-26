# HARSHA — Beyond the Code

Interactive 3D developer portfolio for **ARIPAKA HARSHA VARDHAN** (AI & ML Undergraduate | Aspiring Full-Stack Developer).

Built with Next.js App Router, React 19, TypeScript (strict), Tailwind CSS, Three.js / React Three Fiber, Motion, Zod, and Sharp. Works completely without external API keys.

## Quick Start

```bash
cd portfolio-app
npm install
npm run dev -- --hostname 127.0.0.1
```

Open `http://127.0.0.1:3000/`.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev -- --hostname 127.0.0.1` | Start local development server (required for `/owner/photo`) |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript strict type checking |
| `npm run test` | Run unit tests (`node --test`) |
| `npm run test:e2e` | Run Playwright desktop & mobile E2E tests |
| `npm run profile:photo -- "/path/to/photo.jpg" [--position "50% 20%"]` | Validate, resize, EXIF-strip, and update `public/images/profile.webp` |
| `npm run profile:photo -- --reset` | Reset profile photo to the `AHV` initials placeholder |
| `npm run assets:check` | Verify resume PDF, portrait, and project assets |
| `npm run links:check` | Non-destructive HTTPS check of configured public links |

## Project Structure

```text
portfolio-app/
  src/
    app/
      layout.tsx, page.tsx, globals.css, not-found.tsx, opengraph-image.tsx
      sitemap.ts, robots.ts
      projects/[slug]/page.tsx
      recruiter/page.tsx
      owner/photo/page.tsx        # Dev-only (404 in production)
      api/owner/photo/route.ts    # Dev + loopback guarded (404 in production)
      api/assistant/route.ts      # Safe grounded default
    components/
      layout/                     # Header, Footer, ModeSwitch, PortraitAvatar, PreferencesProvider, SkipLink
      sections/                   # Hero, About, Skills, Experience, Projects, Education, Contact
      scenes/                     # NeuralCore, SkillsOrbit, ProjectScene, SceneFallback, CanvasErrorBoundary
      projects/                   # CaseStudyView, ArchitectureDiagram, RAG/SpinClean/NeonRush/Academic demos
      interactive/                # PortfolioAssistant, TerminalModal, PhotoEditor
    data/
      portfolio.json              # Single editable source of truth
    lib/
      schema.ts, portfolio.ts, assistant.ts, terminal.ts, links.ts, preferences.ts, photo-validation.ts
  public/
    images/profile.webp           # Optimized, EXIF-stripped portrait
    resume/Aripaka_Harsha_Vardhan_Resume.pdf
    projects/                     # Optional local covers & screenshots
  scripts/
    profile-photo.mjs, check-assets.mjs, check-links.mjs
  tests/
    unit/portfolio.test.mjs
    e2e/portfolio.spec.ts
```

## Updating Content & Assets

- **Resume data, skills, experience, projects, links, privacy flags (`showPhone`, `showLocation`):** Edit `src/data/portfolio.json`.
- **Profile photo (local dev UI):** Run `npm run dev -- --hostname 127.0.0.1` and visit `http://127.0.0.1:3000/owner/photo`. Supports drag/drop, preview, X/Y focal crop, save, cancel, and reset to `AHV` placeholder.
- **Profile photo (CLI):**
  ```bash
  npm run profile:photo -- "/absolute/path/to/photo.jpg" --position "50% 20%"
  ```
- **Resume PDF:** Replace `public/resume/Aripaka_Harsha_Vardhan_Resume.pdf`.
- **Project screenshots/covers:** Add images under `public/projects/<slug>/cover.webp` and update `coverImage` / `screenshots` in `src/data/portfolio.json`.

> **Privacy note:** Your phone number, email, location, portrait, and resume PDF become public once deployed. Toggle `showPhone` / `showLocation` in `src/data/portfolio.json` and supply a redacted PDF if you prefer not to publish them.

## Deployment (Free Personal Vercel Hobby)

1. Create a **new** GitHub repository (do not overwrite existing project repos).
2. Review `git status`, commit reviewed files inside `portfolio-app`, and push to `main`.
3. Import the new repo on Vercel (Next.js preset, no required env vars).
4. Once deployed, optionally set `NEXT_PUBLIC_SITE_URL` to your real Vercel subdomain for canonical URLs and sitemap.
5. To update your photo publicly: update locally via `/owner/photo` or `npm run profile:photo`, commit `public/images/profile.webp` and `src/data/portfolio.json`, and push to redeploy.
