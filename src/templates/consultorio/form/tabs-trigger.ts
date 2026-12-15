import { Headset, Package, Phone, SquarePen, Stethoscope } from 'lucide-react';
import type { iTab } from '@/models/tab';

export const TABS: iTab[] = [
  { value: 'dados', icon: SquarePen },
  { value: 'telefones', icon: Phone },
  { value: 'dentistas', icon: Stethoscope },
  { value: 'secretarias', icon: Headset },
  { value: 'entrega', icon: Package },
];
