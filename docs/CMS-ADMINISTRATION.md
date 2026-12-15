# Pages CMS Administration Guide

Pages CMS ([pagescms.org](https://pagescms.org)) edits this site's content directly in the GitHub repository. There is no separate database and no fake dashboard — every save is a real Git commit, and the deploy workflow turns each commit into a live rebuild.

## How the loop works

```
You edit in Pages CMS → commit to GitHub → GitHub Actions runs `npm run build`
→ `npm run verify` checks the output → artifact deploys to GitHub Pages
```

Typical time from "Save" to live site: **1–3 minutes** (watch the **Actions** tab).

## Collections overview (13)

The file `.pages.yml` (validated by `npm run validate:cms`) defines everything the CMS shows:

| # | Collection label | Type | Backing file(s) | What you manage |
|---|------------------|------|-----------------|-----------------|
| 1 | Global Settings | single file | `src/data/settings.json` | site/owner names, **contact email**, GitHub URL, default theme, logo, default OG image |
| 2 | Homepage Content | single file | `src/data/homepage.json` | hero copy, CTA labels/links, hero terminal lines, all section headings |
| 3 | Projects | collection | `src/content/projects/*.md` | full portfolio entries |
| 4 | Applications | collection | `src/content/apps/*.md` | app showcase + download metadata |
| 5 | Skills & Technologies | single file | `src/data/skills.json` | skill groups, items and levels |
| 6 | Blog Articles (Persian) | collection | `src/content/posts/fa/*.md` | Persian articles (Markdown) |
| 7 | Blog Articles (English) | collection | `src/content/posts/en/*.md` | English articles (Markdown) |
| 8 | About Page | single file | `src/data/about.json` | intro, philosophy cards, interests, current focus |
| 9 | Professional Timeline | collection | `src/content/timeline/*.md` | journey entries |
| 10 | Navigation | single file | `src/data/navigation.json` | menu items (labels + paths) |
| 11 | Footer | single file | `src/data/footer.json` | tagline, copyright, demo notice, built-with |
| 12 | SEO Settings | single file | `src/data/seo.json` | default titles/descriptions/keywords per language |
| 13 | Release Notes | collection | `src/content/releases/*.md` | per-app version history |
| — | Media | media config | `public/uploads/` | image uploads (stored at `/uploads/...`) |

## Conventions to know

### Bilingual fields
Single-line and long-text fields are grouped as **fa / en** pairs (`localeString` / `localeText` components). Fill both sides; an empty side renders as an empty string on that language version.

### The `demo` flag
Every seeded entry has **Demonstration content = true**, which shows the visible "نمونه / Demo" badge on the site. When you turn a placeholder into real content, set it to **false**. Deleting seeded entries is safe — the site handles empty collections gracefully (empty states are built in).

### Slugs
- Slugs are URL identifiers: lowercase letters, numbers, dashes (`^[a-z0-9-]+$`).
- **Articles pair translations by sharing the same slug** across `posts-fa` and `posts-en`. If the slugs differ, the two pages simply exist independently (nothing breaks).
- Changing a slug changes the URL — old URLs will 404. Update links that point to it.

### Images
- `cover`, `icon`, `gallery`, `screenshots` fields open the media browser. Uploads land in `public/uploads/` and are referenced as `/uploads/<file>`.
- Prefer **WebP**, keep covers around 1200×750 and app icons square (≥512×512).
- Images inside article bodies: use the media browser and insert `/uploads/...` paths; the Markdown pipeline automatically prefixes the base path at build time.

### Dates
`date` fields are plain `YYYY-MM-DD`. The Persian UI renders them with the Solar Hijri calendar automatically (via `Intl`), so you always store Gregorian ISO dates.

## Global Settings — the two fields you must personalize

1. **Contact email** — currently a placeholder (`hello@abdullahzare.dev`). Replace it; it is the only contact method shown besides GitHub.
2. **GitHub profile URL** — points to `https://github.com/lasthope2007`. Change only if the account changes.

`siteUrl` is a fallback for canonical URLs; the deploy workflow passes the real `SITE_URL`, so you normally never touch it.

## Projects collection — field by field

| Field | Purpose |
|-------|---------|
| `slug` | URL segment (`/projects/<slug>/`) |
| `title`, `tagline`, `summary` | bilingual; `summary` doubles as the meta description |
| `overview`, `problem`, `solution`, `architecture` | bilingual case-study sections (blank lines separate paragraphs) |
| `features` | bilingual bullet lists |
| `category` | one of `web / mobile / desktop / backend / ai / tool / business` (drives the filter chips) |
| `status` | `released / in-development / beta / planned / archived` (drives the status dot) |
| `year` | display + sorting |
| `technologies` | string list; rendered as chips and used by search |
| `cover`, `gallery` | images |
| `demoUrl`, `repoUrl` | external links — **only real URLs you own**; empty = button hidden |
| `featured` | homepage slot (first 3 featured by `order`) |
| `demo` | the demo badge |
| `order` | listing priority (lower first) |

## Applications collection — field by field

| Field | Purpose |
|-------|---------|
| `name`, `slug` | display name / URL |
| `tagline`, `summary`, `description` | bilingual copy |
| `icon`, `screenshots` | square icon (≥512) + screenshots |
| `platforms` | multi-select: android / ios / windows / macos / linux / web (drives filters) |
| `status` | `active / beta / coming-soon / archived` |
| `version`, `releaseDate`, `fileSize` | spec list on the detail page |
| `installInstructions` | bilingual step-by-step guide |
| `downloadUrl` | **external link** (GitHub Releases asset). Empty ⇒ "Coming soon" button. Never a local file. |
| `sourceUrl` | optional repository link |
| `featured`, `demo`, `order` | homepage slot / badge / sorting |

Release notes live in the **Release Notes** collection: set `app` to the app's slug, add `version`, `date` and a list of `notes`; they render as the app's changelog automatically, newest first.

## Navigation & footer

Navigation items have a `path` (internal, starting with `/`; anchors like `/#contact` are fine — the `/en/` prefix is added automatically for the English site) and bilingual labels. The footer file is pure copy. Both are optional to touch.

## SEO Settings

Per-language default title, description and keywords. Individual pages override these with their own content (project summaries, article descriptions), so you usually set these once.

## Validating your changes

After saving in the CMS, watch the Actions run. If `npm run verify` fails, the run is marked red and the old site stays live — the pipeline never publishes a broken build. Locally you can reproduce everything with:

```bash
npm run validate:cms   # .pages.yml structure
npm run build          # content schema errors appear here
npm run verify         # links, assets, SEO files
```
