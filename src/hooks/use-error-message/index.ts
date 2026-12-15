import { useTranslations } from 'next-intl';
import { isErrorKey } from '@/lib/messages/errors';

/**
 * Returns a function that translates validation messages emitted as
 * `ERROR_KEYS`. Any other message is returned unchanged.
 */
export function useErrorMessage() {
  const t = useTranslations('errors');

  return (message?: string) => {
    if (!message) return message;
    return isErrorKey(message) ? t(message) : message;
  };
}
