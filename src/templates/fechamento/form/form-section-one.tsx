import { ControlledText } from '@/components/controlled-text';
import { useTranslations } from 'next-intl';

export const SectionOne = () => {
  const t = useTranslations('fields');

  return (
    <>
      <ControlledText
        name="observacao"
        label={t('observation')}
        placeholder={t('example', { value: t('examples.discountNote') })}
        className="h-30"
      />
    </>
  );
};
