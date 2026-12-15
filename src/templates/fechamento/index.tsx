import { AboutSection } from '@/components/about-section';
import { ReceiptText } from 'lucide-react';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Panel } from './panel';
import { useTranslations } from 'next-intl';

export const FechamentoPanelTemplate = () => {
  const t = useTranslations('entities.fechamento');
  return (
    <>
      <AboutSection
        title={t('panelTitle')}
        subtitle={t('panelSubtitle')}
        icon={ReceiptText}
      />
      <div className="m-auto lg:w-4xl">
        <Suspense fallback={<Skeleton className="h-40 w-full rounded-md" />}>
          <Panel />
        </Suspense>
      </div>
    </>
  );
};
