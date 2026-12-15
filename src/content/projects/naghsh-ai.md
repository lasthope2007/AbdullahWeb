---
slug: naghsh-ai
title:
  fa: "نقش — آزمایش هوش مصنوعی"
  en: "Naghsh — AI Experiment"
tagline:
  fa: "تولید طرح اولیه‌ی رابط کاربری با مدل‌های زبانی"
  en: "Generating first-draft UI concepts with language models"
summary:
  fa: "آزمایشی برای تولید ایده‌ی چیدمان و متن رابط کاربری فارسی با کمک مدل‌های زبانی و ارزیابی خروجی‌ها؛ نمونه‌ی محتوای آزمایشی."
  en: "An experiment on generating layout ideas and Persian UI copy with language models, plus evaluating the results — seeded experimental content."
overview:
  fa: >-
    نقش یک آزمایش شخصی است: می‌خواستم ببینم مدل‌های زبانی چقدر می‌توانند در مرحله‌ی ایده‌پردازی رابط کاربری کمک کنند — از پیشنهاد ساختار صفحه تا نوشتن متن دکمه‌های فارسی. این محتوا نمونه است و نتیجه‌های عددی در آن نمونه‌ای‌اند.
  en: >-
    Naghsh is a personal experiment: I wanted to see how much language models can help during the ideation phase of UI design — from suggesting page structure to writing Persian button copy. This entry is seeded demo content and any numbers are illustrative.
problem:
  fa: >-
    شروع طراحی از صفحه‌ی سفید کند است؛ به‌خصوص برای متن‌های رابط کاربری فارسی که ابزارهای عمومی معمولاً آن‌ها را به‌درستی نمی‌نویسند.
  en: >-
    Starting a design from a blank page is slow — especially for Persian UI copy, which generic tools rarely get right.
solution:
  fa: >-
    یک خط لوله‌ی ساده ساختم: پرامپت‌های ساختاریافته برای تولید چند گزینه‌ی چیدمان و متن، سپس فیلتر انسانی برای انتخاب و اصلاح. خروجی‌های قابل استفاده در یک جدول ارزیابی نمره‌دهی شدند تا الگوهای موفق پیدا شود.
  en: >-
    I built a simple pipeline: structured prompts that generate several layout and copy options, followed by a human filter for selection and refinement. Usable outputs were scored in an evaluation table to find repeating success patterns.
features:
  fa:
    - "پرامپت‌های ساختاریافته برای ایده‌پردازی UI"
    - "تولید متن دکمه‌ها و پیام‌های فارسی"
    - "جدول ارزیابی خروجی‌ها با معیارهای ثابت"
    - "خروجی آماده برای Figma"
  en:
    - "Structured prompts for UI ideation"
    - "Persian button and message copy generation"
    - "Evaluation table with fixed criteria"
    - "Figma-ready output"
architecture:
  fa: >-
    اسکریپت‌های آزمایش با Python نوشته شده‌اند، تعامل با مدل از طریق API انجام می‌شود و نتایج در فایل‌های JSON برای مقایسه ذخیره می‌شوند.
  en: >-
    Experiment scripts are written in Python, model interaction goes through an API, and results are stored as JSON files for comparison.
category: ai
status: beta
year: 2025
technologies: ["Python", "LLM APIs", "JSON", "Figma"]
cover: /images/projects/naghsh-ai-cover.webp
gallery:
  - /images/projects/naghsh-ai-1.webp
featured: false
demo: true
order: 6
---
