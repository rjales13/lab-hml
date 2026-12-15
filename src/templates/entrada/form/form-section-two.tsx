import { ControlledText } from '@/components/controlled-text';
import { useTranslations } from 'next-intl';

export const SectionTwo = () => {
  const t = useTranslations('fields');

  return (
    <>
      <ControlledText
        name="observacao"
        label={t('observation')}
        placeholder={t('example', { value: t('examples.intakeNote') })}
        className="h-40 px-5"
      />
    </>
  );
};
