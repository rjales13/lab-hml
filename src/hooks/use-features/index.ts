import { useMemo } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { homeFeature, itensFeatures } from '@/data/features';

/** Navigation features with translated titles, items sorted by the active locale. */
export function useFeatures() {
  const t = useTranslations('nav');
  const locale = useLocale();

  return useMemo(() => {
    const translate = (feature: (typeof itensFeatures)[number]) => ({
      ...feature,
      title: t(`${feature.key}.title`),
      description: t(`${feature.key}.description`),
    });

    return [
      ...homeFeature.map(translate),
      ...itensFeatures
        .map(translate)
        .sort((a, b) => a.title.localeCompare(b.title, locale)),
    ];
  }, [t, locale]);
}
