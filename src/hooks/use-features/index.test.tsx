import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { testIntl } from '@/test/intl';
import { useFeatures } from './index';

describe('useFeatures', () => {
  it('keeps Home first and sorts the other features by their Portuguese titles', () => {
    const { result } = renderHook(() => useFeatures());

    const titles = result.current.map(({ title }) => title);
    expect(titles[0]).toBe('Home');
    expect(titles.slice(1)).toEqual([
      'Consultórios',
      'Dentistas',
      'Entradas',
      'Especialidades',
      'Fechamento',
      'Funcionários',
      'Funções',
      'Roteiros',
      'Secretárias',
      'Serviços',
    ]);
  });

  it.each([
    ['en', 'Home', 'Clinics'],
    ['de', 'Startseite', 'Aufträge'],
  ] as const)(
    'translates and re-sorts the titles in %s',
    (locale, home, first) => {
      testIntl.locale = locale;

      const { result } = renderHook(() => useFeatures());

      const titles = result.current.map(({ title }) => title);
      expect(titles[0]).toBe(home);
      expect(titles[1]).toBe(first);
      expect(titles.slice(1)).toEqual(
        [...titles.slice(1)].sort((a, b) => a.localeCompare(b, locale))
      );
    }
  );

  it('keeps links and the admin-only flag regardless of language', () => {
    testIntl.locale = 'de';

    const { result } = renderHook(() => useFeatures());

    const fechamento = result.current.find(({ key }) => key === 'fechamento');
    expect(fechamento).toMatchObject({ link: '/fechamento', adminOnly: true });
  });
});
