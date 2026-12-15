import { ControlledInput } from '@/components/controlled-input';
import { UnControlledInput } from '@/components/uncontrolled-input';
import { useTranslations } from 'next-intl';

interface iSectionThreeProps {
  estado: string;
  cidade: string;
  bairro: string;
  loading: boolean;
}

export const SectionThree = ({
  cidade,
  estado,
  bairro,
  loading,
}: iSectionThreeProps) => {
  const t = useTranslations('fields');

  return (
    <>
      <UnControlledInput
        name="estado"
        label={t('state')}
        placeholder={t('fillCep')}
        className="h-12 px-5"
        disabled={true}
        value={estado}
        loading={loading}
      />
      <UnControlledInput
        name="cidade"
        label={t('city')}
        placeholder={t('fillCep')}
        className="h-12 px-5"
        disabled={true}
        value={cidade}
        loading={loading}
      />
      <UnControlledInput
        name="bairro"
        label={t('district')}
        placeholder={t('fillCep')}
        className="h-12 px-5"
        disabled={true}
        value={bairro}
        loading={loading}
      />
      <ControlledInput
        name="complemento"
        label={t('complement')}
        placeholder={t('example', { value: t('examples.landmark') })}
        className="h-12 px-5"
      />
    </>
  );
};
