/**
 * Typed loaders for the CMS-managed JSON data files.
 * Files are imported at build time — the repository is the source of truth.
 */

import settingsJson from '../data/settings.json';
import seoJson from '../data/seo.json';
import navigationJson from '../data/navigation.json';
import footerJson from '../data/footer.json';
import homepageJson from '../data/homepage.json';
import aboutJson from '../data/about.json';
import skillsJson from '../data/skills.json';

export interface Locale {
  fa: string;
  en: string;
}
export interface LocaleList {
  fa: string[];
  en: string[];
}

export interface Settings {
  siteName: string;
  ownerName: Locale;
  role: Locale;
  email: string;
  emailNote?: string;
  githubUrl: string;
  siteUrl: string;
  logo: string;
  defaultOgImage: string;
  defaultTheme: 'dark' | 'light';
}

export interface SeoData {
  siteTitle: Locale;
  siteDescription: Locale;
  keywords: LocaleList;
  ogImage: string;
  author: string;
}

export interface NavItem {
  key: string;
  path: string;
  label: Locale;
}

export interface FooterData {
  tagline: Locale;
  copyright: Locale;
  demoNotice: Locale;
  builtWith: Locale;
}

export interface HomepageData {
  hero: {
    badge: Locale;
    title: Locale;
    accentLine: Locale;
    subtitle: Locale;
    primaryCta: { label: Locale; path: string };
    secondaryCta: { label: Locale; path: string };
  };
  terminalPreview: {
    title: string;
    lines: { cmd: string; out: Locale }[];
  };
  sections: Record<
    'projects' | 'apps' | 'stack' | 'about' | 'journey' | 'articles' | 'contact',
    { title: Locale; subtitle: Locale }
  >;
  viewAll: Locale;
}

export interface AboutData {
  intro: Locale;
  philosophy: { title: Locale; text: Locale }[];
  interests: LocaleList;
  currentFocus: Locale;
}

export interface SkillItem {
  name: string;
  level: 'expert' | 'advanced' | 'intermediate' | 'familiar';
}
export interface SkillGroup {
  key: string;
  name: Locale;
  description: Locale;
  items: SkillItem[];
}

export const settings = settingsJson as Settings;
export const seo = seoJson as SeoData;
export const navigation = navigationJson as { items: NavItem[] };
export const footerData = footerJson as FooterData;
export const homepage = homepageJson as unknown as HomepageData;
export const aboutData = aboutJson as unknown as AboutData;
export const skills = skillsJson as { groups: SkillGroup[] };

export const LEVEL_STEPS: Record<SkillItem['level'], number> = {
  expert: 4,
  advanced: 3,
  intermediate: 2,
  familiar: 1,
};
