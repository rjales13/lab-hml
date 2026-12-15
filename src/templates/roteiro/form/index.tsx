import { AboutSection } from '@/components/about-section';
import { Motorbike } from 'lucide-react';
import { Form } from './form';
import { iSelectedIdProps } from '@/models/selected';
import { getById } from '@/app/actions';
import { getTranslations } from 'next-intl/server';

export const RoteiroFormTemplate = async ({ selectedId }: iSelectedIdProps) => {
  const t = await getTranslations('entities.roteiro');
  const result = await getById({
    modelKey: 'roteiro',
    fields: { id: selectedId },
  });

  return (
    <>
      <AboutSection
        title={t('formTitle')}
        subtitle={t('formSubtitle')}
        icon={Motorbike}
      />
      <Form {...result} />
    </>
  );
};
