import { cn } from '@/lib/utils/cn';

type LogoProps = {
  className?: string;
  variant?: 'full' | 'mark';
  size?: number;
};

export function Logo({ className, variant = 'full', size = 32 }: LogoProps) {
  if (variant === 'mark') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        role="img"
        aria-label="BiznesAI"
        className={className}
      >
        <LogoMark />
      </svg>
    );
  }

  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        role="img"
        aria-hidden
      >
        <LogoMark />
      </svg>
      <span className="text-lg font-semibold tracking-tight">
        Biznes<span className="text-primary">AI</span>
      </span>
    </span>
  );
}

function LogoMark() {
  return (
    <>
      <defs>
        <linearGradient id="bza-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="55%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="40" height="40" rx="10" fill="url(#bza-grad)" />
      <path
        d="M9 27.5V19.5c0-.83.67-1.5 1.5-1.5S12 18.67 12 19.5v8c0 .83-.67 1.5-1.5 1.5S9 28.33 9 27.5Z"
        fill="#FFFFFF"
        opacity="0.95"
      />
      <path
        d="M15 27.5V14c0-.83.67-1.5 1.5-1.5S18 13.17 18 14v13.5c0 .83-.67 1.5-1.5 1.5S15 28.33 15 27.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M21 27.5V17.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v10c0 .83-.67 1.5-1.5 1.5S21 28.33 21 27.5Z"
        fill="#FFFFFF"
        opacity="0.9"
      />
      <circle cx="30" cy="12" r="2.5" fill="#D4AF37" />
      <path
        d="M30 8.5 L31 11 L33.5 12 L31 13 L30 15.5 L29 13 L26.5 12 L29 11 Z"
        fill="#FDE68A"
        opacity="0.85"
      />
    </>
  );
}