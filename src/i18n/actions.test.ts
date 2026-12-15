import { beforeEach, describe, expect, it, vi } from 'vitest';
import { setLocale, syncUserLocale } from './actions';

const { cookieStore, getSession, updateUser, revalidatePath } = vi.hoisted(
  () => ({
    cookieStore: { set: vi.fn(), get: vi.fn() },
    getSession: vi.fn(),
    updateUser: vi.fn(),
    revalidatePath: vi.fn(),
  })
);

vi.mock('next/headers', () => ({
  cookies: async () => cookieStore,
  headers: async () => new Headers(),
}));
vi.mock('next/cache', () => ({ revalidatePath }));
vi.mock('@/lib/auth', () => ({
  auth: { api: { getSession, updateUser } },
}));

describe('setLocale', () => {
  beforeEach(() => {
    getSession.mockResolvedValue(null);
  });

  it.each(['fr', '', undefined, 42])(
    'rejects the unsupported locale %s without touching cookie or user',
    async (value) => {
      const result = await setLocale(value);

      expect(result).toEqual({ ok: false, error: 'invalidLocale' });
      expect(cookieStore.set).not.toHaveBeenCalled();
      expect(updateUser).not.toHaveBeenCalled();
    }
  );

  it('stores the language in a cookie for visitors who are not signed in', async () => {
    const result = await setLocale('en');

    expect(result).toEqual({ ok: true });
    expect(cookieStore.set).toHaveBeenCalledWith(
      'NEXT_LOCALE',
      'en',
      expect.objectContaining({ path: '/' })
    );
    expect(updateUser).not.toHaveBeenCalled();
    expect(revalidatePath).toHaveBeenCalledWith('/', 'layout');
  });

  it('also saves the language on the signed-in user', async () => {
    getSession.mockResolvedValue({ user: { id: '1' } });

    await setLocale('de');

    expect(updateUser).toHaveBeenCalledWith(
      expect.objectContaining({ body: { locale: 'de' } })
    );
  });
});

describe('syncUserLocale', () => {
  it('does nothing without a session', async () => {
    getSession.mockResolvedValue(null);

    await syncUserLocale();

    expect(cookieStore.set).not.toHaveBeenCalled();
    expect(updateUser).not.toHaveBeenCalled();
  });

  it('applies the language saved on the user', async () => {
    getSession.mockResolvedValue({ user: { locale: 'de' } });
    cookieStore.get.mockReturnValue({ value: 'en' });

    await syncUserLocale();

    expect(cookieStore.set).toHaveBeenCalledWith(
      'NEXT_LOCALE',
      'de',
      expect.anything()
    );
    expect(updateUser).not.toHaveBeenCalled();
  });

  it('saves the current choice on a user who has none yet', async () => {
    getSession.mockResolvedValue({ user: { locale: null } });
    cookieStore.get.mockReturnValue({ value: 'en' });

    await syncUserLocale();

    expect(updateUser).toHaveBeenCalledWith(
      expect.objectContaining({ body: { locale: 'en' } })
    );
    expect(cookieStore.set).not.toHaveBeenCalled();
  });

  it('ignores an unsupported saved language and an unset cookie', async () => {
    getSession.mockResolvedValue({ user: { locale: 'fr' } });
    cookieStore.get.mockReturnValue(undefined);

    await syncUserLocale();

    expect(cookieStore.set).not.toHaveBeenCalled();
    expect(updateUser).not.toHaveBeenCalled();
  });
});
