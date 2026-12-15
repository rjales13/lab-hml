import { SquarePen, Wrench } from 'lucide-react';
import type { iTab } from '@/models/tab';

export const TABS: iTab[] = [
  { value: 'dados', icon: SquarePen },
  { value: 'servicos', icon: Wrench },
];
