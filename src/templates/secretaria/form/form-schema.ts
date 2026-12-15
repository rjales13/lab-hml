import { ERROR_KEYS } from '@/lib/messages/errors';
import { z } from 'zod';

export const secretariaFormSchema = z.object({
  id: z.string().optional(),
  nome: z.string().min(1, {
    message: ERROR_KEYS.required,
  }),
  telefones: z.array(z.string()),
  email: z
    .string()
    .min(1, {
      message: ERROR_KEYS.required,
    })
    .email(ERROR_KEYS.invalidEmail),
});

export type tSecretariaFormData = z.infer<typeof secretariaFormSchema>;
