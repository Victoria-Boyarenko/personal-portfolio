# Victoriya Boyarenko — Personal Portfolio

An educational personal portfolio built with React and Vite. Version 4.3 is a technical maintenance release; the approved light-blue design is unchanged.

## Functionality

Six pages: Home, Education, Skills and Projects, Hobbies and Achievements, Future Plans, and Contact. The site includes 29 academic subject entries, 12 projects, seven hobbies, six achievements and four future plans. Russian is the default; Kazakh and English are available instantly. Language preference is stored in LocalStorage. Independent expandable cards retain state during navigation and language switching, but reset on reload. Contact includes GitHub, mailto and temporary clipboard feedback.

## Stack and local development

React 19, Vite 6, JavaScript/JSX, CSS and Lucide React. Development versions reported by the project owner: Node.js v24.13.1 and npm v11.8.0.

```sh
npm install
npm run dev
npm run build
npm run preview
npm audit
```

Use `npm ci` instead of `npm install` when a consistent lockfile is available. Preserve the existing local lockfile when updating this archive.

## Structure and translations

- `src/main.jsx`: application state, hash navigation, language persistence.
- `src/components/UI.jsx`: shared navigation, expandable cards and inactive Gallery.
- `src/pages/index.jsx`: six pages and project alignment.
- `src/content/data.js`: profile, skills, official semester names, English project details, links and inactive gallery data.
- `src/translations/index.js`: canonical interface, education, achievements, plans and contact strings; composes hobby data once.
- `src/translations/hobbyDetails.js`: complete localized hobby titles, descriptions and lists.
- `src/translations/projectDetails.js`: localized project summaries, Russian and Kazakh descriptions, features, contributions and metadata labels.
- `src/styles/main.css`: responsive layout, animations and styles.
- `src/assets/profile.jpg`, `public/favicon.svg`: local assets.

Keep stable content IDs and equivalent translation keys and array lengths. Official course names remain in `data.js`. English full project descriptions and features also remain there.

## Accessibility and privacy

Semantic headings, native expandable buttons with stable accessible names and unique controlled panel IDs, keyboard focus indicators, decorative icon hiding, language attributes, reduced-motion support and localized clipboard feedback. No registration, backend, analytics or contact form is included. LocalStorage stores only language preference. Hosting providers may process technical request information.

The Gallery component, gallery data and styles are intentionally retained but inactive and outside the current university assignment. Only the supplied profile photograph is displayed. Do not activate galleries or add images without approval.

## InfinityFree deployment

Run `npm run build`, then `npm run preview` to verify the output. Upload the **contents** of `dist/` to the hosting account's website document root (typically `htdocs`) using its file manager or FTP. Keep `index.html` and generated assets together. The relative Vite base and hash navigation support static hosting without server routing rules. Test the actual hosted URL, navigation, refresh, language persistence and clipboard copying over HTTPS. Do not upload source files, node_modules or Git metadata. No deployed URL is asserted here.

## Assets and third-party libraries

The profile photograph was supplied by the portfolio owner; this release preserves its bytes. The local VB favicon is included in the project. React, React DOM, Vite, the Vite React plugin and Lucide React are declared in package.json; consult installed package licence notices for their terms. No project-wide licence or additional asset ownership claim is asserted.

## Version history

- V1–V3: initial portfolio, multilingual content, project and hobby expansion.
- V4–V4.2: approved design refinements, translation and layout corrections, contact feedback.
- V4.3: translation consolidation, accessibility semantics, intrinsic image dimensions and documentation.
