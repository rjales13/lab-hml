import { toast } from 'sonner';
import { useState, useCallback } from 'react';
import { useTranslations } from 'next-intl';

interface UseWarningOptions {
  initialTab?: string;
  mainTab?: string;
}

export const useWarning = (options: UseWarningOptions = {}) => {
  const { initialTab = 'dados', mainTab = 'dados' } = options;
  const t = useTranslations('info');
  const [activeTab, setActiveTab] = useState(initialTab);

  const handleTabChange = useCallback(
    (newTab: string) => {
      if (mainTab !== newTab && activeTab === mainTab) {
        toast.warning(t('saveReminder'));
      }

      setActiveTab(newTab);
    },
    [mainTab, activeTab, t]
  );

  return {
    activeTab,
    setActiveTab: handleTabChange,
    handleTabChange,
  };
};
