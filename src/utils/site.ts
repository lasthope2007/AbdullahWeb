/**
 * Shared site utilities: base-path handling, localization helpers,
 * date formatting and reading-time calculation.
 */

export const LANGUAGES = { fa: 'فارسی', en: 'English' } as const;
export type Lang = keyof typeof LANGUAGES;
export const DEFAULT_LANG: Lang = 'fa';

/** Base path as configured in astro.config.mjs ("" for root, "/repo" for project sites). */
export const BASE = (import.meta.env.BASE_URL ?? '/').replace(/\/+$/, '');

const EXTERNAL_RE = /^(https?:)?\/\//i;
const SPECIAL_RE = /^(mailto:|tel:|data:|#)/i;

/** Prefix an internal path with the configured base path. External links pass through. */
export function withBase(path: string): string {
  if (!path) return BASE || '/';
  if (EXTERNAL_RE.test(path) || SPECIAL_RE.test(path)) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  const out = `${BASE}${p}`;
  return out || '/';
}

/** "/en" prefix aware localization of an internal path. `path` must start with "/". */
export function localizePath(path: string, lang: Lang): string {
  if (lang === DEFAULT_LANG) return withBase(path);
  const clean = path.startsWith('/en/') ? path : `/en${path.startsWith('/') ? path : `/${path}`}`;
  return withBase(clean);
}

/** Detect the language from a URL pathname (root = fa, "/en/..." = en). */
export function langFromUrl(url: URL | string): Lang {
  const p = typeof url === 'string' ? url : url.pathname;
  return p === '/en' || p.startsWith('/en/') ? 'en' : 'fa';
}

/** Mirror URL for the language switcher: "/en/projects/" <-> "/projects/". */
export function alternatePath(pathname: string, target: Lang): string {
  let p = typeof pathname === 'string' ? pathname : '/';
  if (BASE && p.startsWith(BASE)) p = p.slice(BASE.length) || '/';
  const stripped = p.startsWith('/en/') || p === '/en' ? p.slice(3) || '/' : p;
  return target === DEFAULT_LANG ? withBase(stripped) : withBase(`/en${stripped === '/' ? '/' : stripped}`);
}

const fmt: Record<Lang, Intl.DateTimeFormat> = {
  fa: new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' }),
  en: new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
};

/** Locale-aware long date (fa-IR renders the Solar Hijri calendar automatically). */
export function formatDate(date: Date | string, lang: Lang): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return '';
  return fmt[lang].format(d);
}

const WPM: Record<Lang, number> = { fa: 180, en: 210 };

/** Reading-time estimate in minutes (minimum 1). */
export function readingTime(text: string, lang: Lang): number {
  const words = (text || '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WPM[lang]));
}

/** Localized digit rendering (Persian digits for fa). */
export function num(n: number, lang: Lang): string {
  return n.toLocaleString(lang === 'fa' ? 'fa-IR' : 'en-US');
}

/** Safely stringify JSON-LD (escapes "<" to prevent script-tag breakout). */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
