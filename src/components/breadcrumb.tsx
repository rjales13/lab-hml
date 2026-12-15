import React from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from './ui/breadcrumb';
import { iBreadCrumbItems, iBreadCrumbProps } from '@/models/bread-crumb';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';

export const BreadCrumb = ({ items }: iBreadCrumbProps) => {
  const pathname = usePathname();
  const t = useTranslations('breadcrumb');

  const basicItems: iBreadCrumbItems[] = [
    { name: t('main'), isLink: true, link: '/' },
    { name: t('list'), isLink: true, link: `/${pathname.split('/')[1]}` },
    { name: t('form'), isLink: false },
  ];

  const itemsToRender: iBreadCrumbItems[] = !items?.length ? basicItems : items;

  return (
    <Breadcrumb className="flex justify-end">
      <BreadcrumbList>
        {itemsToRender.map(({ isLink, name, link }) => (
          <React.Fragment key={name}>
            <BreadcrumbItem>
              {isLink ? (
                <BreadcrumbLink href={link}>{name}</BreadcrumbLink>
              ) : (
                <BreadcrumbLink>{name}</BreadcrumbLink>
              )}
            </BreadcrumbItem>
            {isLink && <BreadcrumbSeparator />}
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
};
