import { ControlledInput } from '@/components/controlled-input';
import { useTranslations } from 'next-intl';

export const SectionThree = () => {
  const t = useTranslations('fields');

  return (
    <>
      <ControlledInput
        name="data_nascimento"
        label={t('birthDate')}
        placeholder={t('example', { value: '01/01/1990' })}
        className="h-12 px-5"
        mask="##/##/####"
      />
      <ControlledInput
        name="data_admissao"
        label={t('admissionDate')}
        placeholder={t('example', { value: '01/01/2020' })}
        className="h-12 px-5"
        mask="##/##/####"
      />
      <ControlledInput
        name="data_recisao"
        label={t('terminationDate')}
        placeholder={t('example', { value: '01/01/2025' })}
        className="h-12 px-5"
        mask="##/##/####"
      />
    </>
  );
};
