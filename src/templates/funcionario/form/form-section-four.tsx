import { ControlledInput } from '@/components/controlled-input';
import { UnControlledInput } from '@/components/uncontrolled-input';
import { useTranslations } from 'next-intl';

interface iSectionFourProps {
  endereco: string;
  loading: boolean;
  onCepChange: () => void;
}

export const SectionFour = ({
  endereco,
  loading,
  onCepChange,
}: iSectionFourProps) => {
  const t = useTranslations('fields');

  return (
    <>
      <ControlledInput
        name="cep"
        label={t('cep')}
        placeholder={t('example', { value: '09078-580' })}
        className="h-12 px-5"
        mask="#####-###"
        onChange={onCepChange}
      />
      <UnControlledInput
        name="endereco"
        label={t('address')}
        placeholder={t('fillCepAddress')}
        className="h-12 px-5"
        value={endereco}
        disabled={true}
        loading={loading}
      />
      <ControlledInput
        name="numero"
        label={t('number')}
        placeholder={t('example', { value: '203' })}
        className="h-12 px-5"
      />
    </>
  );
};
