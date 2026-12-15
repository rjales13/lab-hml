import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { testIntl } from '@/test/intl';
import { LanguageSwitcher } from './language-switcher';

const { setLocale, toastError } = vi.hoisted(() => ({
  setLocale: vi.fn(),
  toastError: vi.fn(),
}));

vi.mock('@/i18n/actions', () => ({ setLocale }));
vi.mock('sonner', () => ({ toast: { error: toastError } }));

describe('LanguageSwitcher', () => {
  const reload = vi.fn();

  beforeEach(() => {
    vi.stubGlobal('location', { ...window.location, reload });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it('offers a flag for Portuguese, English and German with the active locale selected', () => {
    render(<LanguageSwitcher />);

    const select = screen.getByRole('combobox', { name: 'Idioma' });
    expect(select).toHaveValue('pt');
    expect(
      screen.getAllByRole('option').map((option) => option.textContent)
    ).toEqual(['🇧🇷', '🇬🇧', '🇩🇪']);
    expect(
      screen.getAllByRole('option').map((option) => option.ariaLabel)
    ).toEqual(['Português', 'English', 'Deutsch']);
  });

  it.each([
    ['pt', '🇧🇷'],
    ['en', '🇬🇧'],
    ['de', '🇩🇪'],
  ] as const)(
    'shows only the flag of the active language (%s)',
    (locale, flag) => {
      testIntl.locale = locale;
      render(<LanguageSwitcher />);

      expect(screen.getByRole('combobox')).toHaveDisplayValue(flag);
    }
  );

  it('saves the chosen language', async () => {
    setLocale.mockResolvedValue({ ok: true });
    render(<LanguageSwitcher />);

    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'de' } });

    await waitFor(() => expect(setLocale).toHaveBeenCalledWith('de'));
    expect(toastError).not.toHaveBeenCalled();
    await waitFor(() => expect(reload).toHaveBeenCalledTimes(1));
  });

  it('tells the user when the language could not be saved', async () => {
    setLocale.mockResolvedValue({ ok: false, error: 'invalidLocale' });
    render(<LanguageSwitcher />);

    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'en' } });

    await waitFor(() =>
      expect(toastError).toHaveBeenCalledWith(
        'Aconteceu um erro. Por favor tente novamente mais tarde.'
      )
    );
  });

  it('does not reload and warns the user when saving the language fails', async () => {
    setLocale.mockRejectedValue(new Error('network'));
    render(<LanguageSwitcher />);

    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'en' } });

    await waitFor(() => expect(toastError).toHaveBeenCalledTimes(1));
    expect(reload).not.toHaveBeenCalled();
    expect(screen.getByRole('combobox')).toBeEnabled();
  });
});
