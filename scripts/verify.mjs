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
  if (node.tagName === 'img') assert('alt' in a)
  if (a.property === 'og:image') refs.push(new URL(a.content, url))
  if (a.srcset)
    for (const item of a.srcset.split(',')) refs.push(new URL(item.trim().split(' ')[0], url))
  for (const k of ['href', 'src']) if (a[k]) refs.push(new URL(a[k], url))
  for (const child of node.childNodes || []) scan(child, ids, url)
}
for (const path of globSync('**/*.html', { cwd: 'dist' })) {
  const url = new URL(base + path.replaceAll('\\', '/').replace(/index\.html$/, ''), site)
  const html = read('dist/' + path)
  assert(html.includes('Content-Security-Policy'))
  assert(
    !/-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]{32,}|github_pat_[a-zA-Z0-9_]{40,}/.test(
      html,
    ),
  )
  const ids = new Set()
  pages.set(url.pathname, ids)
  scan(parse(html), ids, url)
  const en = url.pathname.startsWith(base + 'en/')
  assert(html.includes(en ? 'lang="en" dir="ltr"' : 'lang="fa-IR" dir="rtl"'), url.href)
  assert.equal(html.match(/<h1\b/g)?.length, 1)
  if (url.pathname.endsWith('/404.html') || url.pathname.endsWith('/404/')) {
    assert(html.includes('noindex'))
    continue
  }
  for (const lang of ['fa-IR', 'en', 'x-default']) assert(html.includes('hreflang="' + lang + '"'))
  assert(html.includes('application/ld+json'))
  assert(html.includes('rel="canonical" href="' + url.href + '"'), url.href)
  assert(sitemap.includes('<loc>' + url.href + '</loc>'))
}
for (const url of refs) {
  assert(['mailto:', 'https:', 'http:'].includes(url.protocol), url.href)
  if (url.origin !== site.origin) continue
  assert(url.pathname.startsWith(base), url.href)
  if (pages.has(url.pathname)) {
    if (url.hash)
      assert(pages.get(url.pathname).has(decodeURIComponent(url.hash.slice(1))), url.href)
  } else assert(existsSync('dist/' + decodeURIComponent(url.pathname.slice(base.length))), url.href)
}
const home = JSON.parse(read('src/data/home.json'))
if (!home.posts.visible) {
  assert(!sitemap.includes('/posts/'))
  for (const path of pages.keys()) assert(!path.includes('/posts/'), path)
}
for (const file of globSync('src/content/posts/*.md')) {
  const post = yaml(read(file).split(/^---\s*$/m)[1])
  assert.equal(
    pages.has(base + 'posts/' + post.slug + '/'),
    Boolean(home.posts.visible) && post.draft === false,
  )
}
assert(read('dist/robots.txt').includes(new URL(base + 'sitemap-index.xml', site).href))
assert(existsSync('dist/sitemap-index.xml'))
console.log('Verified ' + pages.size + ' HTML pages and ' + refs.length + ' references at ' + base)
