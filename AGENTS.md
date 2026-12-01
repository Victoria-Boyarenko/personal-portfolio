# Contributor instructions

## Technology stack
React, Vite, JavaScript/JSX, CSS and Lucide React. Development target: Node.js v24.13.1 and npm v11.8.0. Avoid new dependencies.

## Repository structure
Use `src/main.jsx` for application state, `src/components/UI.jsx` for reusable UI, `src/pages/index.jsx` for pages, `src/content/data.js` for structured content, `src/translations/` for localization, and `src/styles/main.css` for styling. See README for the translation file map.

## Requirements and constraints
Preserve six pages, approved light-blue design, profile photograph bytes and responsive size, project height alignment mechanism, animations, wave separators, links and all approved content. Preserve independent expansion state during navigation and language changes; reset on reload. Russian is default; store only language preference in LocalStorage. Retain Gallery, gallery data and styles intentionally inactive; no placeholders or additional photographs. No backend, authentication, database, dark mode, contact form or unrelated redesign.

## Translation management
Maintain equivalent RU/KZ/EN keys and array lengths. Use canonical definitions without duplicate keys or conflicting overrides. Preserve official semester titles and technology names. Keep project summaries distinct from full descriptions. Do not invent personal facts.

## Accessibility
Maintain semantic heading order, native buttons, stable accessible names, unique controlled panel IDs, aria-expanded, keyboard navigation, focus indicators, decorative icon hiding, language attributes, image alt text and intrinsic dimensions, reduced motion and accessible clipboard feedback. Do not nest links in buttons.

## Privacy and security
No credentials, private records, analytics or unapproved images. Keep external links secure with noopener noreferrer. Do not modify external repositories. Preserve static hosting compatibility.

## Verification commands
Run `npm install` (or `npm ci` with a consistent lockfile), `npm run build`, `npm run preview`, and `npm audit`. Check translation parity and content counts; manually test all languages, keyboard interaction, responsive layouts, expansion, links and clipboard feedback.

## Definition of done
Requested changes only; approved content and assets preserved; no regressions in tested behavior; document actual checks and blockers. Never claim unexecuted tests passed. Exclude node_modules, .git and generated build output from source archives.
