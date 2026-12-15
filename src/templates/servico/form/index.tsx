import { AboutSection } from '@/components/about-section';
import { Wrench } from 'lucide-react';
import { Form } from './form';
import { iSelectedIdProps } from '@/models/selected';
import { getById } from '@/app/actions';
import { getTranslations } from 'next-intl/server';

export const ServicoFormTemplate = async ({ selectedId }: iSelectedIdProps) => {
  const t = await getTranslations('entities.servico');
  const result = await getById({
    modelKey: 'servico',
    fields: { id: selectedId },
  });

  return (
    <>
      <AboutSection
        title={t('formTitle')}
        subtitle={t('formSubtitle')}
        icon={Wrench}
      />
      <Form {...result} />
    </>
  );
};
