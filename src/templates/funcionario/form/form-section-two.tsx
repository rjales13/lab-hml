import { ControlledInput } from '@/components/controlled-input';
import { useTranslations } from 'next-intl';

export const SectionTwo = () => {
  const t = useTranslations('fields');

  return (
    <>
      <ControlledInput
        name="rg"
        label={t('rg')}
        placeholder={t('example', { value: '123456789' })}
        className="h-12 px-5"
      />
      <ControlledInput
        name="cpf"
        label={t('cpf')}
        placeholder={t('example', { value: '123.456.789-00' })}
        className="h-12 px-5"
        mask="###.###.###-##"
      />
    </>
  );
};
