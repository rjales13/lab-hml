import type pt from '../../../messages/pt.json';

export type ErrorKey = keyof typeof pt.errors;

/**
 * Translation keys of the `errors` namespace. Schemas emit these keys as
 * validation messages and form controls translate them at render time.
 */
export const ERROR_KEYS = {
  required: 'required',
  invalid: 'invalid',
  invalidEmail: 'invalidEmail',
  invalidCPF: 'invalidCPF',
  invalidCEP: 'invalidCEP',
  uppercase: 'uppercase',
  lowercase: 'lowercase',
  number: 'number',
  specialCharacter: 'specialCharacter',
  minPasswordLength: 'minPasswordLength',
  passwordsDontMatch: 'passwordsDontMatch',
} as const satisfies Partial<{ [K in ErrorKey]: K }>;

export function isErrorKey(message: string): message is ErrorKey {
  return Object.hasOwn(ERROR_KEYS, message);
}
