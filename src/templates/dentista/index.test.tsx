import { describe, expect, it } from 'vitest';
import { DentistaListTemplate } from './index';
import { testIntl } from '@/test/intl';

describe('DentistaListTemplate', () => {
  it('renders the list heading and provides a suspense boundary', () => {
    const template = DentistaListTemplate();

    expect(template).toMatchObject({
      props: {
        children: [
          {
            props: {
              title: 'Listagem de Dentistas',
              subtitle: 'Veja todos os dentistas cadastrados',
            },
          },
          {
            props: {
              children: {
                props: {
                  fallback: expect.anything(),
                },
              },
            },
          },
        ],
      },
    });
  });

  it.each([
    ['en', 'Dentists', 'See all registered dentists'],
    ['de', 'Zahnärzte', 'Alle erfassten Zahnärzte ansehen'],
  ] as const)('renders the list heading in %s', (locale, title, subtitle) => {
    testIntl.locale = locale;

    expect(DentistaListTemplate()).toMatchObject({
      props: { children: [{ props: { title, subtitle } }, expect.anything()] },
    });
  });
});
