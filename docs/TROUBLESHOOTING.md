# Troubleshooting

## Build & deploy

**The Actions run is red after a CMS edit.**
The build gates deployment on purpose: `npm run verify` failed, so the previous site stays live. Open the failing step:
- content schema error → a field value breaks the Zod schema (e.g. wrong `category` value, malformed date). Fix the entry in the CMS.
- verification error → usually a broken internal link introduced by a slug change, or a missing image the content still references.

**`Could not resolve ...` during build.**
A file was renamed/deleted while a page still imports it. Check the path in the error; imports are relative (`src/pages/en/projects/[slug].astro` is three levels deep, hence `../../../`).

**404s after renaming a slug.**
Slugs are URL identifiers. Old URLs are not auto-redirected (static hosting). Re-create the old slug as an alias entry, or accept the 404 — the custom 404 page links home and the palette can find the new page.

**Site looks fine locally but assets 404 on Pages.**
You deployed a project site (`/repo` base) without letting the workflow set `BASE_PATH`. Let the workflow compute it, or test locally with `BASE_PATH=/repo npm run build && npm run verify`.

## Pages CMS

**The CMS shows "no configuration" or an empty sidebar.**
`.pages.yml` must sit at the repository root, be valid YAML and define a `content` list. Run `npm run validate:cms` locally to find the syntax problem, then push the fix.

**A collection is missing after I edited `.pages.yml`.**
Schema shape matters: collections need `name`, `label`, `type: collection|file`, `path` and a `fields` list. Keep field types within the documented set (string, text, rich-text, number, boolean, date, select, image, object, code, file…). Validate before pushing.

**Uploads fail or images 404.**
The media config is `input: public/uploads`, `output: /uploads`. If you changed either side, keep them paired: files land in `public/uploads/…` and are referenced as `/uploads/…`. Do not delete the `public/uploads` directory.

**I edited content but the site didn't change.**
Check: (1) the CMS commit landed in GitHub history, (2) the Actions run succeeded, (3) hard-refresh — Pages caches at the CDN edge for ~10 minutes.

## Fonts & typography

**Persian text renders in a fallback font.**
Check `public/fonts/Vazirmatn-*.woff2` exist and that `src/layouts/Base.astro`'s `@font-face` block is intact. Under a project-site base path the URLs are generated with the base automatically — do not hard-code absolute font URLs in CSS.

**Numbers look Latin inside Persian prose.**
Intentional: numerals follow the `Intl` locale of the rendered language (fa → Persian digits, en → Latin). If you need Latin digits in Persian copy, wrap them in `<span class="ltr">…</span>` inside Markdown.

**Code blocks run RTL.**
They don't — `pre`/`code` are forced LTR in the design system. If you paste code inside a paragraph, wrap it in backticks (inline code is also LTR-isolated).

## Performance

**Lighthouse flags "preload key fonts".**
Only two font files preload per language (the critical weights). If you add heavier fonts, add them to the preload list selectively — never preload everything.

**Images cause layout shift.**
Every image slot sets explicit width/height. New content images via the CMS: keep the recommended dimensions (covers 1200×750, icons square) so the aspect ratios stay stable.

## Interaction features

**Ctrl+K doesn't open the palette.**
Some browsers reserve the shortcut; try the search icon in the header. On macOS it's ⌘K. The palette also opens from the mobile menu actions.

**The terminal "goto" says the path wasn't found.**
`goto` only accepts internal whitelisted paths (`/`, `/projects/`, `/apps/`, `/blog/`, `/about/` and their `/en/` variants) — it cannot be abused as an open redirect.

**Theme doesn't persist.**
`localStorage` must be available (it is disabled in some private-mode browsers); the site then falls back to your system preference each visit.

## Still stuck?

1. Reproduce locally: `npm run build && npm run verify` — most issues show here with precise messages.
2. Read the failing step's log in Actions; every check prints the exact file and reference.
3. Open an issue in the repository with the log excerpt.
