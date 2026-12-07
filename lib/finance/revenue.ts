import Decimal from 'decimal.js';

import type { CurrencyCode, RevenueStream } from '@/types/finance';
import { assertSameCurrency, d, roundMoney } from './decimal';

export interface RevenueResult {
  monthlyRevenue: Decimal;
  annualRevenue: Decimal;
  currency: CurrencyCode;
}

export function calculateRevenue(
  streams: RevenueStream[],
  currency: CurrencyCode,
  month = 1,
): RevenueResult {
  let monthlyRevenue = new Decimal(0);

  for (const stream of streams) {
    assertSameCurrency(currency, stream.currency);
    const override = stream.overrides?.[month];
    let amount: Decimal | null = d(override);
    if (override === undefined) {
      amount = d(stream.monthlyAmount);
      if (amount === null) {
        const quantity = d(stream.quantity);
        const price = d(stream.price);
        amount = quantity !== null && price !== null ? quantity.times(price) : null;
      }
    }
    if (amount !== null) {
      if (amount.isNegative()) throw new RangeError('Revenue cannot be negative');
      monthlyRevenue = monthlyRevenue.plus(amount);
    }
  }

  return {
    monthlyRevenue: roundMoney(monthlyRevenue),
    annualRevenue: roundMoney(monthlyRevenue.times(12)),
    currency,
  };
}

export function aggregateAnnualRevenue(
  streams: RevenueStream[],
  currency: CurrencyCode,
): Decimal {
  let annual = new Decimal(0);
  for (let month = 1; month <= 12; month += 1) {
    annual = annual.plus(calculateRevenue(streams, currency, month).monthlyRevenue);
  }
  return roundMoney(annual);
}
