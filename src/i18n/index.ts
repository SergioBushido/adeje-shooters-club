import { es } from './es';
import { en } from './en';
import { nl } from './nl';
import { de } from './de';
import { ru } from './ru';
import { DEFAULT_LOCALE, isValidLocale, type Locale } from './config';
import type { Dictionary } from './types';

const dictionaries: Record<Locale, Dictionary> = {
  es,
  en,
  nl,
  de,
  ru,
};

export function getDictionary(lang: string | undefined): Dictionary {
  const valid: Locale = isValidLocale(lang) ? lang : DEFAULT_LOCALE;
  return dictionaries[valid];
}

export * from './config';
export type { Dictionary } from './types';
