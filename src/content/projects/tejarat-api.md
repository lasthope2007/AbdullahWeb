---
slug: tejarat-api
title:
  fa: "سرویس بک‌اند تجارت"
  en: "Tejarat Backend Service"
tagline:
  fa: "API سفارش‌گذاری با اطمینان‌پذیری بالا"
  en: "An order API designed for high confidence"
summary:
  fa: "سرویس بک‌اند سفارش‌گذاری با صف پیام، ثبت یکپارچه و مستندسازی OpenAPI؛ نمونه‌ی نمایشی از یک معماری بک‌اند."
  en: "An ordering backend with a message queue, transactional writes and OpenAPI docs — a demonstration backend architecture."
overview:
  fa: >-
    این نمونه، یک سرویس بک‌اند برای ثبت و پیگیری سفارش را نشان می‌دهد: اعتبارسنجی ورودی، ثبت یکپارچه‌ی سفارش، رویدادهای دامنه برای سرویس‌های دیگر و مستندسازی خودکار. همه‌ی اعداد و جزئیات کسب‌وکار در این توضیحات نمونه‌ای‌اند.
  en: >-
    This showcase describes an ordering backend: input validation, transactional order writes, domain events for other services and automatic documentation. All business specifics here are illustrative.
problem:
  fa: >-
    سرویس‌های سفارش‌گذاری اغلب در پیک بار دچار تکرار ثبت یا گم‌شدن رویداد می‌شوند؛ بدون صف پیام و ثبت یکپارچه، اطمینان‌پذیری پایین می‌آید.
  en: >-
    Ordering services commonly duplicate writes or drop events under load; without a message queue and transactional storage, reliability collapses exactly when it matters.
solution:
  fa: >-
    ثبت سفارش در یک تراکنش بانکی انجام می‌شود و رویداد دامنه پس از تأیید تراکنش در صف قرار می‌گیرد. مصرف‌کننده‌ها idempotent‌اند و تلاش مجدد خودکار برای پیام‌های ناموفق وجود دارد. قرارداد API با OpenAPI مستند و با تست قرارداد پوشش داده شده است.
  en: >-
    Orders are written in a single database transaction and the domain event is queued right after commit. Consumers are idempotent and failed messages go through automatic retries. The API contract is documented with OpenAPI and covered by contract tests.
features:
  fa:
    - "ثبت یکپارچه‌ی سفارش با رویداد دامنه"
    - "صف پیام با تلاش مجدد خودکار"
    - "مستندسازی OpenAPI و تست قرارداد"
    - "مانیتورینگ متریک‌ها با Prometheus"
    - "کنتینرهای Docker آماده‌ی استقرار"
  en:
    - "Transactional order writes with domain events"
    - "Message queue with automatic retries"
    - "OpenAPI documentation and contract tests"
    - "Prometheus metrics monitoring"
    - "Deployment-ready Docker containers"
architecture:
  fa: >-
    سرویس با Node.js و Fastify نوشته شده، PostgreSQL بانک اصلی است و Redis به‌عنوان صف سبک استفاده می‌شود. برای بار سنگین، جداسازی خواندن/نوشتن پیش‌بینی شده است.
  en: >-
    The service is written in Node.js with Fastify, PostgreSQL is the primary store and Redis acts as a lightweight queue. Read/write separation is planned for heavy load.
category: backend
status: released
year: 2024
technologies: ["Node.js", "Fastify", "PostgreSQL", "Redis", "Docker"]
cover: /images/projects/tejarat-api-cover.webp
gallery:
  - /images/projects/tejarat-api-1.webp
featured: false
demo: true
order: 5
---
