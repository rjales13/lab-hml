import { ControlledInput } from '@/components/controlled-input';
import { useTranslations } from 'next-intl';

export const SectionOne = () => {
  const t = useTranslations('fields');

  return (
    <>
      <ControlledInput
        name="nome"
        label={t('name')}
        placeholder={t('example', { value: 'Alberto Silva' })}
        className="h-12 px-5"
      />
      <ControlledInput
        name="email"
        label={t('email')}
        placeholder={t('example', { value: 'albertosilva@gmail.com' })}
        className="h-12 px-5"
      />
    </>
  );
};
