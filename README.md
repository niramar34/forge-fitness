# Forge v4

Zero-build PWA. Host this folder on any HTTPS static host (GitHub Pages, Netlify, Vercel), open it in Safari or Chrome, and use "Add to Home Screen".

Local test: `npx serve .` then open the printed localhost address.

Files: index.html (shell and theme) · exercises.js (66 core exercises, catalog mapping) · content.js (coach guides, 12 Academy lessons, 28 programs with goal/level/time metadata) · logic.js (scoring, plan generator with focus and joint limits, program matching, recovery model, next-session targets, readiness, plate math, IndexedDB storage, catalog loader, backup) · ui.js (shared components: sheets, muscle map, demo player, charts, rest pill, share card) · app.js (screens) · sw.js · manifest.json.

Data lives in IndexedDB (`overload_db`; storage keys keep the app's earlier name "Overload" so saved data keeps loading). Forge v1/v2 data in LocalStorage is moved over automatically on first launch.
Exercise catalog, instructions and demo images: free-exercise-db (public domain).
When you change any file, bump `V` in sw.js so installed copies update.

v4 adds: 7-step onboarding with a plan picker, 28 programs with filters, smart weight/rep targets, readiness check-in, muscle recovery map, quick workout generator, plate calculator, and a new ember brand and icon, 5 themes, Sunday or Monday week start, greeting by name (icon.svg; PNGs rendered from it). See docs/competitor-comparison.md.

## Meal photos (optional)
Food logging can estimate a meal from a photo. This runs in `api/food-photo.mjs`, a Vercel function that calls the Claude API.
To switch it on, add an environment variable `ANTHROPIC_API_KEY` (from console.anthropic.com) in the Vercel project settings and redeploy.
Without the key the app shows that meal photos are not set up; manual entry and barcode scanning (Open Food Facts) work without it.

## Languages
English is the default. Hebrew (right-to-left) can be chosen on the welcome screen or in Settings → Look and feel.
Hebrew text lives in `he.js`; `i18n.js` applies it.
