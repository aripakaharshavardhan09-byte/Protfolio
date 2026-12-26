# ASSETS.md

Documentation of local visual assets in `public/`.

## Owner Portrait
- `public/images/profile.webp` — User-uploaded portrait photo of Aripaka Harsha Vardhan (`900×1200`, `objectPosition: "50% 20%"`, EXIF metadata stripped via `sharp`).
- Replace anytime in local development via `http://127.0.0.1:3000/owner/photo` or CLI:
  ```bash
  npm run profile:photo -- "/absolute/path/to/photo.jpg" --position "50% 20%"
  ```

## Resume
- `public/resume/Aripaka_Harsha_Vardhan_Resume.pdf` — Owner-supplied resume PDF.

## Project Cover Images (`public/images/projects/`)
All five cover images are local `1280×720` (`16:9`) optimized WebP concept photographs generated specifically for this portfolio using built-in image generation (watermark-free, unbranded, no people, no private records). They are editorial cover concepts rather than live product screenshots:

- `warehouse-pro.webp` — Symmetrical modern industrial warehouse aisle concept cover for Warehouse Pro (SmartFulfill X).
- `chatbot-plus.webp` — Minimalist dark-slate document & laptop workspace concept cover for CHATBOT+.
- `spinclean.webp` — Contemporary stainless-steel laundry facility & folded linens concept cover for SpinClean.
- `neon-rush-arena.webp` — Unbranded dark-silver electric sports car cornering on an asphalt race track at dusk concept cover for NEON RUSH ARENA.
- `student-academic-management.webp` — Modern university library study desk concept cover for Student Academic Management System.

### Adding Genuine Product Screenshots
To show real product screenshots inside any case study gallery, save them under `public/images/projects/<slug>/` and append `{ "src": "...", "alt": "...", "caption": "..." }` entries to that project's `screenshots` array in `src/data/portfolio.json`.
