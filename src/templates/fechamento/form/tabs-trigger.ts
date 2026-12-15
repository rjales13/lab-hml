import { DollarSign, SquarePen, TriangleAlert } from 'lucide-react';
import type { iTab } from '@/models/tab';

export const TABS: iTab[] = [
  { value: 'dados', icon: SquarePen },
  { value: 'descontos', icon: DollarSign },
  { value: 'observacao', icon: TriangleAlert },
];
