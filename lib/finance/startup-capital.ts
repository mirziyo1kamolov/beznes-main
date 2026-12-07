import Decimal from 'decimal.js';

import type { CurrencyCode, StartupItem } from '@/types/finance';
import { assertSameCurrency, d, sum } from './decimal';

export interface StartupCapitalResult {
  assets: Decimal;
  preopeningCosts: Decimal;
  deposits: Decimal;
  total: Decimal;
  currency: CurrencyCode;
}

export function calculateStartupCapital(
  items: StartupItem[],
  currency: CurrencyCode,
): StartupCapitalResult {
  const result: StartupCapitalResult = {
    assets: new Decimal(0),
    preopeningCosts: new Decimal(0),
    deposits: new Decimal(0),
    total: new Decimal(0),
    currency,
  };

  for (const item of items) {
    assertSameCurrency(currency, item.currency);
    const amount = d(item.amount);
    if (!amount) continue;
    if (amount.isNegative()) throw new RangeError('Startup capital items cannot be negative');
    if (item.kind === 'asset') result.assets = result.assets.plus(amount);
    if (item.kind === 'preopening') result.preopeningCosts = result.preopeningCosts.plus(amount);
    if (item.kind === 'deposits') result.deposits = result.deposits.plus(amount);
  }
  result.total = sum([result.assets, result.preopeningCosts, result.deposits]);
  return result;
}
