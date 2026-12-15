import { ControlledInput } from '@/components/controlled-input';
import { useTranslations } from 'next-intl';

export const SectionTwo = () => {
  const t = useTranslations('fields');

  return (
    <>
      <ControlledInput
        name="cro"
        label={t('cro')}
        placeholder={t('example', { value: '20987266' })}
        className="h-12 px-5"
      />
      <ControlledInput
        name="email"
        label={t('email')}
        placeholder={t('example', { value: 'marcelo@gmail.com' })}
        className="h-12 px-5"
      />
    </>
  );
};
