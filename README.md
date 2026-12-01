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
Unverified project technology stacks and contact links are omitted. No photographs supplied. No automated browser tests included.

## Version 2 updates
Five academic semesters now contain the supplied subjects in all three languages. The current semester is explicitly marked in `src/content/data.js`; update this flag when the academic year changes. Education, semesters and achievements use the reusable animated ExpandCard component. Future plans and achievements have individual icons. Project descriptions and contact placeholders remain editable. Russian and Kazakh subject translations are descriptive translations, not verified official transcript titles.

To update an existing Git repository, back up or commit local edits, then merge the changed source files into the existing folder (do not replace the repository or its .git directory). Review `git diff` before committing. Keep local photos, links and other personal edits.

## Version 3
Expansion state is held in React context and resets on reload. Content lives in `src/content/data.js` and `src/translations/extra.js`. Gallery maps accept arrays of `{src, alt: {ru,en,kz}}` entries; import approved local assets first. Project screenshots are omitted pending privacy/copyright review. Review every linked repository for secrets and personal data before publication. Detailed project features currently appear only in English; Russian and Kazakh summaries are available. Run `npm install`, `npm run dev`, `npm run build`. Merge files into your existing repository without replacing `.git` or your existing lockfile.

## Version 4
Updated icon palettes, compact achievements, section waves, contact clipboard controls and profile sizing. The profile is the only public photograph; hobby and project galleries are not rendered. Run npm run build and test all languages before deployment.

## Version 4.1
Project disclosure headers are measured at their natural content height on desktop; links are separate anchors in the card footer. Expanded cards replace summaries and abbreviated tags with full details. Project and hobby translations are maintained in `src/translations/projectDetails.js` and `hobbyDetails.js`. The profile photo remains the only displayed image. Test all languages, card heights, independent expansion, links, clipboard and mobile widths locally before deployment. Run `npm install`, `npm run dev`, and `npm run build` as appropriate.


## Version 4.2

Preserve the approved Version 4.1 design. Email copy feedback is a localized, non-layout-shifting tooltip with a green check on success, a two-second reset and timer cleanup on unmount. AIPLUS displays only the UNT preparation activity. Further Education uses a lavender border; Future Plans remain tag-free. Contact introduction uses 20px desktop and 18px mobile text.
