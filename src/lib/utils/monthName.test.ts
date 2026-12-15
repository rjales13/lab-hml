import { describe, expect, it } from 'vitest';
import { getMonthName } from './monthName';

describe('getMonthName', () => {
  it.each([
    ['pt-BR', 1, 'Janeiro'],
    ['pt-BR', 3, 'Março'],
    ['en-GB', 3, 'March'],
    ['de-DE', 3, 'März'],
    ['de-DE', 12, 'Dezember'],
  ])('names month %s/%i as %s', (locale, month, expected) => {
    expect(getMonthName(month, locale)).toBe(expected);
  });
});
