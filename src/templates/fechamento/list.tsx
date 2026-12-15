import { DataTable } from '@/components/data-table';
import { AboutSection } from '@/components/about-section';
import { ReceiptText } from 'lucide-react';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { getConsultorioDentista } from './actions';
import { getTranslations } from 'next-intl/server';
import { useTranslations } from 'next-intl';

interface iFechamentProps {
  id: string;
}

export const FechamentoListTemplate = ({ id }: iFechamentProps) => {
  const t = useTranslations('entities.fechamento');
  return (
    <>
      <AboutSection
        title={t('listTitle')}
        subtitle={t('listSubtitle')}
        icon={ReceiptText}
      />
      <div className="m-auto lg:w-4xl">
        <Suspense fallback={<Skeleton className="h-40 w-full rounded-md" />}>
          <FechamentoDataTable id={id} />
        </Suspense>
      </div>
    </>
  );
};

export async function FechamentoDataTable({ id }: iFechamentProps) {
  const t = await getTranslations('entities.fechamento');
  const isClosed = id.length === 24;
  const result = await getConsultorioDentista({ id, isClosed });

  return (
    <DataTable
      data={result}
      sortableFields={['nome']}
      linkableFields={['nome', 'cobrança']}
      linkBasePath="../../fechamento"
      filterableField="nome"
      filterPlaceholder={t('filter')}
      insert={false}
      {...(isClosed && { param: id })}
    />
  );
}
