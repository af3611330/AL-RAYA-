export const locales = ['en', 'ar'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const dir = (l: Locale) => (l === 'ar' ? 'rtl' : 'ltr');

/** Prefix a path with the locale ("/" stays "/" for en, becomes "/ar" for ar). */
export function localePath(path: string, l: Locale): string {
  const clean = '/' + path.replace(/^\/+|\/+$/g, '');
  if (l === defaultLocale) return clean;
  return clean === '/' ? '/ar' : `/ar${clean}`;
}

/** Normalise build-time paths ("/ar.html", "/x/index.html", "/x/") to "/ar", "/x", "/x". */
export function normalize(pathname: string): string {
  const p = pathname.replace(/\/index\.html$/, '').replace(/\.html$/, '').replace(/\/+$/, '');
  return p === '' ? '/' : p;
}

export function localeFromPath(pathname: string): Locale {
  const p = normalize(pathname);
  return p === '/ar' || p.startsWith('/ar/') ? 'ar' : 'en';
}

export function stripLocale(pathname: string): string {
  return normalize(pathname).replace(/^\/ar(?=\/|$)/, '') || '/';
}

/** Equivalent URL in the other language; falls back to that language's homepage if no translation exists. */
export function switchPath(pathname: string, target: Locale, existing: Set<string>): string {
  const neutral = stripLocale(pathname);
  return existing.has(neutral) ? localePath(neutral, target) : localePath('/', target);
}
