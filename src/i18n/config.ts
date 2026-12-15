export const locales = ['pt', 'en', 'de'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'de';

export const LOCALE_COOKIE = 'NEXT_LOCALE';

export const localeLabels: Record<Locale, string> = {
  pt: 'Português',
  en: 'English',
  de: 'Deutsch',
};

/** Flag shown next to each language (decorative; the name is the accessible label). */
export const localeFlags: Record<Locale, string> = {
  pt: '🇧🇷',
  en: '🇬🇧',
  de: '🇩🇪',
};

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === 'string' && (locales as readonly string[]).includes(value)
  );
}

/** BCP 47 tags used for date and number formatting in each supported locale. */
export const intlLocales: Record<Locale, string> = {
  pt: 'pt-BR',
  en: 'en-GB',
  de: 'de-DE',
};
