import { DataTable } from '@/components/data-table';
import { AboutSection } from '@/components/about-section';
import { Stethoscope } from 'lucide-react';
import { getAll } from '@/app/actions';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { getTranslations } from 'next-intl/server';
import { useTranslations } from 'next-intl';

export const DentistaListTemplate = () => {
  const t = useTranslations('entities.dentista');
  return (
    <>
      <AboutSection
        title={t('listTitle')}
        subtitle={t('listSubtitle')}
        icon={Stethoscope}
      />
      <div className="m-auto lg:w-4xl">
        <Suspense fallback={<Skeleton className="h-40 w-full rounded-md" />}>
          <DentistaDataTable />
        </Suspense>
      </div>
    </>
  );
};

async function DentistaDataTable() {
  const t = await getTranslations('entities.dentista');
  const result = await getAll({
    modelKey: 'dentista',
    fields: ['nome'] as const,
  });

  return (
    <DataTable
      data={result}
      sortableFields={['nome']}
      linkableFields={['nome']}
      linkBasePath="dentista"
      filterableField="nome"
      filterPlaceholder={t('filter')}
    />
  );
}
