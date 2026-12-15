# GitHub Pages Deployment Guide

The site ships with `.github/workflows/deploy.yml`, a two-job workflow (build → deploy) using the official Pages actions and least-privilege permissions.

## One-time setup

1. Push the repository to GitHub (branch `main`).
2. Repository **Settings → Pages → Build and deployment → Source**: choose **GitHub Actions**.
3. Done. Every push to `main` (or a manual **workflow_dispatch** run) now builds, verifies and deploys.

## User site vs project site

The workflow detects your repository name automatically:

| Repository name        | Published URL                          | BASE_PATH    |
| ---------------------- | -------------------------------------- | ------------ |
| `lasthope2007.github.io` | `https://lasthope2007.github.io/`      | `""`         |
| anything else           | `https://lasthope2007.github.io/<repo>/` | `/<repo>`  |

`astro.config.mjs` receives `SITE_URL` and `BASE_PATH` from the workflow, so canonical URLs, hreflang links, the sitemap, `robots.txt`, the manifest and every internal link are generated with the correct base — no manual edits needed.

### Manual override (optional)

Set **repository variables** (Settings → Secrets and variables → Actions → Variables):

- `SITE_URL` — e.g. `https://abdullahzare.dev`
- `BASE_PATH` — usually empty for custom domains

Leave them unset and the automatic detection applies.

## Custom domain

1. Add `public/CNAME` containing just your domain (e.g. `abdullahzare.dev`). Because it lives in `public/`, it lands in the deploy artifact root automatically.
2. Set the repository variable `SITE_URL=https://abdullahzare.dev`.
3. At your DNS provider create:
   - apex: `A` records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - or `www`: `CNAME` → `lasthope2007.github.io`
4. In Settings → Pages → Custom domain, enter the domain and enable **Enforce HTTPS** after the certificate is issued.

## Workflow internals

```yaml
permissions:
  contents: read      # checkout
  pages: write        # publish
  id-token: write     # OIDC for deploy-pages (no PAT needed)
concurrency:
  group: pages
  cancel-in-progress: false
```

Build job steps: checkout → Node 20 + npm cache → `npm ci` → compute `SITE_URL`/`BASE_PATH` → `npm run build` → **`npm run verify`** (fails the run on broken links/missing files) → upload artifact. Deploy job: `actions/deploy-pages@v4`.

Because verification gates the deployment, a broken edit from the CMS results in a **red Actions run while the previous site stays live**.

## Verifying a release

- The run must be green in the **Actions** tab.
- Open `https://<your-site>/sitemap-index.xml` and `/robots.txt`.
- Check one detail page's canonical URL and the `/en/` mirror.

## Local rehearsal of the same pipeline

```bash
SITE_URL=https://lasthope2007.github.io BASE_PATH=/my-repo npm run build
BASE_PATH=/my-repo npm run verify
npm run preview   # serves dist/ with the base path baked in
```

If your repository is a project site, always test with `BASE_PATH` set — asset URLs differ from the root-site build.
