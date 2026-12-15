---
slug: rtl-design-lessons
lang: en
title: "Five RTL design lessons I keep re-learning"
description: "Common RTL mistakes on Persian websites and their practical fixes using CSS logical properties — shadows, arrows, numerals and Latin code."
date: 2025-08-30
category: "Design"
tags: ["rtl", "css", "design"]
cover: /images/posts/rtl-design-lessons-cover.webp
featured: false
draft: false
---

If you have ever put a Persian interface under a magnifying glass, you know RTL is not just "flipping". These five lessons keep coming back on every new project.

## 1. Logical properties, not physical ones

Use `margin-inline-start` and `padding-inline-end` instead of `margin-left` and `padding-right`. One stylesheet then works for both directions and the list of `[dir=rtl]` overrides disappears.

## 2. Never lose direction of numbers and code

Version numbers, emails and code snippets must stay left-to-right, even in the middle of a Persian sentence. Two tiny CSS tools solve it:

```css
.ltr {
  direction: ltr;
  unicode-bidi: isolate;
}
```

```css
pre, code {
  direction: ltr;
  unicode-bidi: embed;
}
```

## 3. Arrow icons are mirrored

The "read more" arrow in Persian should point left, not right. If icons render through a component, add a `flip-in-rtl` prop and rotate with CSS. That small attention is the difference between "translated" and "native".

## 4. Shadows and gradients have direction

`box-shadow: -8px 0 0` and a gradient that lightens from the left do not move on their own in RTL. Gradients can use `to inline-end`, but shadows usually need one `[dir='rtl']` rule.

## 5. Fonts are half the personality

A good Persian font is not just "readable"; its heavier weights must be designed for large headlines. I work with Vazirmatn: 400 for body, 700 for emphasis and 800 for headlines. If you have a second language, pick a Latin face with a matching x-height so baselines do not wobble.

## Wrap-up

Correct RTL is an architectural decision, not a task for the end of the project. Write with logical properties from day one and second-language support becomes almost free.
