import { ControlledInput } from '@/components/controlled-input';
import { UnControlledInput } from '@/components/uncontrolled-input';
import { useTranslations } from 'next-intl';

interface iSectionSixProps {
  estado: string;
  cidade: string;
  bairro: string;
  loading: boolean;
}

export const SectionSix = ({
  estado,
  cidade,
  bairro,
  loading,
}: iSectionSixProps) => {
  const t = useTranslations('fields');

  return (
    <>
      <UnControlledInput
        name="estado_entrega"
        label={t('state')}
        placeholder={t('fillCep')}
        className="h-12 px-5"
        disabled={true}
        value={estado}
        loading={loading}
      />
      <UnControlledInput
        name="cidade_entrega"
        label={t('city')}
        placeholder={t('fillCep')}
        className="h-12 px-5"
        disabled={true}
        value={cidade}
        loading={loading}
      />
      <UnControlledInput
        name="bairro_entrega"
        label={t('district')}
        placeholder={t('fillCep')}
        className="h-12 px-5"
        disabled={true}
        value={bairro}
        loading={loading}
      />
      <ControlledInput
        name="complemento_entrega"
        label={t('complement')}
        placeholder={t('example', { value: t('examples.landmark') })}
        className="h-12 px-5"
      />
    </>
  );
};
