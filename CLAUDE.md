# CLAUDE.md

Guidance for working on this repo. See `README.md` for the basics (commands, where content lives, how to add a post).

## Stack

React 19, TypeScript (strict), Vite, react-router-dom v7 (`BrowserRouter`), `react-markdown` with `remark-gfm` and `rehype-highlight` for posts. Plain CSS files, no CSS framework. Fonts are self-hosted through `@fontsource` (Sora for text, Ubuntu for the nav, Geist Mono for code).

## Checks

- `npm run build` must pass (it runs `tsc --noEmit` first). There are no tests or linters.
- For visual changes, run the dev server and look at the result at **1440px and 390px wide**. Check there is no horizontal scroll.
- Code style: no semicolons, single quotes, 2-space indent.

## Design rules

- The site is aimed at freelance clients. It started from a Figma design (file key `BdSIxi3glDnxv3PMM8yuJR`) but no longer follows it.
- Colours, spacing, radii and type sizes come from `src/styles/tokens.css`. Use the tokens rather than new literal values.
- Breakpoints are 768px, 1024px and 1200px. Below 1024px the nav becomes a menu button with a drawer.
- There is no dark mode. The design uses a fixed mix of dark and light bands.
- Brand colour is `#0004FF`. Do not add new accent colours, and do not use it for text on black (the contrast is 2.1:1). Headings are black on light bands and white on dark ones.
- Body text on light backgrounds uses `--c-text-soft`. `--c-grey` is too light for that.
- Home order: `home`, `about`, `services`, `experience`, `projects`, `blog`, `faq`, `contacts`. `projects` is a short section with one compact card and no nav item, because Loans is a demo and not client work; its full case study is on `/projects`. The ids `stats`, `technologies` and `certifications` are tiles inside About, and `links` is the row under the blog cards, so old links keep working. Keep `nav` in `src/data/profile.ts` in sync when you add or rename a section.
- The page is clipped horizontally (`overflow-x: clip`) because the glows and the laptop are wider than phone screens. Do not remove that without checking mobile.

- Animations: the hero laptop is built with CSS 3D (`Laptop.tsx`, `laptop.css`). It turns and closes on scroll, and letters fall from its screen (`letterFall.ts`) with a pause button. Cards and headings fade in on scroll (`src/hooks/useReveal.ts`, which lists the elements it animates). Page changes cross-fade with the View Transitions API (`src/hooks/usePageTransition.ts`). All of it is switched off for `prefers-reduced-motion`. When adding a new card or heading, add its class to the list in `useReveal.ts`.

## Content

- Copy for the home page lives in `src/data/profile.ts`, not in the components. That includes services, projects, jobs and FAQ answers. Do not invent clients, results or numbers.
- Projects can have a `diagram` and `links`, both optional, so client work without a public repository fits. Jobs can have an optional one-line `summary`.
- Technology logos in the About grid are CC0 SVGs from the `simple-icons` package, saved in `src/assets/tech/` with the fill set to `#303030` to match the Java logo. The Redis icon is from `simple-icons@9.21.0` because newer versions use the redesigned Redis mark. Java is a raster image because its icon is not in `simple-icons`.
- Blog post front matter fields: `title`, `date` (`YYYY-MM-DD`), `category`, `tags` (a JSON array), `summary`. Posts are sorted by date, newest first, and the home page shows the newest four.
- Verify `defaults`, Homebrew and other command-line instructions before putting them in a post. Homebrew packages can be checked with `https://formulae.brew.sh/api/cask/<name>.json`.

## Gotchas

- Images below the fold use `loading="lazy"`. In automated screenshots, scroll through the page first or they will show up blank.
- The floating nav covers content near the top of the viewport. Scroll targets need extra top margin (`section[id]` has `scroll-margin-top`).
- Every page is pre-rendered: `scripts/create-pages.mjs` runs `src/entry-server.tsx` in Node and `src/main.tsx` hydrates the result. The first render must match in both places, so read `window`, the URL hash, the date and similar only in effects (see `LinksPage.tsx` and `Footer.tsx`). `404.html` has no content of its own and renders in the browser.
- The script also writes `sitemap.xml` and the canonical links.
- After the Vite build, `scripts/create-pages.mjs` writes one HTML file per page (such as `dist/blog/mac-setup.html`) with its own title and preview tags, because GitHub Pages answers 404 for paths without a file. Posts are picked up automatically. When you add a route, add it to the list in that script. `404.html` is still the fallback for unknown paths.
- The link preview image is `public/images/og.jpg` (1200x630) and its tags are in `index.html`. Every page uses the same image; titles and descriptions differ per page.

- `scripts/create-pages.mjs` also adds preload tags for the three Sora files the hero needs. If you change the fonts, update the list there.
- `src/hooks/useScrollPosition.ts` handles all scrolling on navigation: new pages open at the top or their `#section`; Back, Forward and reload restore the old position. Browser scroll restoration is off, except for reloads. The hook also moves focus to the new page's `<h1>`, so every page needs one, inside `<main id="main">`.
- The Markdown and highlighting libraries load only on post pages (`src/components/PostBody.tsx`). Do not import them elsewhere.

## Git

- Work on a branch and open a pull request. Pull requests are squash-merged into `main`, and each merge to `main` deploys the site.
- Do not commit `dist/` or `node_modules/` (both are in `.gitignore`).
