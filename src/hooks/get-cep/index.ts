import { useTranslations } from 'next-intl';
import { useState, useCallback } from 'react';
import { toast } from 'sonner';

export function useGetCep() {
  const t = useTranslations('errors');
  const [loadingCep, setLoadingCep] = useState(false);

  const fetchCep = useCallback(
    async (cep: string) => {
      const cleanedCep = cep.replace(/\D/g, '');

      setLoadingCep(true);
      try {
        const response = await fetch(
          `https://viacep.com.br/ws/${cleanedCep}/json/`
        );

        if (!response.ok) throw new Error(t('errorCEPToFetch'));

        const result = await response.json();

        if (result.erro) throw new Error(t('cepNotFound'));

        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : t('genericError');
        toast.error(message);
      } finally {
        setLoadingCep(false);
      }
    },
    [t]
  );

  return {
    fetchCep,
    loadingCep,
  };
}
