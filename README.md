# Victoriya Boyarenko — Portfolio
React + Vite + JavaScript + Lucide. No backend. Russian by default; Kazakh and English available.

## Run locally
Open this folder (the one containing package.json) in VS Code. In Terminal run:

```bash
npm install
npm run dev
```
Open the URL printed by Vite (usually http://localhost:5173). Stop with Ctrl+C.

## Build and deploy
```bash
npm run build
npm run preview
```
Upload **the contents of dist/** to the InfinityFree domain's document root (usually htdocs), not the source folder. Keep the assets folder intact. Hash navigation and relative asset paths avoid server rewrite requirements. No Node server is needed on hosting.

## Update content
- `src/content/data.js`: public GitHub URL, university email, photo, verified subjects, project links and technologies, gallery. Null/empty values are intentionally unpublished. Import original images from `src/assets/` and assign the imported variable to photo or gallery src. Add translated alt text to gallery items.
- `src/translations/index.js`: all page copy in RU/KZ/EN. The Kazakh UI selector uses KZ, HTML language uses kk.
- `src/pages/index.jsx`: six page components.
- `src/components/UI.jsx`: navigation and reusable UI.
- `src/styles/main.css`: responsive styling.

## Manual checks
Check all six routes, direct hash URLs, browser back/forward, language switching without page change, persistence after reload, mobile menu, keyboard focus, reduced motion, and gallery dialog Escape/focus restoration once images are added. Verify translations and public links before publishing.

## Known limitations
Exact previously approved semester subjects and personal descriptions were not available; the introduction is a conservative draft and semester 1–5 containers are empty. Unverified project technology stacks and contact links are omitted. No photographs supplied. No automated browser tests included.
