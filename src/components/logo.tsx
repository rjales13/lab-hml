import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

export const Logo = () => {
  const t = useTranslations('common');

  return (
    <Link
      href="/"
      className="flex items-center gap-4 bg-clip-text text-blue-950"
    >
      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full">
        <Image
          src="/logo.png"
          width={300}
          height={300}
          alt={t('brand')}
          className="object-cover"
        />
      </div>
      <span className="hidden md:block">{t('brand')}</span>
    </Link>
  );
};
