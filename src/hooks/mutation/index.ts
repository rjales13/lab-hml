import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useTranslations } from 'next-intl';
import type { SuccessKey } from '@/lib/messages/success';

interface MutationResult {
  error?: string;
}

interface iHandleMutationProps {
  mutationFn: () => Promise<MutationResult | undefined>;
  redirectPath?: string;
  successMessage: SuccessKey;
}

export const useMutation = () => {
  const router = useRouter();
  const t = useTranslations('success');

  const handleMutation = async ({
    mutationFn,
    successMessage,
    redirectPath,
  }: iHandleMutationProps) => {
    const result = await mutationFn();
    if (result?.error) {
      toast.error(result.error);
      return false;
    }

    toast.success(t(successMessage));
    if (redirectPath) router.push(`/${redirectPath}`);
  };

  return { handleMutation };
};
