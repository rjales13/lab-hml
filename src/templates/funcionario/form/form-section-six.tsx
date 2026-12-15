import { ControlledText } from '@/components/controlled-text';
import { useTranslations } from 'next-intl';

export const SectionSix = () => {
  const t = useTranslations('fields');

  return (
    <>
      <ControlledText
        name="observacao"
        label={t('observation')}
        placeholder={t('example', { value: t('examples.employeeNote') })}
        className="h-30"
      />
    </>
  );
};
