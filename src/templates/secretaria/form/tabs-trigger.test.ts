import { describe, expect, it } from 'vitest';
import { TABS } from './tabs-trigger';

describe('secretaria form tabs', () => {
  it('provides data and phone sections in order', () => {
    expect(TABS.map(({ value }) => ({ value }))).toEqual([
      { value: 'dados' },
      { value: 'telefones' },
    ]);
  });
});
