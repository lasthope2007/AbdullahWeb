// GitHub Pages cannot set custom HTTP headers. Hash executable inline scripts
// from the final compressed HTML so a change in Astro's output cannot break them.
import { createHash } from 'node:crypto'
import { globSync, readFileSync, writeFileSync } from 'node:fs'
import { parse } from 'parse5'
for (const path of globSync('dist/**/*.html')) {
  const html = readFileSync(path, 'utf8')
  const hashes = new Set()
  function visit(node) {
    if (
      node.tagName === 'script' &&
      !node.attrs.some((a) => a.name === 'src' || a.value === 'application/ld+json')
    ) {
      const text = node.childNodes.map((n) => n.value).join('')
      hashes.add("'sha256-" + createHash('sha256').update(text).digest('base64') + "'")
    }
    for (const child of node.childNodes || []) visit(child)
  }
  visit(parse(html))
  const policy = [
    "default-src 'self'",
    "base-uri 'none'",
    "object-src 'none'",
    "frame-src 'none'",
    "form-action 'none'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self' data:",
    "script-src 'self' " + [...hashes].join(' '),
  ].join('; ')
  writeFileSync(
    path,
    html.replace(
      '<head>',
      '<head><meta http-equiv="Content-Security-Policy" content="' + policy + '">',
    ),
  )
}
