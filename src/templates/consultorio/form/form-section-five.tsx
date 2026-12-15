import { ControlledInput } from '@/components/controlled-input';
import { UnControlledInput } from '@/components/uncontrolled-input';
import { useTranslations } from 'next-intl';

interface iSectionFiveProps {
  endereco: string;
  loading: boolean;
  onCepChange: (field: 'cep' | 'cep_entrega') => void;
}

export const SectionFive = ({
  endereco,
  loading,
  onCepChange,
}: iSectionFiveProps) => {
  const t = useTranslations('fields');

  return (
    <>
      <ControlledInput
        name="cep_entrega"
        label={t('cep')}
        placeholder={t('example', { value: '09078-580' })}
        className="h-12 px-5"
        mask="#####-###"
        onChange={() => onCepChange('cep_entrega')}
      />
      <UnControlledInput
        name="endereco_entrega"
        label={t('address')}
        placeholder={t('fillCepAddress')}
        className="h-12 px-5"
        disabled={true}
        value={endereco}
        loading={loading}
      />
      <ControlledInput
        name="numero_entrega"
        label={t('number')}
        placeholder={t('example', { value: '203' })}
        className="h-12 px-5"
      />
    </>
  );
};
