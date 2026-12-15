import { ERROR_KEYS } from '@/lib/messages/errors';
import { z } from 'zod';

export const especialidadeFormSchema = z.object({
  id: z.string().optional(),
  nome: z.string().min(1, {
    message: ERROR_KEYS.required,
  }),
});

export type tEspecialidadeFormData = z.infer<typeof especialidadeFormSchema>;
