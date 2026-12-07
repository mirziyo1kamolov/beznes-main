'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';

const options = [
  { value: 'light', icon: Sun, key: 'light' as const },
  { value: 'dark', icon: Moon, key: 'dark' as const },
  { value: 'system', icon: Monitor, key: 'system' as const },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const t = useTranslations('theme');

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="h-9 w-[108px] rounded-md border border-border bg-muted/40" aria-hidden />
    );
  }

  return (
    <div
      role="group"
      aria-label={t('label')}
      className="inline-flex items-center gap-1 rounded-md border border-border bg-background p-1"
    >
      {options.map(({ value, icon: Icon, key }) => {
        const active = theme === value;
        return (
          <Button
            key={value}
            type="button"
            size="icon"
            variant={active ? 'secondary' : 'ghost'}
            className="h-7 w-8"
            aria-pressed={active}
            aria-label={t(key)}
            onClick={() => setTheme(value)}
          >
            <Icon className="h-4 w-4" aria-hidden />
          </Button>
        );
      })}
    </div>
  );
}