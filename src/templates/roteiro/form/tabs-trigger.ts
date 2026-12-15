import { ListTodo, SquarePen } from 'lucide-react';
import type { iTab } from '@/models/tab';

export const TABS: iTab[] = [
  { value: 'dados', icon: SquarePen },
  { value: 'entradas', icon: ListTodo },
];
