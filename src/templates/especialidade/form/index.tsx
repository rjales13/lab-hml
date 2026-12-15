import { AboutSection } from '@/components/about-section';
import { Syringe } from 'lucide-react';
import { Form } from './form';
import { iSelectedIdProps } from '@/models/selected';
import { getById } from '@/app/actions';
import { getTranslations } from 'next-intl/server';

export const EspecialidadeFormTemplate = async ({
  selectedId,
}: iSelectedIdProps) => {
  const t = await getTranslations('entities.especialidade');
  const result = await getById({
    modelKey: 'especialidade',
    fields: { id: selectedId },
  });

  return (
    <>
      <AboutSection
        title={t('formTitle')}
        subtitle={t('formSubtitle')}
        icon={Syringe}
      />
      <Form {...result} />
    </>
  );
};
