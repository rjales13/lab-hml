import { describe, expect, it } from 'vitest';
import { TABS } from './tabs-trigger';

describe('funcionario form tabs', () => {
  it('provides data, phone, and function sections in order', () => {
    expect(TABS.map(({ value }) => ({ value }))).toEqual([
      { value: 'dados' },
      { value: 'telefones' },
      { value: 'funcoes' },
    ]);
  });
});
