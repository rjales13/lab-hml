import { DataTable } from '@/components/data-table';
import { AboutSection } from '@/components/about-section';
import { Syringe } from 'lucide-react';
import { getAll } from '@/app/actions';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { getTranslations } from 'next-intl/server';

export const EspecialidadeListTemplate = async () => {
  const t = await getTranslations('entities.especialidade');
  return (
    <>
      <AboutSection
        title={t('listTitle')}
        subtitle={t('listSubtitle')}
        icon={Syringe}
      />
      <div className="m-auto lg:w-4xl">
        <Suspense fallback={<Skeleton className="h-40 w-full rounded-md" />}>
          <EspecialidadeDataTable />
        </Suspense>
      </div>
    </>
  );
};

export async function EspecialidadeDataTable() {
  const t = await getTranslations('entities.especialidade');
  const result = await getAll({
    modelKey: 'especialidade',
    fields: ['nome'] as const,
  });

  return (
    <DataTable
      data={result}
      sortableFields={['nome']}
      linkableFields={['nome']}
      linkBasePath="especialidade"
      filterableField="nome"
      filterPlaceholder={t('filter')}
    />
  );
}
