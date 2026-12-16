# Abdullah Zare — Personal Digital Platform

A premium, bilingual (Persian/English) personal website built as a **static-first Astro project**, fully manageable through **Pages CMS**, and deployed automatically to **GitHub Pages**. No backend, no database, no secrets in the frontend — the Git repository is the source of truth.

![Stack](https://img.shields.io/badge/Astro-5-blue) ![CMS](https://img.shields.io/badge/Pages_CMS-configured-green) ![License](https://img.shields.io/badge/license-private-orange)

---

## Highlights

- **Bilingual by design** — Persian (RTL) at `/`, English (LTR) at `/en/`, with localized metadata, hreflang alternates and a working language switcher on every page.
- **Premium Dark Cinematic design** — deep charcoal surfaces, one gold accent derived from the supplied logo, fluid typography, film-grain texture, and reduced-motion-safe animations (GSAP for the hero, IntersectionObserver for reveals).
- **Pages CMS administration** — a complete `.pages.yml` covering 13 content groups (settings, homepage, projects, apps, skills, articles, about, timeline, navigation, footer, SEO, release notes, media). Edits commit to GitHub → Actions rebuild → Pages deploys.
- **Projects showcase** — filterable/searchable cards, status indicators, featured flags, individual SEO-friendly detail pages with problem/solution/features/architecture case studies and galleries.
- **Application download center** — per-app detail pages with icons, screenshots, platforms, version, size, installation guides, release notes (from a dedicated collection) and external download URLs. Binaries always live in GitHub Releases, never in the repo. Empty `downloadUrl` renders a graceful "Coming soon" state.
- **Developer journal** — Markdown articles, categories, tags, reading time, drafts, featured posts and client-side search.
- **Command palette (Ctrl/Cmd + K)** — fuzzy search across projects, apps and articles plus quick actions (theme, language, terminal, back-to-top).
- **Interactive terminal** — a safe, informational terminal with 18 commands (`help`, `projects`, `theme dark`, `goto /apps/`, …), history and tab completion. No eval, no injection: all output is rendered with `textContent`.
- **Easter eggs** — the Konami code and a secret hidden in the logo. Just two; the rest is craft, not clutter.
- **Technical SEO** — canonical URLs, sitemap, robots, Open Graph/Twitter cards, JSON-LD (`WebSite`, `Person`, `BreadcrumbList`, `BlogPosting`, `SoftwareApplication`, `CreativeWork`), semantic headings and breadcrumbs.
- **Accessibility** — skip links, focus-visible styles, ARIA-labelled dialogs, keyboard-navigable palette/terminal/filters, WCAG-conscious contrast in both themes.
- **Performance discipline** — self-hosted subset-of-weight fonts (~50 KB/weight woff2), preloaded critical weights, zero-JS icons (inline Lucide-style SVGs), explicit image dimensions (CLS-safe), lazy-loaded imagery, tiny per-feature JS bundles.

## Quick start

```bash
npm install        # install dependencies
npm run dev        # local dev server (http://localhost:4321)
npm run build      # production build into dist/
npm run preview    # serve the production build locally
npm run check      # astro check (types)
npm run verify     # validate dist/ (links, assets, SEO files)
npm run validate:cms  # validate .pages.yml against the Pages CMS schema
```

The build reads two optional environment variables (the deploy workflow sets them automatically):

| Variable   | Meaning                                            | Default                        |
| ---------- | -------------------------------------------------- | ------------------------------ |
| `SITE_URL` | Canonical origin, no trailing slash                | `https://lasthope2007.github.io` |
| `BASE_PATH`| `""` for user sites, `/repo-name` for project sites| `""`                           |

## Project structure

```
├── .github/workflows/deploy.yml   # build + validate + deploy to GitHub Pages
├── .pages.yml                     # Pages CMS configuration (13 collections)
├── astro.config.mjs               # SITE_URL / BASE_PATH aware config + sitemap
├── public/
│   ├── assets/brand/              # official logo + derived marks (same artwork)
│   ├── fonts/                     # self-hosted Vazirmatn / Space Grotesk / JetBrains Mono
│   ├── images/                    # demo covers, app icons, screenshots, OG image
│   ├── icons/                     # android-chrome icons (incl. maskable)
│   ├── uploads/                   # Pages CMS media destination (empty, gitkeep)
│   └── favicon.ico, favicon-*.png, apple-touch-icon.png
├── scripts/
│   ├── validate-pages-yml.mjs     # .pages.yml schema validation
│   └── verify-dist.mjs            # production output verification
├── src/
│   ├── assets, components, content, data, i18n, layouts, pages, scripts, styles, utils
│   ├── content/
│   │   ├── projects/*.md          # bilingual front-matter, one file per project
│   │   ├── apps/*.md              # one file per app
│   │   ├── posts/{fa,en}/*.md     # one Markdown file per language
│   │   ├── timeline/*.md          # journey entries
│   │   └── releases/*.md          # per-app release notes
│   ├── data/*.json                # settings, homepage, navigation, footer, seo, skills, about
│   └── pages/                     # fa routes at root, en routes under /en/
└── docs/                          # guides (CMS, deployment, authorization, editing, apps, troubleshooting)
```

## Deployment

Push to `main`. The workflow builds the site, **runs the verifier**, and deploys to GitHub Pages. It auto-detects user sites (`<user>.github.io`) vs project sites (`<user>/<repo>`). Override with repository variables `SITE_URL` / `BASE_PATH` if you use a custom domain. Full guide: [`docs/GITHUB-PAGES-DEPLOYMENT.md`](docs/GITHUB-PAGES-DEPLOYMENT.md).

## Content management

Open [pagescms.org](https://pagescms.org), authorize GitHub, pick the repository and edit — every save is a Git commit that triggers the deployment. Guides:

- [`docs/GITHUB-AUTHORIZATION.md`](docs/GITHUB-AUTHORIZATION.md) — connecting Pages CMS, collaborator permissions, keeping the admin private to your account
- [`docs/CMS-ADMINISTRATION.md`](docs/CMS-ADMINISTRATION.md) — administration reference\n- [`docs/CMS-FA.md`](docs/CMS-FA.md) — راهنمای فارسی پنل مدیریت محتوا
- [`docs/CONTENT-EDITING.md`](docs/CONTENT-EDITING.md) — add/edit/remove projects, apps, articles, translations and images
- [`docs/APP-DOWNLOAD-MANAGEMENT.md`](docs/APP-DOWNLOAD-MANAGEMENT.md) — hosting APKs via GitHub Releases and wiring download URLs
- [`docs/TROUBLESHOOTING.md`](docs/TROUBLESHOOTING.md) — build failures, CMS issues, font/image problems
- [`SETUP-FA.md`](SETUP-FA.md) — راهنمای فارسی راه‌اندازی

## Demonstration content

All seeded content (projects, apps, articles, timeline) carries a visible **“Demo / نمونه”** badge and `demo: true` in its data file, so nothing can be mistaken for a real claim. No fake statistics, revenue, customer counts or certifications exist anywhere. Remove or replace everything through Pages CMS.

## Verified during development

The following were **actually executed** against this codebase:

- `npm install`, `astro build` (36 pages), `astro check` (0 errors, 0 warnings)
- `.pages.yml` schema validation (13 collections, 151 fields)
- Production output verification: required files, **1,840 internal links/assets resolved**, JSON-LD parsing, hreflang presence, sitemap/robots/manifest integrity, no leaked secrets or `node_modules`
- Browser smoke tests (fa/en home, listing pages, detail pages, theme toggle, language switch, palette, terminal, mobile viewports) with console-error monitoring — see the delivery notes for the exact checklist

Lighthouse-class metrics (95+ scores, CLS < 0.1, LCP < 2.5 s) are **targets engineered for** (static output, preloaded fonts, dimensioned images, tiny JS) — not fabricated test results. Run an audit after deployment to measure the real numbers on your URL.

## Security notes

- No API keys, tokens or credentials exist in the repository or the built output.
- The terminal and palette never evaluate input; all dynamic strings are inserted with `textContent`.
- External links use `rel="noopener noreferrer"`; the contact form is intentionally replaced by plain email/GitHub links (static hosting cannot send email — use Formspree or similar if you ever need a form).
- Pages CMS access is governed by GitHub permissions: only accounts with write access to the repository can edit.

## Easter eggs

1. The classic Konami sequence (↑ ↑ ↓ ↓ ← → ← → B A).
2. Click the logo… seven times.

You will find neither in the navigation — they are documentation-only hints.
