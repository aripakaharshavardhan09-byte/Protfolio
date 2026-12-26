# ASSETS.md

Documentation of local visual assets in `public/`.

## Owner Portrait
- `public/images/profile.webp` — Original uploaded portrait of Aripaka Harsha Vardhan (`900×1200`, metadata stripped via `sharp`), used in `/recruiter` and `/owner/photo`.
- `public/images/profile-cutout.webp` — Transparent background-removed WebP cutout (`833×1200`, alpha preserved) generated locally from the original uploaded portrait using macOS Vision `VNGenerateForegroundInstanceMaskRequest`, preserving facial identity, hairstyle, skin tone, and clothing exactly. Used frameless in the Hero section.
- Replace `profile.webp` anytime in local development via `http://127.0.0.1:3000/owner/photo` or CLI (`npm run profile:photo`).

## Resume
- `public/resume/Aripaka_Harsha_Vardhan_Resume.pdf` — Owner-supplied resume PDF.

## Project Cover Images (`public/images/projects/`)
- `warehouse-pro.webp` — Owner-uploaded Warehouse Pro aisle image (`1280×720` WebP).
- `chatbot-plus.webp` — Owner-uploaded CHATBOT+ laptop workspace image (`1280×720` WebP).
- `spinclean.webp` — Owner-uploaded Laundry Management System washers image (`1280×720` WebP).
- `neon-rush-arena.webp` — Generated concept cover (`1280×720` WebP, unbranded dark-silver sports car at dusk).
- `student-academic-management.webp` — Generated concept cover (`1280×720` WebP, modern university study desk).
