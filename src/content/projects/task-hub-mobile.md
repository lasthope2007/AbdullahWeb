---
slug: task-hub-mobile
title:
  fa: "تسک‌هاب موبایل"
  en: "TaskHub Mobile"
tagline:
  fa: "اپلیکیشن مدیریت کارها با حالت آفلاین کامل"
  en: "A task manager with true offline-first behaviour"
summary:
  fa: "اپلیکیشن موبایل مدیریت کارها با همگام‌سازی هوشمند و پشتیبانی کامل از فارسی؛ نمونه‌ی نمایشی از یک معماری offline-first روی اندروید."
  en: "A mobile task manager with smart syncing and full Persian support — a demonstration of an offline-first architecture on Android."
overview:
  fa: >-
    تسک‌هاب یک نمونه‌ی نمایشی از اپلیکیشن موبایل مدیریت کارهاست. کاربر می‌تواند بدون اینترنت کارها را ثبت و ویرایش کند و به محض اتصال، تغییرات با یک صف همگام‌سازی مبتنی بر ترتیب اجرا همگام می‌شود. این محتوا نمونه است و از طریق Pages CMS قابل حذف است.
  en: >-
    TaskHub is a demonstration task manager for mobile. Users can create and edit tasks offline, and as soon as a connection is available, changes sync through an ordered outbox queue. This entry is seeded demo content and can be removed via Pages CMS.
problem:
  fa: >-
    اپلیکیشن‌های مدیریت کار معمولاً بدون اینترنت عملاً بی‌استفاده‌اند یا با برخوردن اتصال، تغییرات را به‌هم می‌ریزند. کاربری که مدت‌ها در شبکه‌ی ضعیف کار می‌کند به‌خصوص به حالت آفلاین قابل اتکا نیاز دارد.
  en: >-
    Task managers usually become useless without a connection, or worse, they mangle changes when the network returns. Users who spend hours on weak networks need an offline mode they can genuinely rely on.
solution:
  fa: >-
    همه‌ی داده‌ها ابتدا در بانک اطلاعاتی محلی نوشته می‌شوند و یک صف رویداد ترتیب عملیات را حفظ می‌کند. همگام‌سازی تدریجی و قابل توقف است و تعارض‌ها با قاعده‌ی «آخرین ویرایش کاربر برنده است» حل می‌شوند. رابط کاربری با طراحی متریال و فونت وزیرمتن ساخته شده است.
  en: >-
    All data is written to the local database first, and an event queue preserves the order of operations. Sync is incremental and resumable; conflicts resolve with a last-user-edit-wins rule. The UI uses Material design with the Vazirmatn font for Persian text.
features:
  fa:
    - "کارکرد کامل آفلاین با صف همگام‌سازی"
    - "یادآورها و اعلان‌های محلی"
    - "دسته‌بندی کارها با برچسب و رنگ"
    - "ابزارک صفحه‌ی اصلی اندروید"
    - "پشتیبانی کامل از فارسی و چیدمان راست‌به‌چپ"
  en:
    - "Full offline mode with a sync outbox"
    - "Local reminders and notifications"
    - "Task categorization with labels and colors"
    - "Android home-screen widget"
    - "Complete Persian support with RTL layout"
architecture:
  fa: >-
    اپلیکیشن با Kotlin و Jetpack Compose ساخته شده، داده‌ها با Room ذخیره می‌شوند و لایه‌ی شبکه با Retrofit و WorkManager برای همگام‌سازی پس‌زمینه‌ای پیاده شده است. توزیع بسته از طریق GitHub Releases انجام می‌شود.
  en: >-
    The app is built with Kotlin and Jetpack Compose, stores data in Room, and uses Retrofit plus WorkManager for background sync. Distribution happens through GitHub Releases.
category: mobile
status: in-development
year: 2025
technologies: ["Kotlin", "Jetpack Compose", "Room", "WorkManager", "Retrofit"]
cover: /images/projects/task-hub-mobile-cover.webp
gallery:
  - /images/projects/task-hub-mobile-1.webp
  - /images/projects/task-hub-mobile-2.webp
featured: true
demo: true
order: 2
---
