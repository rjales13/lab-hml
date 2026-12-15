import { DataTable } from '@/components/data-table';
import { AboutSection } from '@/components/about-section';
import { Wrench } from 'lucide-react';
import { getAll } from '@/app/actions';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { getTranslations } from 'next-intl/server';
import { useTranslations } from 'next-intl';

export const ServicoListTemplate = () => {
  const t = useTranslations('entities.servico');
  return (
    <>
      <AboutSection
        title={t('listTitle')}
        subtitle={t('listSubtitle')}
        icon={Wrench}
      />
      <div className="m-auto lg:w-4xl">
        <Suspense fallback={<Skeleton className="h-40 w-full rounded-md" />}>
          <ServicoDataTable />
        </Suspense>
      </div>
    </>
  );
};

export async function ServicoDataTable() {
  const t = await getTranslations('entities.servico');
  const result = await getAll({
    modelKey: 'servico',
    fields: ['nome'] as const,
  });

  return (
    <DataTable
      data={result}
      sortableFields={['nome']}
      linkableFields={['nome']}
      linkBasePath="servico"
      filterableField="nome"
      filterPlaceholder={t('filter')}
    />
  );
}
