'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { locales, localeLabels, type Locale } from '@/lib/config/locales';

function replaceLocale(pathname: string, next: Locale): string {
  const segments = pathname.split('/');
  if (segments.length > 1 && (locales as readonly string[]).includes(segments[1] ?? '')) {
    segments[1] = next;
    return segments.join('/') || `/${next}`;
  }
  return `/${next}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
}

export function LocaleSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function change(next: Locale) {
    if (next === locale) return;
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.replace(replaceLocale(pathname ?? '/', next)));
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2" aria-label="Language" disabled={isPending}>
          <Languages className="h-4 w-4" aria-hidden />
          <span className="hidden sm:inline">{localeLabels[locale]}</span>
          <span className="sm:hidden uppercase">{locale}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuLabel>{localeLabels[locale]}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {locales.map((code) => (
          <DropdownMenuItem
            key={code}
            onSelect={() => change(code)}
            className={code === locale ? 'font-semibold' : ''}
          >
            {localeLabels[code]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}