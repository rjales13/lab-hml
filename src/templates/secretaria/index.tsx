import { DataTable } from '@/components/data-table';
import { AboutSection } from '@/components/about-section';
import { Headset } from 'lucide-react';
import { getAll } from '@/app/actions';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { getTranslations } from 'next-intl/server';
import { useTranslations } from 'next-intl';

export const SecretariaListTemplate = () => {
  const t = useTranslations('entities.secretaria');
  return (
    <>
      <AboutSection
        title={t('listTitle')}
        subtitle={t('listSubtitle')}
        icon={Headset}
      />
      <div className="m-auto lg:w-4xl">
        <Suspense fallback={<Skeleton className="h-40 w-full rounded-md" />}>
          <SecretariaDataTable />
        </Suspense>
      </div>
    </>
  );
};

export async function SecretariaDataTable() {
  const t = await getTranslations('entities.secretaria');
  const result = await getAll({
    modelKey: 'secretaria',
    fields: ['nome'] as const,
  });

  return (
    <DataTable
      data={result}
      sortableFields={['nome']}
      linkableFields={['nome']}
      linkBasePath="secretaria"
      filterableField="nome"
      filterPlaceholder={t('filter')}
    />
  );
}
