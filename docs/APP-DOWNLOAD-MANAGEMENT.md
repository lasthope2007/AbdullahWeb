# Application Download Management

The Apps section is a download center — but the **binaries never live in this repository**. GitHub Pages serves files, it does not manage releases; hosting APKs in the repo would bloat Git history and leak build artifacts into version control. The correct home for binaries is **GitHub Releases** (or any external storage you trust).

## Recommended flow: GitHub Releases

1. Build a signed release APK locally or in CI (`./gradlew assembleRelease`).
2. In your app's GitHub repository (e.g. `lasthope2007/chista-notes`), create a **Release** tagged `v1.2.0`.
3. Attach the APK to the release. GitHub gives it a permanent URL like:
   `https://github.com/<user>/<repo>/releases/download/v1.2.0/app-release.apk`
4. In this website's CMS, open the app entry in **Applications** and paste that URL into **`downloadUrl`**.
5. Add the version notes to the **Release Notes** collection (`app` = the app's slug) — they render as the changelog on the app page.

## What each field drives on the site

| Field | Where it appears |
|-------|------------------|
| `icon` | cards + detail header |
| `screenshots` | detail gallery |
| `platforms` | chips, filter row, spec list |
| `version` | card chip + spec list |
| `releaseDate` | spec list (localized calendar) |
| `fileSize` | card chip + spec list |
| `downloadUrl` | primary download button (empty ⇒ "Coming soon") |
| `sourceUrl` | source-code button |
| `installInstructions` | highlighted installation box |
| Release Notes entries | changelog list, newest first |

## Multiple platforms

`platforms` is a multi-select (android, ios, windows, macos, linux, web). The download model is one external link per app entry; if you distribute per-platform binaries, either:
- create one app entry per platform build (clear and filter-friendly), or
- point `downloadUrl` at the GitHub **Releases page** rather than a single asset and explain the options in `installInstructions`.

## Update a version

1. Ship the new binary as a new GitHub Release (`v1.3.0`).
2. In CMS: bump `version` (+ `releaseDate`, `fileSize`), update `downloadUrl` to the new asset.
3. Add a Release Notes entry for the new version.
4. Save. The site rebuilds; the card chip, spec list and changelog all update.

## Never do this

- Never upload `.apk`/`.exe`/`.dmg` binaries into this website repository (via CMS uploads or Git).
- Never invent download URLs — an empty `downloadUrl` renders an honest "Coming soon" state; a dead link does not.
- Never sign releases with your debug key, and never commit signing keys. Keep them in GitHub Secrets for CI builds.

## Android installation notes (for your `installInstructions` copy)

A solid default Persian/English guide ships with the seeded app entries: download the APK → allow "Install unknown apps" for your browser/file manager → open and confirm → to update, install over the old version (data preserved). Adjust it per app if you distribute through Play Store too.
