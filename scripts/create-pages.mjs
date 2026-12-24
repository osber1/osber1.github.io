// Runs after `vite build`. GitHub Pages answers 404 for any path without a file, so every
// page gets a file with its own content, title, description and preview tags, plus a sitemap.
// 404.html stays the fallback for unknown paths, with no content of its own.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

// Fonts of the first screen. Loading them early stops the headline from shifting. Latin-ext has the "č".
const preloadFonts = ['sora-latin-400-normal', 'sora-latin-600-normal', 'sora-latin-ext-600-normal']

const site = 'https://osber1.github.io'
const postsDir = 'src/content/posts'

const pages = [
  { path: 'blog', title: 'Blog', description: 'Posts by Osvaldas Bernatavičius, senior software engineer.' },
  { path: 'projects', title: 'Projects', description: 'Projects by Osvaldas Bernatavičius, with how they are built and links to the code.' },
  { path: 'links', title: 'Useful links', description: 'Tools, handbooks, training sites and blogs that Osvaldas Bernatavičius uses.' },
]

for (const file of readdirSync(postsDir).filter(f => f.endsWith('.md'))) {
  const raw = readFileSync(`${postsDir}/${file}`, 'utf8')
  const field = name => {
    const value = raw.match(new RegExp(`^${name}: *(.+)$`, 'm'))?.[1].trim()
    if (!value) throw new Error(`No ${name} in ${file}`)
    return value.startsWith('"') ? JSON.parse(value) : value
  }
  pages.push({ path: `blog/${file.replace(/\.md$/, '')}`, title: field('title'), description: field('summary'), type: 'article', date: field('date') })
}

const escape = text => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const assets = readdirSync('dist/assets')
const preloads = preloadFonts.map(name => {
  const file = assets.find(f => f.startsWith(`${name}-`) && f.endsWith('.woff2'))
  if (!file) throw new Error(`No ${name} font in dist/assets`)
  return `    <link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />\n`
})
const index = readFileSync('dist/index.html', 'utf8').replace('  </head>', () => `${preloads.join('')}  </head>`)
const siteTitle = index.match(/<title>(.*?)<\/title>/)[1]

// A second build of the app that runs in Node. It stays in node_modules, so its imports resolve.
const serverDir = 'node_modules/.prerender'
await build({ logLevel: 'warn', build: { ssr: 'src/entry-server.tsx', outDir: serverDir, emptyOutDir: true, copyPublicDir: false } })
const { renderPage } = await import(pathToFileURL(resolve(serverDir, 'entry-server.js')).href)
const emptyRoot = '<div id="root"></div>'
if (!index.includes(emptyRoot)) throw new Error('index.html has no empty root')
const fill = async (html, path) => {
  const content = await renderPage(path)
  return html.replace(emptyRoot, () => `<div id="root" data-path="${path}">${content}</div>`)
}

for (const { path, title, description, type = 'website' } of pages) {
  let html = index
  const set = (pattern, value) => {
    if (!pattern.test(html)) throw new Error(`index.html has no match for ${pattern}`)
    html = html.replace(pattern, (_, before, after) => before + escape(value) + after)
  }
  set(/(<title>).*?(<\/title>)/, `${title} | ${siteTitle}`)
  set(/(<meta name="description" content=").*?(")/, description)
  set(/(<meta property="og:type" content=").*?(")/, type)
  set(/(<link rel="canonical" href=").*?(")/, `${site}/${path}`)
  set(/(<meta property="og:url" content=").*?(")/, `${site}/${path}`)
  set(/(<meta property="og:title" content=").*?(")/, title)
  set(/(<meta property="og:description" content=").*?(")/, description)
  const file = `dist/${path}.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, await fill(html, `/${path}`))
}

writeFileSync('dist/index.html', await fill(index, '/'))
writeFileSync('dist/404.html', index.replace(/ *<link rel="canonical".*\n/, ''))

const urls = [{ path: '' }, ...pages].map(({ path, date }) => `  <url><loc>${site}/${path}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>\n`)
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('')}</urlset>\n`)
console.log(`Created ${pages.length + 1} pages, 404.html and sitemap.xml`)
