# TAKO Branding & Asset Provenance

All public visual assets in `docs/assets/` are **repository-owned assets** derived directly from TAKO's approved **Tokyo Scientific Wizard V3** desktop onboarding experience and **Canonical Mascot V4 (`32×32` RGBA)** sprite set:

- **Authoritative Desktop Mascot Source:** Recovered byte-identical from desktop onboarding branches `feat/m029f3a-welcome-v3` (`af05d74`, `6cb01df`, `ui/src/WelcomeMascot.tsx`) and `feat/tako-l1-cli-foundation` (`7c8987d`, `TAKO-UX-003` & `TAKO-UX-005C-A-R1`, `ui/src/TakoMascot.tsx`).
- **Canonical Sprite Suite (`docs/assets/mascot/`):** `39` original `32×32` RGBA PNG frames (`13` states × `3` frames: `awake`, `idle`, `researching`, `searching`, `reading`, `reviewing`, `analyzing`, `writing`, `thinking`, `thinking_active`, `working`, `success`, `error`).
  - Canonical Hero / Onboarding End Pose: `docs/assets/mascot/tako_researching_01.png` (`SHA-256: 81d6bb2ec47e...`, wearing cyan-lensed research glasses).
  - Rendered with nearest-neighbor scaling (`image-rendering: pixelated`).
- **Tokyo Scientific Wizard V3 Design Tokens (`ui/src/onboarding.css` `.wizard-v3`):**
  - Obsidian Canvas: `#0D0D1D` | Panel Surface: `#171628` | Card Surface: `#211F35` | Border: `#38304F`
  - Primary Violet: `#A666F5` | Deep Violet: `#7F3ED6` | Primary Text: `#F4F0FF` | Muted Text: `#B4ADC7`
  - Light Documentation Counterpart: Canvas `#F6F3FB`, Surface `#FFFFFF`, Border `#DDD6FE`, Primary Violet `#7F3ED6`, Text `#1B1530`, Muted `#5E5578`
- **Derived 1:1 Pixel-Faithful Presentation Assets:**
  - `docs/assets/tako-icon.svg` — Exact 1:1 vector transcription (`32×32` `crispEdges`) of `tako_researching_01.png` (used as favicon and compact mark).
  - `docs/assets/tako-logo.svg` — Canonical Mascot V4 + `TAKO` wordmark.
  - `docs/assets/tako-header-dark.svg` — Dark-theme README header banner (`v0.1.0a3`).
  - `docs/assets/tako-header-light.svg` — Light-theme README header banner (`v0.1.0a3`).
  - `docs/assets/social-preview.png` — `1280×640` GitHub social preview compositing `tako_researching_01.png` on Tokyo Scientific Wizard V3 surfaces.
- **Superseded Legacy Asset:** The earlier `16×16` `ui/src/pixelGrid.ts` companion remains untouched in the `main` baseline UI source for backwards compatibility, but is superseded by Canonical Mascot V4 for all public branding.