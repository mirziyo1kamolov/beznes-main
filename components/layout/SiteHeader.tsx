import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Logo } from '@/components/brand/Logo';
import { ThemeToggle } from './ThemeToggle';
import { LocaleSwitcher } from './LocaleSwitcher';
import { Button } from '@/components/ui/button';

export async function SiteHeader({ locale }: { locale: string }) {
  const t = await getTranslations('nav');

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="container flex h-14 items-center justify-between gap-4">
        <Link href={`/${locale}`} className="flex items-center gap-2">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center gap-1 text-sm">
          <Link className="rounded-md px-3 py-1.5 text-muted-foreground hover:text-foreground hover:bg-muted/60" href={`/${locale}#features`}>
            {t('features')}
          </Link>
          <Link className="rounded-md px-3 py-1.5 text-muted-foreground hover:text-foreground hover:bg-muted/60" href={`/${locale}#templates`}>
            {t('templates')}
          </Link>
          <Link className="rounded-md px-3 py-1.5 text-muted-foreground hover:text-foreground hover:bg-muted/60" href={`/${locale}/pricing`}>
            {t('pricing')}
          </Link>
          <Link className="rounded-md px-3 py-1.5 text-muted-foreground hover:text-foreground hover:bg-muted/60" href={`/${locale}/help`}>
            {t('help')}
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LocaleSwitcher />
          <Button asChild size="sm">
            <Link href={`/${locale}/dashboard`}>{t('openApp')}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}