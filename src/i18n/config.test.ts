import { describe, expect, it } from 'vitest';
import { defaultLocale, isLocale, locales } from './config';

describe('isLocale', () => {
  it.each(locales)('accepts the supported locale %s', locale => {
    expect(isLocale(locale)).toBe(true);
  });

  it.each(['fr', 'pt-BR', '', undefined, null, 42])(
    'rejects unsupported value %s',
    value => {
      expect(isLocale(value)).toBe(false);
    },
  );

  it('uses a supported locale as the default', () => {
    expect(isLocale(defaultLocale)).toBe(true);
  });
});
