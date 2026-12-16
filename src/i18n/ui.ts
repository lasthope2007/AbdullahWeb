/**
 * UI strings for the whole site. Persian (fa) is the primary/default language.
 * All strings are also reachable as plain JSON for client scripts via
 * `data-i18n` attributes and `window.__AZ_UI__` (injected in Base.astro).
 */

export const ui = {
  fa: {
    skip: 'پرش به محتوای اصلی',
    dir: 'rtl',
    langName: 'فارسی',
    otherLangName: 'English',
    switchLangAria: 'تغییر زبان به انگلیسی',
    menu: { open: 'باز کردن منو', close: 'بستن منو', aria: 'ناوبری اصلی' },
    theme: { toLight: 'تغییر به تم روشن', toDark: 'تغییر به تم تیره', aria: 'تغییر تم' },
    palette: {
      open: 'جستجو یا رفتن سریع (Ctrl + K)',
      placeholder: 'جستجوی پروژه‌ها، اپلیکیشن‌ها و مقالات…',
      title: 'پالت فرمان',
      close: 'بستن (Esc)',
      empty: 'نتیجه‌ای پیدا نشد. عبارت دیگری را امتحان کنید.',
      hintKeys: 'برای جابه‌جایی و انتخاب',
      groups: { nav: 'ناوبری', actions: 'عملیات', projects: 'پروژه‌ها', apps: 'اپلیکیشن‌ها', articles: 'مقالات' },
      actions: {
        terminal: 'باز کردن ترمینال تعاملی',
        theme: 'تغییر تم روشن/تیره',
        lang: 'رفتن به نسخه انگلیسی',
        top: 'بازگشت به بالای صفحه',
        home: 'رفتن به خانه',
        contact: 'رفتن به بخش تماس',
      },
    },
    terminal: {
      title: 'ترمینال تعاملی',
      subtitle: 'یک ترمینال امن و صرفاً اطلاعاتی — help را تایپ کنید',
      prompt: 'مهمان@zare:~$',
      hint: 'help',
      aria: 'ترمینال تعاملی سایت',
      output: {
        banner: 'ترمینال Abdullah Zare — برای فهرست فرمان‌ها «help» را بنویسید.',
        unknown: 'فرمان شناخته نشد. «help» را بنویسید.',
        help: 'فرمان‌های موجود: help، about، projects، apps، blog، skills، contact، github، theme [dark|light]، lang [fa|en]، goto <مسیر>، whoami، date، echo <متن>، history، clear، banner، az، exit',
        about: 'عبدالله زارع؛ مهندس نرم‌افزار با تمرکز بر ساخت تجربه‌های وب سریع، دقیق و قابل اعتماد.',
        projectsHint: 'پروژه‌ها را اینجا ببینید: ',
        appsHint: 'اپلیکیشن‌ها را اینجا ببینید: ',
        blogHint: 'مقالات را اینجا ببینید: ',
        skillsHint: 'مهارت‌ها را اینجا ببینید: ',
        contact: 'رایانامه و گیت‌هاب در صفحه اصلی (بخش تماس) در دسترس است.',
        themeSet: 'تم تغییر کرد به:',
        langSet: 'زبان تغییر کرد به:',
        gotoUsage: 'استفاده: goto /projects/',
        goto404: 'این مسیر داخلی پیدا نشد.',
        cleared: '',
        echoUsage: 'استفاده: echo <متن>',
        sudo: 'متاسفم، دسترسی root برای بازدیدکنندگان در دسترس نیست. اما استخدام هست. :)',
        historyEmpty: 'تاریخچه خالی است.',
        exitHint: 'برای بستن Esc را بزنید یا دکمه را کلیک کنید.',
        dateHeader: 'زمان سرور شما:',
      },
    },
    search: {
      projects: 'جستجو در پروژه‌ها…',
      apps: 'جستجو در اپلیکیشن‌ها…',
      articles: 'جستجو در مقالات…',
      clear: 'پاک کردن جستجو',
      empty: 'موردی مطابق جستجوی شما پیدا نشد.',
      resultsN: '{n} نتیجه',
    },
    filters: { all: 'همه', category: 'دسته‌بندی', status: 'وضعیت', platform: 'پلتفرم' },
    status: {
      released: 'منتشر شده',
      'in-development': 'در حال توسعه',
      beta: 'نسخه آزمایشی',
      planned: 'برنامه‌ریزی شده',
      archived: 'بایگانی شده',
      active: 'فعال',
      'coming-soon': 'به‌زودی',
    },
    category: {
      web: 'وب',
      software: 'اپلیکیشن و نرم‌افزار',
      ai: 'هوش مصنوعی و داده',
      tool: 'ابزار و کتابخانه',
      business: 'کسب‌وکار و محصول',
    },
    platform: {
      android: 'اندروید',
      ios: 'iOS',
      windows: 'ویندوز',
      macos: 'macOS',
      linux: 'لینوکس',
      web: 'وب',
    },
    timelineType: {
      education: 'تحصیلات',
      work: 'تجربه کاری',
      learning: 'یادگیری',
      milestone: 'نقطه عطف',
      'open-source': 'متن‌باز',
    },
    project: {
      demo: 'دمو زنده',
      source: 'کد منبع',
      overview: 'نمای کلی',
      problem: 'مسئله',
      solution: 'راه‌حل',
      features: 'ویژگی‌های کلیدی',
      architecture: 'معماری و فناوری',
      stack: 'پشته فناوری',
      gallery: 'گالری تصاویر',
      year: 'سال',
      status: 'وضعیت',
      category: 'دسته‌بندی',
      featured: 'پروژه برگزیده',
      all: 'همه پروژه‌ها',
      explore: 'مشاهده پروژه',
    },
    app: {
      download: 'دانلود',
      comingSoon: 'به‌زودی',
      version: 'نسخه',
      releasedOn: 'تاریخ انتشار',
      fileSize: 'حجم',
      platforms: 'پلتفرم‌ها',
      install: 'راهنمای نصب',
      changelog: 'تاریخچه تغییرات',
      source: 'کد منبع',
      noDownload: 'لینک دانلود پس از آماده‌سازی بسته در GitHub Releases فعال می‌شود.',
      all: 'همه اپلیکیشن‌ها',
      details: 'جزئیات اپلیکیشن',
      description: 'درباره این اپلیکیشن',
      notes: 'یادداشت‌های نسخه',
    },
    blog: {
      readingTime: '{n} دقیقه مطالعه',
      published: 'منتشر شده در',
      updated: 'به‌روزرسانی:',
      featured: 'مقاله برگزیده',
      all: 'همه مقالات',
      tags: 'برچسب‌ها',
      related: 'مطالب مرتبط وجود ندارد؛ همه مقالات را ببینید.',
      backTo: 'بازگشت به فهرست مقالات',
    },
    about: {
      title: 'درباره من',
      philosophy: 'فلسفه کاری',
      interests: 'علاقه‌مندی‌های فنی',
      focus: 'تمرکز فعلی',
      journey: 'مسیر حرفه‌ای و یادگیری',
      cta: 'بیایید درباره همکاری صحبت کنیم',
    },
    contact: {
      title: 'تماس',
      subtitle: 'سریع‌ترین راه‌های ارتباطی با من:',
      email: 'رایانامه',
      github: 'گیت‌هاب',
      copy: 'کپی نشانی رایانامه',
      copied: 'کپی شد',
      emailAria: 'ارسال رایانامه',
      githubAria: 'مشاهده پروفایل گیت‌هاب (باز شدن در تب جدید)',
    },
    footer: {
      tagline: 'پلتفرم شخصی دیجیتال؛ ساخته‌شده با Astro، Pages CMS و وسواس روی جزئیات.',
      nav: 'پیوندهای سایت',
      contact: 'ارتباط',
      copyright: 'تمام حقوق محفوظ است.',
      demoNotice: 'محتوای دارای نشان «نمونه» صرفاً برای نمایش قابلیت‌های سایت است و از طریق Pages CMS قابل حذف است.',
      lang: 'زبان',
    },
    a11y: {
      breadcrumb: 'مسیر صفحه',
      backToTop: 'بازگشت به بالای صفحه',
      primary: 'محتوای اصلی',
      carousel: 'گالری',
      language: 'انتخاب زبان',
      terminalOpen: 'باز کردن ترمینال تعاملی',
      paletteOpen: 'باز کردن پالت فرمان',
    },
    common: {
      demo: 'نمونه',
      viewAll: 'مشاهده همه',
      readMore: 'ادامه مطلب',
      learnMore: 'بیشتر بدانید',
      new: 'جدید',
      loading: 'در حال بارگذاری…',
      external: 'پیوند بیرونی (در تب جدید باز می‌شود)',
      scroll: 'برای دیدن ادامه اسکرول کنید',
    },
    notFound: {
      code: '۴۰۴',
      title: 'صفحه موردنظر پیدا نشد',
      text: 'ممکن است نشانی تغییر کرده باشد یا صفحه حذف شده باشد. از پالت فرمان (Ctrl + K) برای جستجو استفاده کنید یا به خانه بازگردید.',
      home: 'بازگشت به خانه',
      projects: 'مشاهده پروژه‌ها',
    },
    easterEgg: {
      konami: 'حالت توسعه‌دهنده فعال شد — تبریک، راز را پیدا کردید!',
      logo: 'همین‌طور کلیک کنید؛ اما این آخرین راز نیست.',
    },
  },

  en: {
    skip: 'Skip to main content',
    dir: 'ltr',
    langName: 'English',
    otherLangName: 'فارسی',
    switchLangAria: 'Switch language to Persian',
    menu: { open: 'Open menu', close: 'Close menu', aria: 'Primary navigation' },
    theme: { toLight: 'Switch to light theme', toDark: 'Switch to dark theme', aria: 'Toggle theme' },
    palette: {
      open: 'Search or quick jump (Ctrl + K)',
      placeholder: 'Search projects, apps and articles…',
      title: 'Command palette',
      close: 'Close (Esc)',
      empty: 'No results found. Try a different query.',
      hintKeys: 'to navigate and select',
      groups: { nav: 'Navigation', actions: 'Actions', projects: 'Projects', apps: 'Apps', articles: 'Articles' },
      actions: {
        terminal: 'Open the interactive terminal',
        theme: 'Toggle dark/light theme',
        lang: 'Switch to the Persian version',
        top: 'Back to top',
        home: 'Go home',
        contact: 'Go to contact section',
      },
    },
    terminal: {
      title: 'Interactive terminal',
      subtitle: 'A safe, informational terminal — type help',
      prompt: 'visitor@az:~$',
      hint: 'help',
      aria: 'Site interactive terminal',
      output: {
        banner: 'Abdullah Zare terminal — type "help" to list commands.',
        unknown: 'Unknown command. Type "help".',
        help: 'Available commands: help, about, projects, apps, blog, skills, contact, github, theme [dark|light], lang [fa|en], goto <path>, whoami, date, echo <text>, history, clear, banner, az, exit',
        about: 'Abdullah Zare — software engineer focused on fast, precise and reliable web experiences.',
        projectsHint: 'Browse projects here: ',
        appsHint: 'Browse apps here: ',
        blogHint: 'Read the journal here: ',
        skillsHint: 'See the technology stack here: ',
        contact: 'Email and GitHub are available in the contact section of the homepage.',
        themeSet: 'Theme switched to:',
        langSet: 'Language switched to:',
        gotoUsage: 'Usage: goto /projects/',
        goto404: 'That internal path was not found.',
        cleared: '',
        echoUsage: 'Usage: echo <text>',
        sudo: 'Sorry, root access is not available to visitors. Hiring is, though. :)',
        historyEmpty: 'History is empty.',
        exitHint: 'Press Esc or click the close button to exit.',
        dateHeader: 'Your local time:',
      },
    },
    search: {
      projects: 'Search projects…',
      apps: 'Search apps…',
      articles: 'Search articles…',
      clear: 'Clear search',
      empty: 'Nothing matched your search.',
      resultsN: '{n} results',
    },
    filters: { all: 'All', category: 'Category', status: 'Status', platform: 'Platform' },
    status: {
      released: 'Released',
      'in-development': 'In development',
      beta: 'Beta',
      planned: 'Planned',
      archived: 'Archived',
      active: 'Active',
      'coming-soon': 'Coming soon',
    },
    category: {
      web: 'Web',
      software: 'Apps & Software',
      ai: 'AI & Data',
      tool: 'Tools & Libraries',
      business: 'Business & Products',
    },
    platform: {
      android: 'Android',
      ios: 'iOS',
      windows: 'Windows',
      macos: 'macOS',
      linux: 'Linux',
      web: 'Web',
    },
    timelineType: {
      education: 'Education',
      work: 'Work',
      learning: 'Learning',
      milestone: 'Milestone',
      'open-source': 'Open source',
    },
    project: {
      demo: 'Live demo',
      source: 'Source code',
      overview: 'Overview',
      problem: 'Problem',
      solution: 'Solution',
      features: 'Key features',
      architecture: 'Architecture & technology',
      stack: 'Technology stack',
      gallery: 'Gallery',
      year: 'Year',
      status: 'Status',
      category: 'Category',
      featured: 'Featured project',
      all: 'All projects',
      explore: 'View project',
    },
    app: {
      download: 'Download',
      comingSoon: 'Coming soon',
      version: 'Version',
      releasedOn: 'Released on',
      fileSize: 'Size',
      platforms: 'Platforms',
      install: 'Installation guide',
      changelog: 'Release notes',
      source: 'Source code',
      noDownload: 'The download link will be activated via GitHub Releases once the package is published.',
      all: 'All apps',
      details: 'App details',
      description: 'About this app',
      notes: 'Release notes',
    },
    blog: {
      readingTime: '{n} min read',
      published: 'Published on',
      updated: 'Updated:',
      featured: 'Featured article',
      all: 'All articles',
      tags: 'Tags',
      related: 'No related posts yet; browse all articles.',
      backTo: 'Back to all articles',
    },
    about: {
      title: 'About me',
      philosophy: 'Working philosophy',
      interests: 'Technical interests',
      focus: 'Current focus',
      journey: 'Professional & learning journey',
      cta: "Let's talk about working together",
    },
    contact: {
      title: 'Contact',
      subtitle: 'The fastest ways to reach me:',
      email: 'Email',
      github: 'GitHub',
      copy: 'Copy email address',
      copied: 'Copied',
      emailAria: 'Send an email',
      githubAria: 'View GitHub profile (opens in a new tab)',
    },
    footer: {
      tagline: 'Personal digital platform — built with Astro, Pages CMS and an obsession with detail.',
      nav: 'Site links',
      contact: 'Connect',
      copyright: 'All rights reserved.',
      demoNotice: 'Items marked "Demo" are seeded demonstration content and can be removed via Pages CMS.',
      lang: 'Language',
    },
    a11y: {
      breadcrumb: 'Breadcrumb',
      backToTop: 'Back to top',
      primary: 'Main content',
      carousel: 'Gallery',
      language: 'Language selection',
      terminalOpen: 'Open the interactive terminal',
      paletteOpen: 'Open the command palette',
    },
    common: {
      demo: 'Demo',
      viewAll: 'View all',
      readMore: 'Read more',
      learnMore: 'Learn more',
      new: 'New',
      loading: 'Loading…',
      external: 'External link (opens in a new tab)',
      scroll: 'Scroll to explore',
    },
    notFound: {
      code: '404',
      title: 'Page not found',
      text: 'The address may have changed or the page may have been removed. Use the command palette (Ctrl + K) to search, or head back home.',
      home: 'Back home',
      projects: 'Browse projects',
    },
    easterEgg: {
      konami: 'Developer mode unlocked — congrats, you found the secret!',
      logo: 'Keep clicking… but that is not the last secret.',
    },
  },
} as const;

export type UI = typeof ui.fa;
export type UIKey = keyof UI;

/** Lookup a nested key ("palette.title") with fa fallback. */
export function t(lang: 'fa' | 'en', key: string): string {
  const parts = key.split('.');
  let node: unknown = ui[lang];
  for (const part of parts) {
    if (node && typeof node === 'object' && part in (node as Record<string, unknown>)) {
      node = (node as Record<string, unknown>)[part];
    } else {
      let fallback: unknown = ui.fa;
      for (const p of parts) {
        if (fallback && typeof fallback === 'object' && p in (fallback as Record<string, unknown>)) {
          fallback = (fallback as Record<string, unknown>)[p];
        } else return key;
      }
      return typeof fallback === 'string' ? fallback : key;
    }
  }
  return typeof node === 'string' ? node : key;
}

/** Resolve a nested group ("palette", "project.features") to its object node. */
export function group(lang: 'fa' | 'en', key: string): any {
  const parts = key.split('.');
  let node: unknown = ui[lang];
  for (const part of parts) {
    if (node && typeof node === 'object' && part in (node as Record<string, unknown>)) {
      node = (node as Record<string, unknown>)[part];
    } else {
      return {};
    }
  }
  return node;
}
