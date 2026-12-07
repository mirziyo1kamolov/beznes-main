import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { Inter, Manrope } from 'next/font/google';
import { notFound } from 'next/navigation';
import { locales, isLocale } from '@/lib/config/locales';
import { AppProviders } from '@/components/providers/AppProviders';
import { cn } from '@/lib/utils/cn';
import '../globals.css';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-sans',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-display',
  display: 'swap',
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8FAFC' },
    { media: '(prefers-color-scheme: dark)', color: '#09090B' },
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    title: { default: t('title'), template: `%s · BiznesAI` },
    description: t('description'),
    applicationName: 'BiznesAI',
    icons: { icon: '/brand/favicon.svg' },
    openGraph: {
      title: t('title'),
      description: t('description'),
      type: 'website',
      images: ['/brand/og-image.svg'],
    },
    twitter: { card: 'summary_large_image' },
    alternates: { languages: { uz: '/uz', ru: '/ru', en: '/en' } },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={cn(inter.variable, manrope.variable)}
    >
      <body className="min-h-dvh font-sans">
        <NextIntlClientProvider messages={messages} locale={locale}>
          <AppProviders>{children}</AppProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}