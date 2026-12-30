import { home, profile, site, href } from './site'
import type { CollectionEntry } from 'astro:content'
export const telegram = '@last_hope_2007'
export const contact = 'https://t.me/' + telegram.slice(1)
export const github = href(
  profile.social.find((s) => s.icon === 'github')?.url || 'https://github.com/lasthope2007',
)
export type Project = CollectionEntry<'projects'>['data']
export const languages = [undefined, 'en']
export const localized = (p: Project, en: boolean) => (en && p.en ? { ...p, ...p.en } : p)
export function locale(en: boolean) {
  const t = (fa: string, eng: string) => (en ? eng : fa)
  const lang = t('fa-IR', 'en')
  const link = (path = '') => href(t('', 'en/') + path)
  const date = (v: Date) => v.toLocaleDateString(lang, { dateStyle: 'long', timeZone: 'UTC' })
  const categories = {
    all: t('همه پروژه‌ها', 'All work'),
    web: t('وب‌سایت‌ها', 'Websites'),
    shop: t('فروشگاه‌ها', 'Stores'),
    app: t('اپلیکیشن‌ها', 'Apps'),
    menu: t('منوهای دیجیتال', 'Digital menus'),
  }
  return {
    t,
    lang,
    link,
    date,
    categories,
    name: t(profile.name, 'Abdullah Zare'),
    title: t(site.title, 'Abdullah Zare | Software developer'),
    desc: t(
      site.description,
      'Web and Android projects by Abdullah Zare, software developer and computer engineering student. Explore Z Scoreboard, Z-KHAT, websites and digital menus.',
    ),
    home: t(home.home, 'Home'),
    work: t(home.projects.label, 'Projects'),
    about: t(home.about.label, 'About'),
    contact: t(home.contact.label, 'Contact'),
    skip: t('رفتن به محتوای اصلی', 'Skip to content'),
    top: t('بازگشت به بالا', 'Back to top'),
    nav: t('فهرست اصلی', 'Main menu'),
    theme: t('پوستهٔ روشن', 'Light theme'),
    footer: t(site.footer, 'Computer engineering student and software developer'),
    hero: t(home.headline || profile.name, 'Abdullah Zare'),
    role: t(home.subtitle || profile.role, 'Digital designer & developer'),
    intro: t(
      home.intro,
      'I design and build websites and apps with a focus on simplicity, quality and the details that make them a pleasure to use.',
    ),
    primary: t(home.primary, 'Explore projects'),
    secondary: t(home.secondary, 'Get in touch'),
    sound: t('صدای اقیانوس', 'Ocean sound'),
    next: t('بخش بعدی', 'Next section'),
    feature: t('اپلیکیشن منتخب', 'Featured app'),
    more: t('معرفی و دانلود', 'Overview & downloads'),
    details: t('جزئیات پروژه', 'Project details'),
    selected: t(home.projects.title, 'Selected work'),
    live: t('نمایش زنده', 'Live preview'),
    source: t('کد در گیت‌هاب', 'Source on GitHub'),
    notes: t(home.posts.title, 'Field notes'),
    close: t('بستن', 'Close'),
    mobile: t('نمای موبایل', 'Mobile view'),
    desktop: t('نمای دسکتاپ', 'Desktop view'),
    banner: t('بنر رسمی برنامه', 'Official promotional artwork'),
    related: t('پروژهٔ بعدی', 'Next project'),
    skills: t(home.skills.title, 'Tools & technologies'),
    collab: t(home.contact.title, 'Let’s build something worthwhile.'),
    message: t(
      home.contact.description,
      'Message me on Telegram or send an email to discuss a project.',
    ),
    copy: t('کپی شناسهٔ تلگرام', 'Copy Telegram username'),
    done: t('شناسه کپی شد', 'Username copied'),
    failed: t('کپی نشد. شناسه را انتخاب کنید.', 'Copy failed. Select the username instead.'),
    download: t('دانلود برنامه', 'Download'),
    apk: t('دانلود نسخه اندروید (APK)', 'Download for Android (APK)'),
    aab: t('دانلود Android App Bundle (AAB)', 'Download Android App Bundle (AAB)'),
    apkText: t(
      'برای نصب مستقیم روی گوشی اندرویدی، فایل APK را بگیرید.',
      'Recommended for direct installation on an Android phone.',
    ),
    aabText: t(
      'این بسته برای انتشار در فروشگاه‌هایی مانند Google Play است و مستقیم روی گوشی نصب نمی‌شود.',
      'This bundle is for distribution through stores such as Google Play. It cannot be installed directly on a phone.',
    ),
    guide: t('راهنمای نصب روی اندروید', 'Install on Android'),
    steps: en
      ? [
          'Download the APK from the official release.',
          'Open the file. If prompted, allow installation for this source only, then tap Install. Revoke that permission afterwards.',
          'Open Z-Score and hold the phone horizontally.',
        ]
      : [
          'فایل APK را از انتشار رسمی بگیرید.',
          'فایل را باز کنید. اگر گوشی اجازه خواست، فقط به همین منبع اجازهٔ نصب بدهید و «نصب» را بزنید. پس از نصب، این مجوز را بردارید.',
          'برنامه را با نام Z-Score باز کنید و گوشی را افقی بگیرید.',
        ],
    changes: t('یادداشت انتشار', 'Release notes'),
    releaseNote: t(
      'نخستین انتشار رسمی اندروید با فایل‌های امضاشدهٔ APK و AAB. طبق یادداشت انتشار، امضاها و نصب روی اندروید بررسی شده‌اند.',
      'First official Android release with signed APK and AAB files. The release notes report verification of both signatures and an Android installation test.',
    ),
  }
}
