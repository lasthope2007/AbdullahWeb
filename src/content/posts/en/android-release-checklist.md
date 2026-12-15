---
slug: android-release-checklist
lang: en
title: "An Android release checklist before pushing to GitHub Releases"
description: "From package signing and shrinking to release notes and the download page — a practical pre-release list for APKs."
date: 2025-03-12
category: "Mobile"
tags: ["android", "release", "github"]
cover: /images/posts/android-release-checklist-cover.webp
featured: false
draft: false
---

Shipping a new app version is exciting — and that is exactly why a small step is so easy to forget. This checklist lives next to my pipeline; maybe it helps you too.

## Before building the package

- Bump the **version code and version name**, then tag it in git.
- Write the **changelog** — the same text that becomes the release notes.
- If enabling **ProGuard and shrinking**, test the full app once; review keep rules for reflection-based classes.
- Check the **package size**; a sudden jump usually means a forgotten asset inside the APK.

## Build and sign

Sign the release bundle with the release key — never the debug key. Keys never live in the repository; in CI they come from GitHub secrets:

```yaml
- name: Build release APK
  env:
    SIGNING_KEY: ${{ secrets.SIGNING_KEY }}
  run: ./gradlew assembleRelease
```

## Publishing to GitHub Releases

1. Create a new Release with the same tag.
2. Attach the signed APK and copy its **permanent download link**.
3. Write release notes in both Persian and English; users deserve to know what changed.
4. Update the site's download page with the same link — in our architecture that is just a `downloadUrl` field in the CMS.

## After the release

- Try the download link on a real device, not only in a browser.
- If you have crash reporting, watch the first 48 hours.
- Start drafting notes for the next version on day one; your future self says thanks.

Releases are not routine, but with a checklist they become repeatable — and repeatability is what keeps quality stable.
