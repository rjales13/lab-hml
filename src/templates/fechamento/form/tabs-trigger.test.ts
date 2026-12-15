import { describe, expect, it } from 'vitest';
import { TABS } from './tabs-trigger';

describe('fechamento form tabs', () => {
  it('provides data, discounts, and observation sections in order', () => {
    expect(TABS.map(({ value }) => ({ value }))).toEqual([
      { value: 'dados' },
      { value: 'descontos' },
      { value: 'observacao' },
    ]);
  });
});
