/** Languages supported by the website content. */
export enum LanguageCode {
  Georgian = 'ka',
  English = 'en',
  Russian = 'ru',
}

export const SUPPORTED_LANGUAGES: readonly LanguageCode[] = Object.values(LanguageCode);
