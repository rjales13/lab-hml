import { ERROR_KEYS } from '@/lib/messages/errors';
import { validateCPF } from '@/lib/utils/validateCPF';
import { z } from 'zod';

export const funcionarioFormSchema = z.object({
  id: z.string().optional(),
  nome: z.string().min(1, {
    message: ERROR_KEYS.required,
  }),
  cep: z.string().min(1, {
    message: ERROR_KEYS.required,
  }),
  numero: z.string().min(1, {
    message: ERROR_KEYS.required,
  }),
  complemento: z.string().optional(),
  email: z
    .string()
    .min(1, {
      message: ERROR_KEYS.invalidEmail,
    })
    .email(ERROR_KEYS.invalidEmail),
  rg: z.string().min(1, {
    message: ERROR_KEYS.required,
  }),
  cpf: z
    .string()
    .min(1, {
      message: ERROR_KEYS.required,
    })
    .refine(validateCPF, {
      message: ERROR_KEYS.invalidCPF,
    }),
  data_nascimento: z.string().min(1, {
    message: ERROR_KEYS.required,
  }),
  data_admissao: z.string().min(1, {
    message: ERROR_KEYS.required,
  }),
  data_recisao: z.string().optional(),
  observacao: z.string().optional(),
  telefones: z.array(z.string()),
  funcoes: z.array(z.string()),
});

export type tFuncionarioFormData = z.infer<typeof funcionarioFormSchema>;
