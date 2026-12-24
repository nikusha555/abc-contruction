export type LanguageCode = 'ka' | 'en' | 'ru';

export interface LanguageOption {
  code: LanguageCode;
  /** Native name, e.g. "ქართული". */
  name: string;
  /** Compact label for the header switcher. */
  short: string;
  /** Open Graph locale. */
  locale: string;
}

export const LANGUAGES: readonly LanguageOption[] = [
  { code: 'ka', name: 'ქართული', short: 'ქარ', locale: 'ka_GE' },
  { code: 'en', name: 'English', short: 'ENG', locale: 'en_US' },
  { code: 'ru', name: 'Русский', short: 'РУС', locale: 'ru_RU' },
];

export const DEFAULT_LANGUAGE: LanguageCode = 'ka';
export const LANGUAGE_COOKIE = 'abc_lang';

export function isLanguageCode(value: unknown): value is LanguageCode {
  return LANGUAGES.some((language) => language.code === value);
}
