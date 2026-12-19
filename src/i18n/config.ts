export const LOCALES = ['es', 'en', 'nl', 'de', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'es';

export const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

export interface LocaleMeta {
  code: Locale;
  shortLabel: string;
  nativeName: string;
  hreflang: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  es: { code: 'es', shortLabel: 'ES', nativeName: 'Español', hreflang: 'es-ES' },
  en: { code: 'en', shortLabel: 'EN', nativeName: 'English', hreflang: 'en-GB' },
  nl: { code: 'nl', shortLabel: 'NL', nativeName: 'Nederlands', hreflang: 'nl-NL' },
  de: { code: 'de', shortLabel: 'DE', nativeName: 'Deutsch', hreflang: 'de-DE' },
  ru: { code: 'ru', shortLabel: 'RU', nativeName: 'Русский', hreflang: 'ru-RU' },
};

export function isValidLocale(value: string | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

export function getLocaleStaticPaths() {
  return LOCALES.map((lang) => ({ params: { lang } }));
}

export function localizedPath(lang: Locale, slug = ''): string {
  const clean = slug.replace(/^\/+|\/+$/g, '');
  return clean ? `${BASE_PREFIX}/${lang}/${clean}/` : `${BASE_PREFIX}/${lang}/`;
}

export function assetPath(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  return `${BASE_PREFIX}/${clean}`;
}
