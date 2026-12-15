import { ERROR_KEYS } from '@/lib/messages/errors';
import { z } from 'zod';

export const loginFormSchema = z
  .object({
    isCreateAccount: z.boolean().default(false),
    name: z.string().optional(),
    email: z
      .string()
      .min(1, {
        message: ERROR_KEYS.required,
      })
      .email(ERROR_KEYS.invalidEmail),
    password: z
      .string()
      .min(8, { message: ERROR_KEYS.minPasswordLength })
      .regex(/[A-Z]/, { message: ERROR_KEYS.uppercase })
      .regex(/[a-z]/, { message: ERROR_KEYS.lowercase })
      .regex(/[0-9]/, { message: ERROR_KEYS.number })
      .regex(/[^A-Za-z0-9]/, {
        message: ERROR_KEYS.specialCharacter,
      }),
    repeat_password: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (!data.isCreateAccount) {
      return;
    }

    if (!data.name?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['name'],
        message: ERROR_KEYS.required,
      });
    }

    if (!data.repeat_password?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['repeat_password'],
        message: ERROR_KEYS.required,
      });
      return;
    }

    if (data.password !== data.repeat_password) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['repeat_password'],
        message: ERROR_KEYS.passwordsDontMatch,
      });
    }
  });

export type tLoginFormData = z.infer<typeof loginFormSchema>;
