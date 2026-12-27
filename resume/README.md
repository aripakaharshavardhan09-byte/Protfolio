# Resume Directory

Place your active source resume (`PDF`, `DOCX`, or `TXT`) in this folder and configure it in `resume/config.json`.

## Workflow

1. Drop your updated resume file into `resume/` (for example, `Jane_Doe_Resume.pdf`, `.docx`, or `.txt`).
2. Update `activeResume` in `resume/config.json` (and set `publishResume: false` if you want to keep the source resume private instead of publishing it under `public/resume/`).
3. Add any manual corrections, project cover paths, or custom branding (`brand.initials`, `brand.name`) in `resume/overrides.json`.
4. Run:
   ```bash
   npm run resume:update
   ```
   (Add `-- --dry-run` to preview warnings & extracted fields without writing `src/data/portfolio.json`.)
5. Preview locally with `npm run dev` and build with `npm run build`.

> **Note:** Source resumes inside `resume/` are ignored by Next.js public serving. Only the file copied to `public/resume/` (when `publishResume: true`) is downloadable in production.
