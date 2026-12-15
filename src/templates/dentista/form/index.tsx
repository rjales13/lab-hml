import { AboutSection } from '@/components/about-section';
import { Stethoscope } from 'lucide-react';
import { Form } from './form';
import { iSelectedIdProps } from '@/models/selected';
import { getById } from '@/app/actions';
import { getTranslations } from 'next-intl/server';

export const DentistaFormTemplate = async ({
  selectedId,
}: iSelectedIdProps) => {
  const t = await getTranslations('entities.dentista');
  const result = await getById({
    modelKey: 'dentista',
    fields: { id: selectedId },
  });

  return (
    <>
      <AboutSection
        title={t('formTitle')}
        subtitle={t('formSubtitle')}
        icon={Stethoscope}
      />
      <Form {...result} />
    </>
  );
};
