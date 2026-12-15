---
slug: rahavand-shop
title:
  fa: "راه‌وند شاپ"
  en: "Rahavand Shop"
tagline:
  fa: "پلتفرم فروشگاهی سریع برای فروشندگان ایرانی"
  en: "A fast storefront platform for Persian merchants"
summary:
  fa: "پلتفرم فروشگاه اینترنتی با تمرکز بر سرعت بارگذاری، تجربه‌ی خرید فارسی و پرداخت ساده؛ ساخته‌شده به‌عنوان نمونه‌ی نمایشی از یک معماری فروشگاهی مدرن."
  en: "An e-commerce platform focused on loading speed, a native Persian shopping experience and simple checkout — seeded as a showcase of a modern storefront architecture."
overview:
  fa: >-
    راه‌وند شاپ یک نمونه‌ی نمایشی از پلتفرم فروشگاهی است که برای فروشندگان کوچک و متوسط ایرانی طراحی شده. تمرکز اصلی روی سه چیز بوده: سرعت صفحات محصول، تجربه‌ی خرید راست‌به‌چپِ درست، و فرایند پرداخت کوتاه. این محتوا صرفاً برای نمایش قابلیت‌های سایت است و می‌توانید آن را از پنل Pages CMS حذف کنید.
  en: >-
    Rahavand Shop is a demonstration storefront designed for small and mid-size Persian merchants. The main focus is threefold: fast product pages, a correct right-to-left shopping experience and a short checkout. This entry is seeded demo content and can be removed from the Pages CMS panel.
problem:
  fa: >-
    بسیاری از فروشگاه‌های آماده، فارسی را به‌عنوان یک «زبان الحاقی» مدیریت می‌کنند؛ نتیجه این است که فونت‌ها، اعداد، مسیرهای ناوبری و حتی جهت اسلایدرها با تجربه‌ی مورد انتظار کاربر فارسی‌زبان تفاوت دارد. در کنار آن، صفحات محصول معمولاً سنگین‌اند و روی شبکه‌های موبایل کند بارگذاری می‌شوند.
  en: >-
    Most off-the-shelf storefronts treat Persian as a bolted-on language: fonts, numerals, navigation flow and even slider direction end up fighting the expectations of Persian-speaking users. Product pages also tend to be heavy and slow on mobile networks.
solution:
  fa: >-
    در این نمونه، رابط کاربری از روز اول راست‌به‌چپ طراحی شده و از ویژگی‌های منطقی CSS برای پشتیبانی هم‌زمان از فارسی و انگلیسی استفاده می‌کند. صفحات محصول به‌صورت ایستا تولید و در زمان ساخت بهینه می‌شوند و داده‌های پویا فقط در جایی بارگذاری می‌شود که واقعاً لازم است.
  en: >-
    In this showcase, the UI is designed right-to-left from day one and uses CSS logical properties so Persian and English share one stylesheet. Product pages are statically generated and optimized at build time, while dynamic data loads only where it is genuinely needed.
features:
  fa:
    - "صفحات محصول ایستا و فوق‌سریع با داده‌ی ساخت‌زمانی"
    - "پشتیبانی کامل RTL/LTR با یک استایل‌شیت مشترک"
    - "فرایند پرداخت سه‌مرحله‌ای با اعتبارسنجی سمت کاربر"
    - "جستجوی زنده‌ی محصولات با فیلتر دسته‌بندی"
    - "پنل فروشنده با گزارش‌های خلاصه"
  en:
    - "Static, ultra-fast product pages with build-time data"
    - "Full RTL/LTR support from a single shared stylesheet"
    - "Three-step checkout with client-side validation"
    - "Live product search with category filters"
    - "Merchant panel with summary reports"
architecture:
  fa: >-
    لایه‌ی نمایش با Astro تولید می‌شود و صفحات محصول در زمان ساخت رندر می‌شوند. یک لایه‌ی API با Node.js وظایف پویا مثل ثبت سفارش و جستجو را بر عهده دارد و PostgreSQL به‌عنوان بانک اطلاعاتی اصلی و Redis برای کش جستجو استفاده شده است. استقرار پیش‌فرض روی GitHub Pages برای بخش ایستا تنظیم شده است.
  en: >-
    The presentation layer is generated with Astro and product pages render at build time. A Node.js API layer handles dynamic tasks such as order placement and search, with PostgreSQL as the primary database and Redis caching search results. The default static deployment target is GitHub Pages.
category: web
status: released
year: 2024
technologies: ["Astro", "Node.js", "PostgreSQL", "Redis", "Tailwind CSS"]
cover: /images/projects/rahavand-shop-cover.webp
gallery:
  - /images/projects/rahavand-shop-1.webp
  - /images/projects/rahavand-shop-2.webp
featured: true
demo: true
order: 1
---
