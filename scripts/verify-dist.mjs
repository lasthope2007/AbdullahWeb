#!/usr/bin/env node
/**
 * Production output verifier.
 * - Confirms required files exist
 * - Resolves every internal link/asset reference in the built HTML and checks
 *   that the target exists in dist/
 * - Parses JSON-LD blocks, hreflang alternates and the search index
 * - Flags leftover placeholders (TODO/XXX/undefined/NaN)
 *
 * Exit code 1 on any failure. Run with: npm run verify
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const DIST = new URL('../dist', import.meta.url).pathname;
const BASE = (process.env.BASE_PATH || '').replace(/\/+$/, '');

const errors = [];
const warnings = [];
let checks = 0;

function ok(msg) {
  checks += 1;
}
function fail(msg) {
  errors.push(msg);
}
function warn(msg) {
  warnings.push(msg);
}

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const allFiles = walk(DIST);
const htmlFiles = allFiles.filter((f) => f.endsWith('.html'));

// 1. Required files
const required = [
  'index.html',
  '404.html',
  'robots.txt',
  'sitemap-index.xml',
  'search-index.json',
  'manifest.webmanifest',
  'favicon.ico',
  'favicon-32x32.png',
  'favicon-16x16.png',
  'apple-touch-icon.png',
  'assets/brand/logo.png',
  'assets/brand/logo-mark-on-dark.webp',
  'assets/brand/logo-mark-on-light.webp',
  'fonts/Vazirmatn-Regular.woff2',
  'fonts/Vazirmatn-Bold.woff2',
  'en/index.html',
  'en/404/index.html',
  'en/search-index.json',
  'en/projects/index.html',
  'en/apps/index.html',
  'en/blog/index.html',
  'en/about/index.html',
  'projects/index.html',
  'apps/index.html',
  'blog/index.html',
  'about/index.html',
];
for (const rel of required) {
  if (existsSync(join(DIST, rel))) ok();
  else fail(`missing required output: ${rel}`);
}

// 2. Search index sanity
try {
  for (const idx of ['search-index.json', 'en/search-index.json']) {
    const data = JSON.parse(readFileSync(join(DIST, idx), 'utf8'));
    if (!Array.isArray(data.items) || data.items.length === 0) warn(`${idx} has no items`);
  }
  ok();
} catch (e) {
  fail(`search index parse error: ${e.message}`);
}

// 3. Manifest icons exist
try {
  const manifest = JSON.parse(readFileSync(join(DIST, 'manifest.webmanifest'), 'utf8'));
  for (const icon of manifest.icons ?? []) {
    const path = decodeURIComponent(new URL(icon.src).pathname);
    const rel = BASE && path.startsWith(BASE) ? path.slice(BASE.length) : path;
    if (existsSync(join(DIST, rel))) ok();
    else fail(`manifest icon missing in dist: ${icon.src}`);
  }
} catch (e) {
  fail(`manifest parse error: ${e.message}`);
}

// 4. Per-HTML checks
let linkCount = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const relFile = relative(DIST, file);

  // hreflang + canonical
  if (!html.includes('rel="canonical"')) warn(`${relFile}: no canonical link`);
  if (!html.includes('hreflang="en"') || !html.includes('hreflang="fa"')) {
    warn(`${relFile}: missing hreflang alternates`);
  }

  // JSON-LD parses
  const ldRe = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let m;
  while ((m = ldRe.exec(html))) {
    try {
      JSON.parse(m[1].replace(/\\u003c/g, '<'));
      ok();
    } catch (e) {
      fail(`${relFile}: invalid JSON-LD (${e.message})`);
    }
  }

  // internal references resolve
  const refs = [];
  const hrefRe = /(?:href|src)="([^"]+)"/g;
  let r;
  while ((r = hrefRe.exec(html))) refs.push(r[1]);

  for (const ref of refs) {
    if (!ref || ref.startsWith('#') || ref.startsWith('mailto:') || ref.startsWith('data:') || ref.startsWith('tel:')) continue;
    if (/^https?:\/\//i.test(ref)) {
      if (ref.includes('lasthope2007.github.io')) {
        // self-referencing absolute URL — resolve like internal
        const path = decodeURIComponent(new URL(ref).pathname);
        if (checkPath(path, relFile)) ok();
      }
      continue;
    }
    if (ref.endsWith('.webmanifest') || ref.endsWith('.xml')) {
      if (checkPath(ref, relFile)) ok();
      continue;
    }
    if (checkPath(ref, relFile)) ok();
  }

  // placeholders
  if (/\bTODO\b|XXX|>undefined<|>NaN</.test(html)) {
    warn(`${relFile}: possible leftover placeholder`);
  }
}

function checkPath(ref, relFile) {
  let path;
  try {
    path = decodeURIComponent(new URL(ref, 'http://x').pathname);
  } catch {
    fail(`${relFile}: unparseable reference ${ref}`);
    return false;
  }
  if (BASE) {
    if (!path.startsWith(BASE + '/') && path !== BASE) {
      // external to base (shouldn't happen for internal refs) — treat as error
      fail(`${relFile}: reference escapes configured base: ${ref}`);
      return false;
    }
    path = path.slice(BASE.length) || '/';
  }
  // strip query/hash already handled; map to file
  let target = join(DIST, path.replace(/^\//, ''));
  if (!existsSync(target)) {
    if (existsSync(target + '.html')) target += '.html';
    else if (existsSync(join(target, 'index.html'))) target = join(target, 'index.html');
    else {
      // GH Pages trailing-slash directories
      const alt = path.endsWith('/') ? join(DIST, path.slice(1, -1), 'index.html') : null;
      if (alt && existsSync(alt)) target = alt;
      else {
        fail(`${relFile}: broken internal reference -> ${ref}`);
        return false;
      }
    }
  }
  linkCount += 1;
  return true;
}

// 5. Sitemap mentions pages
try {
  const sm = readFileSync(join(DIST, 'sitemap-index.xml'), 'utf8');
  if (!sm.includes('<sitemapindex')) fail('sitemap-index.xml has unexpected content');
  ok();
  const smFiles = allFiles.filter((f) => f.includes('sitemap'));
  if (smFiles.length < 2) warn('expected a sitemap page file alongside the index');
} catch {
  fail('sitemap-index.xml missing');
}

// 6. robots.txt points to sitemap
try {
  const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
  if (!robots.includes('Sitemap:')) fail('robots.txt does not reference the sitemap');
  else ok();
} catch {
  fail('robots.txt missing');
}

// 7. No node_modules or .env leaked into dist
for (const f of allFiles) {
  if (f.includes('node_modules')) fail(`node_modules leaked into dist: ${f}`);
  if (f.includes('.env')) fail(`.env file leaked into dist: ${f}`);
}

console.log('— Production output verification —');
console.log(`pages: ${htmlFiles.length}, total files: ${allFiles.length}`);
console.log(`resolved internal references: ${linkCount}`);
if (warnings.length) {
  console.log('\nwarnings:');
  warnings.forEach((w) => console.log(`  ! ${w}`));
}
if (errors.length) {
  console.log('\nerrors:');
  errors.forEach((e) => console.log(`  x ${e}`));
  process.exit(1);
}
console.log(`\nPASS: ${checks} structural checks, ${linkCount} links and assets verified, ${htmlFiles.length} pages.`);
