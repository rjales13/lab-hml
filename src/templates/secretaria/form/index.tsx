import { AboutSection } from '@/components/about-section';
import { Headset } from 'lucide-react';
import { Form } from './form';
import { iSelectedIdProps } from '@/models/selected';
import { getById } from '@/app/actions';
import { getTranslations } from 'next-intl/server';

export const SecretariaFormTemplate = async ({
  selectedId,
}: iSelectedIdProps) => {
  const t = await getTranslations('entities.secretaria');
  const result = await getById({
    modelKey: 'secretaria',
    fields: { id: selectedId },
  });

  return (
    <>
      <AboutSection
        title={t('formTitle')}
        subtitle={t('formSubtitle')}
        icon={Headset}
      />
      <Form {...result} />
    </>
  );
};
