# Content Editing Guide

Everything below can be done from the Pages CMS panel without touching source code. For collection/field reference see [`CMS-ADMINISTRATION.md`](CMS-ADMINISTRATION.md).

## Projects

### Add a project
1. **Projects → New project**.
2. Fill the bilingual fields (fa / en). At minimum: slug, title, tagline, summary, category, status, year.
3. Add a cover (≈1200×750 WebP) and optionally gallery shots.
4. Set `demo` **off** if this is real content (the "نمونه / Demo" badge disappears).
5. Set `featured` on if it should appear on the homepage (first three featured entries by `order` win).
6. Save → the pipeline builds and deploys.

The detail page renders automatically: `/projects/<slug>/` and `/en/projects/<slug>/`, with breadcrumbs, JSON-LD and social meta derived from your fields.

### Edit or remove
Edit any field and save; to remove, use the CMS delete action on the entry. Removal also removes the detail pages on the next build.

### Case-study sections
`overview`, `problem`, `solution`, `architecture` accept multi-paragraph text — separate paragraphs with a blank line. Only non-empty sections render on the page, so you can skip any of them.

## Applications

### Add an app
1. **Applications → New application**; fill name, slug, bilingual copy, icon (square ≥512), platforms, version, release date, size.
2. **Downloads:** publish the actual APK/binary with **GitHub Releases** (see [`APP-DOWNLOAD-MANAGEMENT.md`](APP-DOWNLOAD-MANAGEMENT.md)), then paste the asset URL into `downloadUrl`. Until then, leave it empty — the site shows a "به‌زودی / Coming soon" button and an explanatory note.
3. Add `screenshots`; write the bilingual `installInstructions`.
4. Create matching entries in **Release Notes** (`app` = the app's slug) to build the changelog.

## Blog articles (bilingual)

Articles are one Markdown file per language. To publish a bilingual post:

1. In **Blog Articles (Persian)** create an entry; slug e.g. `my-post`; write the body with the rich-text editor (Markdown).
2. In **Blog Articles (English)** create an entry with the **same slug** `my-post`.
3. Use the same `cover` image on both, but localize `title`, `description`, `category` and `tags`.
4. `draft: true` hides a post from every listing and from the search index — perfect for unfinished work.
5. `featured: true` (or simply being the newest) puts a post in the homepage journal section and the top slot of the blog index.

Reading time is computed automatically from the body. Dates render in the Solar Hijri calendar on the Persian site.

## Images

- Upload through any image field or the **Media** section. Files land in `public/uploads/`.
- For site artwork (covers, icons) prefer WebP; screenshots 1280×800, covers 1200×750, icons square.
- The original logo lives at `public/assets/brand/logo.png`. The header/footer marks and favicons are derived from that same artwork — replacing the logo file changes the brand everywhere; keep the proportions square and the composition intact.

## Homepage copy & navigation

- **Homepage Content** controls the hero (badge, name, accent line, subtitle, two CTA buttons), the decorative terminal lines and every section heading — in both languages.
- **Navigation** edits menu items. Internal paths start with `/`; the English site gets the `/en/` prefix automatically. Use `/#contact` for an anchor link.

## Timeline

Each entry has a free-form `when` (e.g. `2025`, `۱۴۰۳`, `Summer 2024`), bilingual title/description, a type chip (education/work/learning/milestone/open-source) and an `order` number for chronological sorting.

## Deleting demo content

Every seeded entry shows **Demonstration content = true**. You can either:
- delete the entries, or
- keep them as templates and flip `demo` off as you replace the copy with real content.

The site never assumes any minimum amount of content: empty listings render friendly empty states, and the build stays green.

## After editing: what to expect

Save → CMS commits → Actions runs `build` + `verify` → Pages redeploys. If the run is red, the previous site remains live and the failing check message tells you what to fix (usually a broken external URL pattern or a slug rule).
