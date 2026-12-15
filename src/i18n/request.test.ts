import { beforeEach, describe, expect, it, vi } from 'vitest';
import requestConfig from './request';

const { cookieStore } = vi.hoisted(() => ({ cookieStore: { get: vi.fn() } }));

vi.mock('next/headers', () => ({ cookies: async () => cookieStore }));
vi.mock('next-intl/server', () => ({
  getRequestConfig: (config: () => Promise<unknown>) => config,
}));

const resolve = async () => {
  const config: unknown = await (requestConfig as unknown as () => Promise<unknown>)();
  return config as { locale: string; messages: { header: { logout: string } } };
};

describe('request locale resolution', () => {
  beforeEach(() => {
    cookieStore.get.mockReset();
  });

  it.each([
    ['en', 'Log out'],
    ['de', 'Abmelden'],
    ['pt', 'Sair'],
  ])('uses the %s cookie and its messages', async (locale, logout) => {
    cookieStore.get.mockReturnValue({ value: locale });

    const config = await resolve();

    expect(config.locale).toBe(locale);
    expect(config.messages.header.logout).toBe(logout);
  });

  it.each([[undefined], [{ value: 'fr' }], [{ value: '' }]])(
    'falls back to German when the cookie is %j',
    async (cookie) => {
      cookieStore.get.mockReturnValue(cookie);

      const config = await resolve();

      expect(config.locale).toBe('de');
      expect(config.messages.header.logout).toBe('Abmelden');
    }
  );
});
