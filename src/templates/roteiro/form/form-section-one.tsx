import { ControlledInput } from '@/components/controlled-input';
import { useTranslations } from 'next-intl';

export const SectionOne = () => {
  const t = useTranslations('fields');

  return (
    <>
      <ControlledInput
        name="data"
        label={t('date')}
        placeholder={t('example', { value: '01/01/2026' })}
        className="h-12 px-5"
        type="date"
      />
    </>
  );
};
