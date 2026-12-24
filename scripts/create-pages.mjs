// Runs after `vite build`. GitHub Pages answers 404 for any path without a file, so every
// page gets a copy of index.html with its own title, description and preview tags.
// 404.html stays the fallback for unknown paths.
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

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
  pages.push({ path: `blog/${file.replace(/\.md$/, '')}`, title: field('title'), description: field('summary'), type: 'article' })
}

const escape = text => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const assets = readdirSync('dist/assets')
const preloads = preloadFonts.map(name => {
  const file = assets.find(f => f.startsWith(`${name}-`) && f.endsWith('.woff2'))
  if (!file) throw new Error(`No ${name} font in dist/assets`)
  return `    <link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />\n`
})
const index = readFileSync('dist/index.html', 'utf8').replace('  </head>', () => `${preloads.join('')}  </head>`)
writeFileSync('dist/index.html', index)
const siteTitle = index.match(/<title>(.*?)<\/title>/)[1]

for (const { path, title, description, type = 'website' } of pages) {
  let html = index
  const set = (pattern, value) => {
    if (!pattern.test(html)) throw new Error(`index.html has no match for ${pattern}`)
    html = html.replace(pattern, (_, before, after) => before + escape(value) + after)
  }
  set(/(<title>).*?(<\/title>)/, `${title} | ${siteTitle}`)
  set(/(<meta name="description" content=").*?(")/, description)
  set(/(<meta property="og:type" content=").*?(")/, type)
  set(/(<meta property="og:url" content=").*?(")/, `${site}/${path}`)
  set(/(<meta property="og:title" content=").*?(")/, title)
  set(/(<meta property="og:description" content=").*?(")/, description)
  const file = `dist/${path}.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

copyFileSync('dist/index.html', 'dist/404.html')
console.log(`Created ${pages.length} pages and 404.html`)
