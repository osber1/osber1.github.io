# osber1.github.io

Personal site of Osvaldas Bernatavičius: a one-page site for freelance clients (about, services, experience, blog, FAQ, contact) plus a blog and a links page. Live at https://osber1.github.io.

Built with React 19, TypeScript, Vite and react-router. The design started from a Figma file and was refreshed in December 2026.

## Run it

```bash
npm install
npm run dev       # dev server on http://localhost:5173
npm run build     # type check + production build into dist/
npm run preview   # serve dist/ locally
```

## Where things live

| What | Where |
| --- | --- |
| Home page copy (services, projects, about, experience, FAQ, contact, footer) | `src/data/profile.ts` |
| Technology logos | `src/data/profile.ts` and `src/assets/tech/` |
| Blog posts | `src/content/posts/*.md` |
| Blog images | `public/images/blog/<post-slug>/` |
| Link preview image and tags | `public/images/og.jpg` and `index.html` |
| Links page data | `src/data/links.json` |
| Colours, spacing, fonts | `src/styles/tokens.css` |
| Home sections | `src/components/home/` |
| Other pages | `src/pages/` |

## Write a blog post

Add a Markdown file to `src/content/posts/`. The file name becomes the URL (`mac-setup.md` is `/blog/mac-setup`).

```markdown
---
title: "Post title"
date: 2026-10-03
category: macos
tags: ["macos", "setup"]
summary: "One sentence shown on the blog cards."
---
Post body in Markdown. Code blocks are highlighted.
```

Start headings at `##`, because the title is the page's only `#` heading.

Put images in `public/images/blog/<post-slug>/` and reference them as `/images/blog/<post-slug>/name.webp`.

## Deploy

Every push to `main` runs the **Deploy to GitHub Pages** workflow (`.github/workflows/deploy.yml`). The build also creates an HTML file for each page (`scripts/create-pages.mjs`), so direct links like `/blog/mac-setup` work on GitHub Pages.
