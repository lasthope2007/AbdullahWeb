import { parse } from 'parse5'
import { parse as yaml } from 'yaml'
import { globSync, readFileSync, existsSync } from 'node:fs'
import assert from 'node:assert/strict'
import config from '../astro.config.mjs'
const read = (path) => readFileSync(path, 'utf8')
const base = config.base.replace(/\/$/, '') + '/'
const site = new URL(config.site)
const sitemap = read('dist/sitemap-0.xml')
const pages = new Map()
const refs = []
function scan(node, ids, url) {
  const a = Object.fromEntries((node.attrs || []).map((t) => [t.name, t.value]))
  if (a.id) {
    assert(!ids.has(a.id))
    ids.add(a.id)
  }
  if (node.tagName === 'img') {
    assert('alt' in a)
    if (a.srcset)
      for (const entry of a.srcset.split(', ')) refs.push(new URL(entry.replace(/ [0-9]+w$/, ''), url))
  }
  if (a.type === 'application/ld+json') assert(JSON.parse(node.childNodes[0].value)['@type'])
  for (const k of ['href', 'src']) if (a[k]) refs.push(new URL(a[k], url))
  for (const child of node.childNodes || []) scan(child, ids, url)
}
for (const path of globSync('**/*.html', { cwd: 'dist' })) {
  const url = new URL(base + path.replaceAll('\\', '/').replace(/index\.html$/, ''), site)
  const html = read('dist/' + path)
  const ids = new Set()
  pages.set(url.pathname, ids)
  scan(parse(html), ids, url)
  assert(html.includes('lang="fa"') && html.includes('dir="rtl"'))
  assert.equal(html.match(/rel="canonical"/g)?.length, 1)
  assert.equal(html.match(/<h1\b/g)?.length, 1)
  assert(html.includes('rel="canonical" href="' + url.href + '"'), url.href)
  assert(sitemap.includes('<loc>' + url.href + '</loc>'))
}
for (const url of refs) {
  assert(['mailto:', 'https:', 'http:'].includes(url.protocol), url.href)
  if (url.origin !== site.origin) continue
  assert(url.pathname.startsWith(base), url.href)
  if (pages.has(url.pathname)) {
    if (url.hash) assert(pages.get(url.pathname).has(decodeURIComponent(url.hash.slice(1))), url.href)
  } else assert(existsSync('dist/' + decodeURIComponent(url.pathname.slice(base.length))), url.href)
}
const home = JSON.parse(read('src/data/home.json'))
for (const file of globSync('src/content/posts/*.md')) {
  const post = yaml(read(file).split(/^---\s*$/m)[1])
  assert.equal(
    pages.has(base + 'posts/' + post.slug + '/'),
    Boolean(home.posts.visible) && post.draft === false,
  )
}
assert(pages.has(base + 'downloads/'))
const downloads = read('dist/downloads/index.html')
for (const file of globSync('src/content/projects/*.json')) {
  const p = JSON.parse(read(file))
  const shown = Boolean(home.projects.visible) && p.visible !== false
  assert.equal(pages.has(base + 'projects/' + p.slug + '/'), shown)
  for (const release of p.releases ?? [])
    for (const asset of release.files) {
      assert.equal(
        refs.some((url) => url.href === new URL(asset.url).href),
        shown,
      )
      if (shown && asset.sha256) assert(downloads.includes(asset.sha256))
    }
}
assert(read('dist/robots.txt').includes(new URL(base + 'sitemap-index.xml', site).href))
assert(existsSync('dist/sitemap-index.xml'))
console.log('Verified ' + pages.size + ' HTML pages and ' + refs.length + ' references at ' + base)
