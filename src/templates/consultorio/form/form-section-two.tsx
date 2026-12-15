import { ControlledInput } from '@/components/controlled-input';
import { ControlledSelect } from '@/components/controlled-select';
import { UnControlledInput } from '@/components/uncontrolled-input';
import { useTranslations } from 'next-intl';

interface iSectionTwoProps {
  endereco: string;
  loading: boolean;
  onCepChange: (field: 'cep' | 'cep_entrega') => void;
}

export const SectionTwo = ({
  endereco,
  loading,
  onCepChange,
}: iSectionTwoProps) => {
  const t = useTranslations('fields');
  const itensCobranca = [
    { value: 'consultorio', description: t('billingClinic') },
    { value: 'dentista', description: t('billingDentist') },
  ];

  return (
    <>
      <ControlledSelect
        name="cobranca"
        label={t('billing')}
        className="h-12! w-full cursor-pointer px-5"
        items={itensCobranca}
      />

      <ControlledInput
        name="cep"
        label={t('cep')}
        placeholder={t('example', { value: '09078-580' })}
        className="h-12 px-5"
        mask="#####-###"
        onChange={() => onCepChange('cep')}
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
