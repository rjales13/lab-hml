import { useMemo } from 'react';
import {
  iNavigation,
  iNavigationItensProps,
  tNavigationProviders,
} from '@/models/navigation';
import { NAVIGATION_ITENS } from './itens';

interface iUseNavigationResponse extends iNavigationItensProps {
  nav: tNavigationProviders;
  applyDisable: boolean;
  action?: string;
}

export const useNavigation = (navigation: iNavigation[]) => {
  const navigationButtons = useMemo<iUseNavigationResponse[]>(
    () =>
      navigation.map((item) => ({
        nav: item.nav,
        name: NAVIGATION_ITENS[item.nav].name,
        type: NAVIGATION_ITENS[item.nav].type,
        applyDisable: item.applyDisable,
        icon: NAVIGATION_ITENS[item.nav].icon,
        action: item.action,
      })),
    [navigation]
  );

  return { navigationButtons };
};
