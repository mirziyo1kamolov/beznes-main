import { unstable_setRequestLocale, getTranslations } from 'next-intl/server';
import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { Button } from '@/components/ui/button';
import type { Locale } from '@/lib/config/locales';

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  unstable_setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'landing' });

  return (
    <div className="min-h-dvh">
      <SiteHeader locale={locale} />
      <main>
        <section className="container flex flex-col items-start gap-6 py-20 md:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden />
            {t('badge')}
          </span>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
            {t('headline')}
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground md:text-lg">
            {t('description')}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href={`/${locale}/dashboard`}>
                {t('ctaPrimary')}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href={`/${locale}/dashboard`}>{t('ctaSecondary')}</Link>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground max-w-2xl">{t('disclaimer')}</p>
        </section>
      </main>
    </div>
  );
}