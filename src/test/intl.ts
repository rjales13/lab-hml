import type { Locale } from '@/i18n/config';

/**
 * Locale used by the `next-intl` mock in `vitest.setup.ts`. Tests change it
 * with `testIntl.locale = 'de'`; it is reset to Portuguese after each test.
 */
export const testIntl: { locale: Locale } = { locale: 'pt' };
