import { Roboto } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale } from 'next-intl/server';
import { Toaster } from 'sonner';
import './globals.css';

const roboto = Roboto({
  variable: '--font-roboto',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html lang={locale}>
      <body className={`${roboto.className} ${roboto.variable} antialiased`}>
        <NextIntlClientProvider>
          <main className="min-h-screen w-full">
            {children}
            <Toaster position="top-right" />
          </main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
