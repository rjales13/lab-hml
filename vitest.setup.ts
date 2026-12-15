import { afterEach, vi } from 'vitest';
import type { useTranslations } from 'next-intl';
import '@testing-library/jest-dom/vitest';
import { testIntl } from './src/test/intl';

type Namespace = Parameters<typeof useTranslations>[0];

afterEach(() => {
  testIntl.locale = 'pt';
});

// next-intl is an external boundary: tests render real copy from
// messages/<locale>.json (Portuguese unless `testIntl.locale` is changed)
// without needing a request context or provider.
async function createTestTranslator(namespace?: Namespace) {
  const { createTranslator } = await import('use-intl/core');
  const { locale } = testIntl;
  const { default: messages } = await import(`./messages/${locale}.json`);
  return createTranslator({ locale, messages, namespace });
}

vi.mock('next-intl', async () => {
  const { createTranslator } = await import('use-intl/core');
  const { default: pt } = await import('./messages/pt.json');
  const { default: en } = await import('./messages/en.json');
  const { default: de } = await import('./messages/de.json');
  const catalogs = { pt, en, de };

  return {
    useTranslations: (namespace?: Namespace) =>
      createTranslator({
        locale: testIntl.locale,
        messages: catalogs[testIntl.locale],
        namespace,
      }),
    useLocale: () => testIntl.locale,
    NextIntlClientProvider: ({ children }: { children: React.ReactNode }) =>
      children,
  };
});

vi.mock('next-intl/server', () => ({
  getTranslations: (namespace?: Namespace) => createTestTranslator(namespace),
  getLocale: async () => testIntl.locale,
}));
