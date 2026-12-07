import type { CurrencyCode } from '@/types/finance';

export const CURRENCIES: Record<CurrencyCode, { code: CurrencyCode; locale: string; fractionalDigits: number }> = {
  UZS: { code: 'UZS', locale: 'uz-UZ', fractionalDigits: 0 },
  USD: { code: 'USD', locale: 'en-US', fractionalDigits: 2 },
  EUR: { code: 'EUR', locale: 'de-DE', fractionalDigits: 2 },
  RUB: { code: 'RUB', locale: 'ru-RU', fractionalDigits: 2 },
  KZT: { code: 'KZT', locale: 'ru-KZ', fractionalDigits: 2 },
};

export function formatCurrency(
  amount: number | string,
  currency: CurrencyCode,
  locale = CURRENCIES[currency].locale,
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: CURRENCIES[currency].fractionalDigits,
    maximumFractionDigits: CURRENCIES[currency].fractionalDigits,
  }).format(Number(amount));
}
