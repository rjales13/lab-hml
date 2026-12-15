import {
  BriefcaseBusiness,
  Contact,
  Headset,
  Hospital,
  House,
  ListTodo,
  Motorbike,
  ReceiptText,
  Stethoscope,
  Syringe,
  Wrench,
} from 'lucide-react';
import type pt from '../../messages/pt.json';

export type FeatureKey = keyof typeof pt.nav;

export interface Feature {
  key: FeatureKey;
  icon: typeof House;
  link: string;
  adminOnly?: boolean;
}

export const homeFeature: Feature[] = [
  { key: 'home', icon: House, link: '/', adminOnly: false },
];

export const itensFeatures: Feature[] = [
  { key: 'consultorio', icon: Hospital, link: '/consultorio' },
  { key: 'dentista', icon: Stethoscope, link: '/dentista' },
  { key: 'especialidade', icon: Syringe, link: '/especialidade' },
  { key: 'secretaria', icon: Headset, link: '/secretaria' },
  { key: 'funcao', icon: BriefcaseBusiness, link: '/funcao' },
  { key: 'funcionario', icon: Contact, link: '/funcionario' },
  { key: 'servico', icon: Wrench, link: '/servico' },
  { key: 'entrada', icon: ListTodo, link: '/entrada' },
  { key: 'roteiro', icon: Motorbike, link: '/roteiro' },
  {
    key: 'fechamento',
    icon: ReceiptText,
    link: '/fechamento',
    adminOnly: true,
  },
];
