---
slug: az-lint
title:
  fa: "AZ Lint"
  en: "AZ Lint"
tagline:
  fa: "ابزار خط‌سنجی سبک برای متن‌های فارسی پروژه"
  en: "A lightweight linter for Persian text in codebases"
summary:
  fa: "ابزار خط‌فرمانی برای بررسی قواعد نوشتاری فارسی در کد و محتوا: نیم‌فاصله، علائم سجاوندی و اعداد؛ نمونه‌ی نمایشی از یک ابزار توسعه‌دهنده."
  en: "A command-line tool that checks Persian typography rules in code and content: half-spaces, punctuation and numerals — a demonstration developer utility."
overview:
  fa: >-
    AZ Lint یک ابزار خط فرمان نمایشی است که فایل‌های متنی پروژه را برای اشکالات رایج نوشتاری فارسی بررسی می‌کند: جدا شدن «می» از فعل، استفاده از فاصله به‌جای نیم‌فاصله، علائم انگلیسی در متن فارسی و اعداد لاتین درون جمله‌های فارسی. این محتوا نمونه است.
  en: >-
    AZ Lint is a demonstration CLI that scans text files for common Persian typography issues: detached "می" prefixes, spaces instead of half-spaces (ZWNJ), English punctuation inside Persian sentences and Latin digits inside Persian prose. This entry is seeded demo content.
problem:
  fa: >-
    کیفیت نوشتاری فارسی در رابط کاربری نرم‌افزارها اغلب نادیده گرفته می‌شود؛ نیم‌فاصله‌های از دست رفته و علائم ناهماهنگ ظاهر محصول را ارزان می‌کنند و بررسی دستی آن‌ها زمان‌بر است.
  en: >-
    Persian typography quality is often ignored in software UIs; missing half-spaces and inconsistent punctuation make a product feel cheap, and manual review is slow.
solution:
  fa: >-
    ابزار با یک مجموعه‌ی قواعد قابل توسعه این موارد را به‌صورت خودکار پیدا می‌کند، برای هر مورد پیشنهاد اصلاح می‌دهد و به‌صورت گزینه‌ای فایل‌ها را اصلاح می‌کند. قواعد با تست واحد پوشش داده شده‌اند.
  en: >-
    The tool finds these issues with an extensible rule set, suggests a fix for each finding and can optionally rewrite the files. Every rule is covered by unit tests.
features:
  fa:
    - "بیش از ۲۰ قاعده‌ی نوشتاری فارسی"
    - "حالت اصلاح خودکار با پیش‌نمایش تغییرات"
    - "ادغام آسان با CI و pre-commit"
    - "خروجی JSON برای ابزارهای دیگر"
  en:
    - "20+ Persian typography rules"
    - "Auto-fix mode with change preview"
    - "Easy CI and pre-commit integration"
    - "JSON output for downstream tooling"
architecture:
  fa: >-
    ابزار با Node.js و TypeScript نوشته شده و بدون هیچ وابستگی سنگین کار می‌کند. قواعد به‌صورت افزونه‌ای تعریف می‌شوند تا افزودن قاعده‌ی جدید فقط یک تابع باشد.
  en: >-
    The tool is written in TypeScript on Node.js with no heavy dependencies. Rules are pluggable — adding one is just a new function.
category: tool
status: released
year: 2023
technologies: ["TypeScript", "Node.js", "Vitest"]
cover: /images/projects/az-lint-cover.webp
gallery:
  - /images/projects/az-lint-1.webp
featured: false
demo: true
order: 3
---
