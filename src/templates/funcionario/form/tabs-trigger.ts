import { BriefcaseBusiness, Phone, SquarePen } from 'lucide-react';
import type { iTab } from '@/models/tab';

export const TABS: iTab[] = [
  { value: 'dados', icon: SquarePen },
  { value: 'telefones', icon: Phone },
  { value: 'funcoes', icon: BriefcaseBusiness },
];
