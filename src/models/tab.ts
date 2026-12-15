import type { LucideIcon } from 'lucide-react';
import type pt from '../../messages/pt.json';

export type TabKey = keyof typeof pt.tabs;

export interface iTab {
  value: TabKey;
  icon: LucideIcon;
}
