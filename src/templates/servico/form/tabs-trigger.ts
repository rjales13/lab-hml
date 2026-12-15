import {
  BadgeDollarSign,
  CircleDollarSign,
  DollarSign,
  Receipt,
  SquarePen,
} from 'lucide-react';
import type { iTab } from '@/models/tab';

export const TABS: iTab[] = [
  { value: 'dados', icon: SquarePen },
  {
    value: 'valor_sem_nota',
    icon: Receipt,
  },
  {
    value: 'valor_com_nota',
    icon: DollarSign,
  },
  {
    value: 'valor_unicid',
    icon: BadgeDollarSign,
  },
  {
    value: 'valor_pinheros',
    icon: CircleDollarSign,
  },
];
