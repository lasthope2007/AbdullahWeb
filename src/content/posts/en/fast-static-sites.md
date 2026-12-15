---
slug: fast-static-sites
lang: en
title: "Why static sites are winning the speed game again"
description: "A look at static architecture, its role in Core Web Vitals, and why Astro plus GitHub Pages is the right default for many projects."
date: 2025-11-18
category: "Web development"
tags: ["astro", "performance", "static-sites"]
cover: /images/posts/fast-static-sites-cover.webp
featured: true
draft: false
---

A few years ago "static site" meant a dry HTML page with no capabilities. Today a static architecture means something different: build-time rendering, structured data, thin interactive layers and automated deployment. The result is something users feel directly: speed.

## Speed is a default, not a feature

When a page is pre-built and served straight from a CDN, server response time practically disappears. That directly improves two Core Web Vitals: LCP (how fast the largest element paints) and CLS (layout shift). Static hosting alone does not fix CLS — you still must declare image and font dimensions — but it removes one variable from the equation.

## What cannot be static?

Anywhere per-user data is in play — payments, live search against a database, account panels — a purely static stack is not enough. But experience shows a large part of the web sits outside that circle: product pages, articles, documentation, portfolios and campaign landings.

## The practical recipe: Astro + GitHub Pages

The combination this site uses is simple:

1. **Content in the repository**: projects, apps and posts live in structured files next to the code. The Git repo is the database.
2. **Build-time rendering**: Astro generates every page at build; the output is HTML/CSS plus a few kilobytes of JavaScript.
3. **Automated deployment**: every push to the main branch runs GitHub Actions; the site is built, validated and published.

## Lessons from the road

- **An image without dimensions is a layout shift.** Always set `width` and `height`.
- **Take fonts seriously.** Vazirmatn with `font-display: swap` and preloading only the needed weights makes a tangible LCP difference.
- **Let JavaScript follow events.** If a widget is needed on one page, its script should load there and nowhere else.
- **The simplest tool wins.** Every dependency you remove is one security risk and a few dozen kilobytes gone.

Static architecture is not magic; it is a disciplined choice you grow into: more security, near-zero cost and pages that feel right on the very first open.
