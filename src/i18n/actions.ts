'use server';

import { cookies, headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import { isLocale, LOCALE_COOKIE } from './config';

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

export type SetLocaleResult =
  | { ok: true }
  | { ok: false; error: 'invalidLocale' };

/**
 * Stores the chosen language in a cookie and, for a signed-in user, on the
 * user record so it follows them across devices.
 */
export async function setLocale(locale: unknown): Promise<SetLocaleResult> {
  if (!isLocale(locale)) {
    return { ok: false, error: 'invalidLocale' };
  }

  (await cookies()).set(LOCALE_COOKIE, locale, {
    path: '/',
    maxAge: ONE_YEAR_IN_SECONDS,
    sameSite: 'lax',
  });

  const requestHeaders = await headers();
  const session = await auth.api.getSession({ headers: requestHeaders });

  if (session) {
    await auth.api.updateUser({
      headers: requestHeaders,
      body: { locale },
    });
  }

  revalidatePath('/', 'layout');
  return { ok: true };
}

/**
 * Called after sign-in: a language saved on the user wins over the cookie
 * of the login page; otherwise the current choice is saved on the user.
 */
export async function syncUserLocale(): Promise<void> {
  const requestHeaders = await headers();
  const session = await auth.api.getSession({ headers: requestHeaders });
  if (!session) return;

  const cookieStore = await cookies();
  const saved = session.user.locale;

  if (isLocale(saved)) {
    cookieStore.set(LOCALE_COOKIE, saved, {
      path: '/',
      maxAge: ONE_YEAR_IN_SECONDS,
      sameSite: 'lax',
    });
    return;
  }

  const current = cookieStore.get(LOCALE_COOKIE)?.value;
  if (isLocale(current)) {
    await auth.api.updateUser({
      headers: requestHeaders,
      body: { locale: current },
    });
  }
}
