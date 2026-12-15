import { X } from 'lucide-react';
import { Separator } from './ui/separator';
import { useTranslations } from 'next-intl';

export const EmptyData = () => {
  const t = useTranslations('common');

  return (
    <>
      <div className="text-muted-foreground flex items-center justify-center gap-2 rounded-md p-4 text-sm">
        <X className="text-red-500" />
        {t('noRecords')}
      </div>
      <Separator />
    </>
  );
};
