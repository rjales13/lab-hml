import { Phone, SquarePen, Syringe } from 'lucide-react';
import type { iTab } from '@/models/tab';

export const TABS: iTab[] = [
  { value: 'dados', icon: SquarePen },
  { value: 'telefones', icon: Phone },
  { value: 'especialidades', icon: Syringe },
];
