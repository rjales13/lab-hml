import { AboutSection } from '@/components/about-section';
import { ListTodo } from 'lucide-react';
import { Form } from './form';
import { iSelectedIdProps } from '@/models/selected';
import { getById } from '@/app/actions';
import { getTranslations } from 'next-intl/server';

export const EntradaFormTemplate = async ({ selectedId }: iSelectedIdProps) => {
  const t = await getTranslations('entities.entrada');
  const result = await getById({
    modelKey: 'entrada',
    fields: { id: selectedId },
  });

  return (
    <>
      <AboutSection
        title={t('formTitle')}
        subtitle={t('formSubtitle')}
        icon={ListTodo}
      />
      <Form {...result} />
    </>
  );
};
