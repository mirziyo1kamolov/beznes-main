import Decimal from 'decimal.js';

import type { CurrencyCode, DecimalInput } from '@/types/finance';

Decimal.set({ precision: 40, rounding: Decimal.ROUND_HALF_UP, toExpNeg: -9e15, toExpPos: 9e15 });

export function d(value: DecimalInput | null | undefined): Decimal | null {
  if (value === null || value === undefined || value === '') return null;
  try {
    const decimal = new Decimal(value);
    return decimal.isFinite() ? decimal : null;
  } catch {
    return null;
  }
}

export function toDecimal(value: DecimalInput): Decimal {
  const decimal = d(value);
  if (!decimal) throw new TypeError('Value must be a finite number');
  return decimal;
}

export function isMissing(value: DecimalInput | null | undefined): boolean {
  return d(value) === null;
}

/** Money is rounded to cents. UZS uses 0 fractional digits through its currency formatter. */
export function roundMoney(value: DecimalInput): Decimal {
  return toDecimal(value).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
}

export function roundUnits(value: DecimalInput): Decimal {
  return toDecimal(value).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
}

export function sum(values: Array<DecimalInput | null | undefined>): Decimal {
  return values.reduce<Decimal>((total, value) => total.plus(d(value) ?? new Decimal(0)), new Decimal(0));
}

export function assertSameCurrency(a: CurrencyCode, b: CurrencyCode): void {
  if (a !== b) throw new Error(`Currency mismatch: ${a} cannot be combined with ${b}`);
}
