# Resume — Daniel Barja Centeno

Web & Print-Ready Interactive Resume — **Full-Stack Web Developer & Application Analyst**

<!-- resume-meta:start -->
**Version:** `v1.0.1` · **Last Updated:** `2026-12` · **PDF Release Tag:** `v2026_12`
<!-- resume-meta:end -->

## Live & Direct PDF Downloads

- **Live Web CV (Español — Default / Implantación):** https://barjad-cloud.github.io/resume/
- **Live Web CV (English):** https://barjad-cloud.github.io/resume/?lang=en
- **Live Web CV by Profile:** `?profile=implantacion` (default), `?profile=fullstack`, `?profile=hosteleria`, `?profile=all`
- **PDF Releases (ATS Vector + Clickable Links):**
  - **Implantación / Analista (Default, 2p):** [ES](./assets/pdf/Daniel_Barja_Centeno_CV_ES.pdf) · [EN](./assets/pdf/Daniel_Barja_Centeno_Resume_EN.pdf)
  - **Full-Stack Developer (2p):** [ES](./assets/pdf/Daniel_Barja_Centeno_fullstack_ES.pdf) · [EN](./assets/pdf/Daniel_Barja_Centeno_fullstack_EN.pdf)
  - **Hostelería & Operaciones (2p):** [ES](./assets/pdf/Daniel_Barja_Centeno_hosteleria_ES.pdf) · [EN](./assets/pdf/Daniel_Barja_Centeno_hosteleria_EN.pdf)
  - **Todo / Master CV (2p):** [ES](./assets/pdf/Daniel_Barja_Centeno_all_ES.pdf) · [EN](./assets/pdf/Daniel_Barja_Centeno_all_EN.pdf)

## Highlights

- **Zero-Build Static Architecture:** Pure HTML5, Modular CSS3 (8 domain-specific modules loaded in parallel with master `@import` fallback), and Vanilla JavaScript (zero runtime dependencies, instant LCP, compatible with GitHub Pages and direct `file://` preview).
- **3-Tier Responsive Shell:**
  - **Desktop (`>= 1024px` & Wide `>= 1360px`):** Locked `100dvh` App-Shell with auto-shrinking header, reading progress bar, 3-zone collapsible left drawer, and a borderless transparent right editorial rail (`>= 1360px`).
  - **Tablet (`641px–1023px`) & Mobile (`<= 640px`):** Accessible _off-canvas_ drawer (`inert` + `Escape`) and device-tailored header layouts.
- **Bilingual (`EN` / `ES`):** Instant language switching synced with `?lang=`, `localStorage`, canonical share URLs, and versioned PDF downloads (`_vYYYY_MM`).
- **4 Themes & Lossless Density:** `Auto`, `Light`, `Dark`, and `Favorito Daniel` (Obsidian Charcoal + Emerald), plus `Full` / `Compact` visual density with zero hidden information.
- **Recruiter & Print-First Tools:** 1-click PDF download, scaled multi-page A4 Print Preview (`@media print` parity), Stack Highlighter with live count badges, WhatsApp/Email quick actions, and Apple/Google/Outlook-compatible vCard 3.0 (`.vcf`).
- **Modern 2025–2026 Features (Zero-Dependency):**
  - **Command Palette & Adaptive Shortcut (`⌘K` / `Ctrl+K`):** Native `<dialog>` palette with fuzzy accent-free search across sections, stack technologies, color themes, languages, and export shortcuts. Detects user operating system dynamically (`⌘K` on macOS/iOS, `Ctrl+K` on Windows/Linux/Android) with prominent `btn-outline-primary` styling and `<kbd>` badge.
  - **Journey Avatar & Interactive Storytelling ("El Viaje de Daniel"):** Modular vector SVG character advancing along the reading progress bar at 60/120 fps in GPU (`transform: translateX`), equipping contextual accessories across 7 curriculum sections, micro-story speech bubbles, and an interactive celebration banner ("Contact Me!") at 100% completion with pure CSS confetti and lateral drawer integration.
  - **Dynamic KPI Highlighting Engine:** Scans and highlights key quantitative metrics across the entire curriculum, displaying a detected count badge and enabling sequential click-through cycling.
  - **Sanitized Stack Filtering & Interactive Pills:** Surgical filtering across technologies (`angular`, `typescript`, `javascript`, `node`, `php`, `sql`, `git`, `leadership`) with 1-click interactive technology badges inside the CV.
  - **Unified Direct Contact Modal:** Instant 1-tap contact via native SMS (`sms:` with OS-specific parameter formatting), phone call (`tel:`), pre-filled WhatsApp and Email, downloadable vCard 3.0, and LinkedIn QR code without layout clutter.
  - **Mathematical Zero Layout Shift (CLS = 0.000):** Synchronized header height (178px initial = 118px compact + 60px shelf) ensuring zero vertical jump during scroll.
  - **Dual-Master Export (JSON Resume + Markdown ATS):** 1-click download of standardized JSON Resume v1.0 and instant clipboard copy of ATS-tailored Markdown resume.
  - **Dynamic Typography Scaling:** `A- / A / A+` (0.94x – 1.08x) with `localStorage` persistence, strictly isolated to on-screen text (`scale = 1` preserved in print/PDF).
  - **Resilient Offline Architecture (DORA Compliant):** Self-contained inline SVG sprite preventing CORS restrictions when opened directly via `file:///` on disk, paired with `daniel_avatar_journey.svg` as design SSOT, high-priority WebP portrait (< 14 KB, -85% LCP byte weight), and PWA Web Manifest.

## SSOT Architecture, Standalone Editor & Profile Authoring (`data/cv.jsonc` + `data/ui.toml`)

- **Curriculum Data SSOT ([`data/cv.jsonc`](data/cv.jsonc)):** JSONC (JSON with comments & `#region`/`#endregion` IDE folding blocks) using Canonical Base + Sparse Profile Overrides (`default` + `profiles.<id>`) with languages (`{ "es": ..., "en": ... }`) strictly at leaf nodes, validated against [`schemas/cv.schema.json`](schemas/cv.schema.json) (JSON Schema Draft 2020-12).
- **Standalone Offline SSOT Manager ([`cv-editor.html`](cv-editor.html)):** Zero-dependency, self-contained visual editor supporting direct `file:///` opening, drag-and-drop/file picker loading, full CRUD editing across all schema fields and profile overrides, live 2D projection check, and 1-click Copy / Export `.jsonc` with `#region` blocks and comments.
- **UI Chrome SSOT ([`data/ui.toml`](data/ui.toml)):** Generic interface copy, drawer controls, command palette labels, and Journey Avatar strings, cleanly decoupled from curriculum data.
- **Isomorphic Projection Engine ([`scripts/cv_engine.py`](scripts/cv_engine.py) & [`assets/js/cv-engine.js`](assets/js/cv-engine.js)):** Pure deterministic 2D projection `f_proyectar_cv_por_perfil(cv, profileId, lang)` used identically at build time and in the browser with safe DOM Markdown rendering (zero `innerHTML`).

### Adding a New Profile (3 Steps)

1. Register `{ "id": "...", "showAll": false, "generatePdf": true, "pdfTargetPages": 2, "label": { "es": "...", "en": "..." }, "roleTitle": { "es": "...", "en": "..." }, "metaTitle": { "es": "...", "en": "..." }, "headline": { "es": "...", "en": "..." }, "contactSubject": { "es": "...", "en": "..." } }` in `profilesCatalog` inside `data/cv.jsonc` (or add it visually in `cv-editor.html` and export `.jsonc`).
2. Add sparse overrides under `profiles.<id>` (`visible`, `compact`, `weight`, `text` / `role` / `company` / `bullets`) only on entries where that profile differs from `default`.
3. Compile & verify parity + PDFs:
   ```bash
   python3 scripts/build.py --stats
   ./scripts/generate-pdfs.sh --profile <id>
   ./scripts/audit-cv.sh
   ```

## Local Audit & Quality Assurance

A comprehensive local audit script validates JS syntax, i18n parity, dead CSS/HTML code, WebP payload, build determinism, cross-language projection tests, JSON Resume projections, JSONC regions/editor integrity, and the multi-profile PDF matrix in a single command:

```bash
./scripts/audit-cv.sh
npm run typecheck   # Python & Node projection unit tests
npm run check       # BSS Foundation governance & quality gate
```

## Local PDF Generation & Automatic Pre-Commit Sync

All profile × language vector PDFs (`profilesCatalog` with `generatePdf: true`) are generated locally with zero external dependencies using the installed Chromium/Chrome browser in headless mode, syncing the version banner in `README.md` from `data/cv.jsonc`:

```bash
# Regenerate all profiles (EN & ES) from data/cv.jsonc
./scripts/generate-pdfs.sh

# Regenerate a single profile or bump semantic version / date in data/cv.jsonc
./scripts/generate-pdfs.sh --profile fullstack
./scripts/generate-pdfs.sh --version v1.0.1 --date 2026-12-07
```

`.githooks/pre-commit` (also bridged from `.husky/pre-commit`) automatically regenerates and stages all files in `assets/pdf/` whenever CV source files change. To enable `.githooks` directly on a fresh clone:

```bash
git config core.hooksPath .githooks
```
