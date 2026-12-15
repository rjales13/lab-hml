import type pt from '../../../messages/pt.json';

export type InfoKey = keyof typeof pt.info;

/** Keys of the `info` translation namespace. */
export const INFO_MESSAGES = {
  disabledSaveOrDelete: 'disabledSaveOrDelete',
  saveReminder: 'saveReminder',
} as const satisfies { [K in InfoKey]: K };
