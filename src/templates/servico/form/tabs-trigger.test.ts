import { describe, expect, it } from 'vitest';
import { TABS } from './tabs-trigger';

describe('servico form tabs', () => {
  it('provides data and all price categories in order', () => {
    expect(TABS.map(({ value }) => ({ value }))).toEqual([
      { value: 'dados' },
      { value: 'valor_sem_nota' },
      { value: 'valor_com_nota' },
      { value: 'valor_unicid' },
      { value: 'valor_pinheros' },
    ]);
  });
});
