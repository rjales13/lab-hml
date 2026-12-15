import { DataTable } from '@/components/data-table';
import { AboutSection } from '@/components/about-section';
import { Hospital } from 'lucide-react';
import { getAll } from '@/app/actions';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { getTranslations } from 'next-intl/server';
import { useTranslations } from 'next-intl';

export const ConsultorioListTemplate = () => {
  const t = useTranslations('entities.consultorio');
  return (
    <>
      <AboutSection
        title={t('listTitle')}
        subtitle={t('listSubtitle')}
        icon={Hospital}
      />
      <div className="m-auto lg:w-4xl">
        <Suspense fallback={<Skeleton className="h-40 w-full rounded-md" />}>
          <ConsultorioDataTable />
        </Suspense>
      </div>
    </>
  );
};

export async function ConsultorioDataTable() {
  const t = await getTranslations('entities.consultorio');
  const result = await getAll({
    modelKey: 'consultorio',
    fields: ['nome'] as const,
  });

  return (
    <DataTable
      data={result}
      sortableFields={['nome']}
      linkableFields={['nome']}
      linkBasePath="consultorio"
      filterableField="nome"
      filterPlaceholder={t('filter')}
    />
  );
}
