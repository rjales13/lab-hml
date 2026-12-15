import { describe, expect, it } from 'vitest';
import { TABS } from './tabs-trigger';

describe('dentista form tabs', () => {
  it('provides the expected form sections in navigation order', () => {
    expect(TABS.map(({ value }) => ({ value }))).toEqual([
      { value: 'dados' },
      { value: 'telefones' },
      { value: 'especialidades' },
    ]);
  });
});
