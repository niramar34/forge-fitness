# Overload v3

Zero-build PWA. Host this folder on any HTTPS static host (GitHub Pages, Netlify, Vercel), open it in Safari or Chrome, and use "Add to Home Screen".

Local test: `npx serve .` then open the printed localhost address.

Files: index.html (shell and theme) · exercises.js (66 core exercises, catalog mapping) · content.js (coach guides, 12 Academy lessons, 9 programs) · logic.js (scoring, plan generator, IndexedDB storage, catalog loader, backup) · ui.js (shared components: sheets, muscle map, demo player, charts, rest pill, share card) · app.js (screens) · sw.js · manifest.json.

Data lives in IndexedDB (`overload_db`). Forge v1/v2 data in LocalStorage is moved over automatically on first launch.
Exercise catalog, instructions and demo images: free-exercise-db (public domain).
When you change any file, bump `V` in sw.js so installed copies update.
