# Aripaka Harsha Vardhan — Portfolio (AHV)

Resume-driven, interactive 3D developer portfolio built with Next.js App Router, React 19, TypeScript, Tailwind CSS, Motion, and Three.js / React Three Fiber. Zero databases, zero auth, zero paid APIs.

## Local Development

```bash
cd portfolio-app
npm install
npm run dev -- --hostname 127.0.0.1
```

Open `http://127.0.0.1:3000/`.

## Project Structure

```text
portfolio-app/
├── resume/                       # Active source resume (PDF / DOCX / TXT) + config & overrides
│   ├── config.json               # Active filename, publishResume flag, brand initials/name
│   ├── overrides.json            # Manual corrections preserved across resume updates
│   └── README.md
├── scripts/
│   ├── resume-update.mjs         # Open-source PDF/DOCX/TXT parser -> src/data/portfolio.json
│   ├── profile-photo.mjs         # Local portrait resizing & EXIF stripping
│   ├── check-assets.mjs          # Asset verification
│   └── check-links.mjs           # HTTPS link verification
├── src/data/portfolio.json       # Centralized structured portfolio data source
├── src/components/ui/AhvLogoMark.tsx  # Single source of truth for corrected AHV SVG monogram
└── public/                       # Public images, project covers, and published resume PDF
```

## Resume-Driven Update Workflow

Replace the active resume directly in the project—no admin dashboard, login, or database required:

1. Drop your updated resume (`.pdf`, `.docx`, or `.txt`) into `resume/`.
2. Update `activeResume` (and optionally `brand.initials`, `brand.name`, and `publishResume`) in `resume/config.json`.
3. Put any manual corrections or custom hero copy in `resume/overrides.json` — these are preserved across every update.
4. Preview warnings without writing files:
   ```bash
   npm run resume:update -- --dry-run
   ```
5. Extract, validate, back up previous data (`src/data/portfolio.backup.json`), and update the portfolio:
   ```bash
   npm run resume:update
   ```
   If extraction or validation fails, the last valid `src/data/portfolio.json` is kept intact.
   Setting `"publishResume": false` in `resume/config.json` keeps the source resume private inside `resume/`.
6. Preview locally with `npm run dev` and build for production with `npm run build`.

## Terminal Commands

| Command | Purpose |
|---|---|
| `npm run resume:update` | Extract resume content, validate, merge overrides, update `src/data/portfolio.json` |
| `npm run dev -- --hostname 127.0.0.1` | Start local development server |
| `npm run build` | Generate production build (Vercel-ready) |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript strict type checking |
| `npm run test` | Run unit tests |
| `npm run test:e2e` | Run Playwright E2E + responsive viewport suite |
| `npm run profile:photo -- "/path/to/photo.jpg" [--position "50% 20%"]` | Update `public/images/profile.webp` |
| `npm run assets:check` | Verify resume PDF, portrait, and project cover images |
| `npm run links:check` | Non-destructive HTTPS check for configured links |

## Deploying on Vercel

Push changes to GitHub (`main`). Vercel builds directly from `portfolio-app/` with zero required environment variables (`npm run build`). Empty portfolio sections (e.g., certifications, achievements, experience) hide automatically.
