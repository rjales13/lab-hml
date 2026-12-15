import type pt from '../../../messages/pt.json';

export type SuccessKey = keyof typeof pt.success;

/** Keys of the `success` translation namespace, translated by `useMutation`. */
export const SUCCESS_MESSAGES = {
  adicionado: 'adicionado',
  editado: 'editado',
  deletado: 'deletado',
  fechamento: 'fechamento',
  unfechamento: 'unfechamento',
} as const satisfies { [K in SuccessKey]: K };
