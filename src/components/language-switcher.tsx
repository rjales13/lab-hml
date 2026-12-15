'use client';

import { useId, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { setLocale } from '@/i18n/actions';
import { isLocale, localeFlags, localeLabels, locales } from '@/i18n/config';

export const LanguageSwitcher = () => {
  const t = useTranslations('header');
  const tErrors = useTranslations('errors');
  const locale = useLocale();
  const selectId = useId();
  const [isPending, setIsPending] = useState(false);

  const handleChange = async (event: React.ChangeEvent<HTMLSelectElement>) => {
    const next = event.target.value;
    if (!isLocale(next)) return;

    setIsPending(true);
    try {
      const result = await setLocale(next);
      if (result.ok) {
        // A full reload applies the new language to every cached page; a soft
        // refresh raced with in-flight prefetches and sometimes kept the old one.
        window.location.reload();
      } else {
        toast.error(tErrors('genericError'));
      }
    } catch {
      toast.error(tErrors('genericError'));
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="flex items-center gap-1 text-sm text-blue-950">
      <label htmlFor={selectId} className="sr-only">
        {t('language')}
      </label>
      <select
        id={selectId}
        value={locale}
        onChange={handleChange}
        disabled={isPending}
        className="cursor-pointer rounded-md bg-transparent px-1 py-1 text-2xl leading-none focus-visible:ring-2 focus-visible:ring-blue-800 focus-visible:outline-none"
      >
        {locales.map((item) => (
          <option key={item} value={item} aria-label={localeLabels[item]}>
            {localeFlags[item]}
          </option>
        ))}
      </select>
    </div>
  );
};
