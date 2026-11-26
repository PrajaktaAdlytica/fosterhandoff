# FosterHandoff · The Next School Day

A multi-page concept site and fictional School Continuity workbench, built with Vite, TypeScript, Lenis and GSAP ScrollTrigger.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production build writes a static HTML entry for each route in `src/routes.json`. The homepage contains the film and scroll story. The standalone demo includes two fictional cases, a reviewer action, a JSON export and a separate fictional buyer account. The contact and sign-in pages are local previews. They send no form entries. Generic engagement events and demo decisions are kept in browser session storage.

## Branding

The home-to-school brand assets are in `public/brand/`. Use `logo.svg` on light surfaces, `logo-reversed.svg` on dark surfaces, and the standalone `icon.svg` where the wordmark is already visible. Stacked and monochrome versions are included. The favicons and touch icon are in `public/`. Wordmark outlines use Instrument Serif, whose license is included.

Opening film footage is credited to [Pavel Danilyuk](https://www.pexels.com/video/boy-going-to-the-school-5184352/) ([walking shot](https://www.pexels.com/video/a-kid-walking-with-a-back-pack-5183521/)) and [Joseph Park](https://www.pexels.com/video/empty-hallway-in-school-13008039/) under the [Pexels license](https://www.pexels.com/license/).

## Deploy on Vercel

Import this repository as a new Vercel project. Select the Vite preset and use the repository root, `npm run build`, and the `dist` output directory. No environment variables are required. The production build includes direct page entries for the nested product routes and the standalone demo.
