# GitHub Authorization & CMS Access Control

Pages CMS talks to GitHub on your behalf. Nothing about the authorization lives in this repository — there are **no tokens, no secrets and no admin endpoints** anywhere in the code or the built site. Access control is entirely GitHub's job.

## Connecting the repository to Pages CMS

1. Go to [pagescms.org](https://pagescms.org) and click **Open the CMS** / **Sign in with GitHub**.
2. GitHub's OAuth screen asks for permission to read/write your repositories. The token stays with Pages CMS and GitHub — it is never embedded in this website.
3. Install the Pages CMS **GitHub App** when prompted and grant it access **only to the repository that hosts this site** (you can limit the scope — recommended).
4. Back on pagescms.org, pick the repository. The CMS reads `.pages.yml` at the root and renders the 13 collections described in the administration guide.

## Who can edit? (keeping the CMS private to you)

- Anyone who can **push commits** to the repository can edit content through Pages CMS — that is, users with **write** access (collaborators) or organization **maintainer/admin** roles.
- The built website is fully public and static; it never exposes admin functionality. There is no login screen in the frontend by design.
- To restrict editing to your account only: simply do not invite collaborators (Settings → Collaborators), or set the organization repo to be maintained by you alone.
- To grant a content editor access without code rights: add them as a collaborator with write access — they can edit content via Pages CMS but every change is visible and revertible in the Git history.
- If you ever want to revoke the CMS entirely: Settings → Applications → remove the Pages CMS GitHub App installation.

## What the CMS can and cannot do

Can: create/edit/delete content files listed in `.pages.yml`, upload images to `public/uploads/`, commit changes, read the repository structure.

Cannot: modify the workflow files, deploy outside the normal pipeline, read secrets, or touch anything not declared in `.pages.yml`. Workflow changes still require a Git push through normal GitHub permissions.

## Secrets policy for this project

- No environment variable or secret is needed to build the site — it is fully static.
- The deploy workflow uses GitHub's OIDC (`id-token: write`) instead of personal access tokens.
- If you later add an external service (form provider, analytics), configure it as a **repository variable/secret** and reference it in code via `import.meta.env` at build time — never hard-code values. `.env` files are git-ignored; `.env.example` documents the safe shape.

## Verifying the setup worked

1. On pagescms.org, open the repository — you should see **Global Settings, Homepage Content, Projects, Applications, Skills & Technologies, Blog Articles (Persian/English), About Page, Professional Timeline, Navigation, Footer, SEO Settings, Release Notes** in the sidebar.
2. Edit something small (e.g. the footer tagline) and save — a commit appears in the repo's history authored by Pages CMS.
3. Watch the **Actions** tab: the deploy workflow runs and the site updates.
