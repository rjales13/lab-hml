import { ERROR_KEYS } from '@/lib/messages/errors';
import { z } from 'zod';

export const dentistaFormSchema = z.object({
  id: z.string().optional(),
  nome: z.string().min(1, {
    message: ERROR_KEYS.required,
  }),
  telefones: z.array(z.string()),
  cro: z.string().min(1, {
    message: ERROR_KEYS.required,
  }),
  email: z
    .string()
    .min(1, {
      message: ERROR_KEYS.required,
    })
    .email(ERROR_KEYS.invalidEmail),
  especialidades: z.array(z.string()),
});

export type tDentistaFormData = z.infer<typeof dentistaFormSchema>;
