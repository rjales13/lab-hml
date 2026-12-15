import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ERROR_KEYS } from '@/lib/messages/errors';
import { useErrorMessage } from './index';

describe('useErrorMessage', () => {
  it('translates a validation message key', () => {
    const { result } = renderHook(() => useErrorMessage());

    expect(result.current(ERROR_KEYS.required)).toBe('Campo obrigatório.');
  });

  it('returns messages that are not keys unchanged', () => {
    const { result } = renderHook(() => useErrorMessage());

    expect(result.current('Mensagem livre')).toBe('Mensagem livre');
    expect(result.current(undefined)).toBeUndefined();
  });
});
