import { capitalize } from './capitalize';

/** Capitalized long month name (1 = January) for a BCP 47 locale tag. */
export const getMonthName = (month: number, locale: string) =>
  capitalize(
    new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC' }).format(
      new Date(Date.UTC(2000, month - 1, 1))
    )
  );
