import { AboutSection } from '@/components/about-section';
import { Hospital } from 'lucide-react';
import { Form } from './form';
import { iSelectedIdProps } from '@/models/selected';
import { getById } from '@/app/actions';
import { getTranslations } from 'next-intl/server';

export const ConsultorioFormTemplate = async ({
  selectedId,
}: iSelectedIdProps) => {
  const t = await getTranslations('entities.consultorio');
  const result = await getById({
    modelKey: 'consultorio',
    fields: { id: selectedId },
  });

  return (
    <>
      <AboutSection
        title={t('formTitle')}
        subtitle={t('formSubtitle')}
        icon={Hospital}
      />
      <Form {...result} />
    </>
  );
};
