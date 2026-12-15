import { ControlledInput } from '@/components/controlled-input';
import { useTranslations } from 'next-intl';

export const SectionOne = () => {
  const t = useTranslations('fields');

  return (
    <>
      <ControlledInput
        name="nome"
        label={t('name')}
        placeholder={t('example', { value: t('examples.specialty') })}
        className="h-12 px-5"
      />
    </>
  );
};
