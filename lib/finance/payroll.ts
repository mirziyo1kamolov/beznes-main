import Decimal from 'decimal.js';

import type { CurrencyCode, PayrollLine } from '@/types/finance';
import { assertSameCurrency, d, roundMoney } from './decimal';

export function calculatePayroll(
  lines: PayrollLine[],
  currency: CurrencyCode,
  month = 1,
): { gross: Decimal; employerCosts: Decimal; totalCashCost: Decimal; currency: CurrencyCode } {
  let gross = new Decimal(0);
  let employerCosts = new Decimal(0);

  for (const line of lines) {
    assertSameCurrency(currency, line.currency);
    const override = line.overrides?.[month];
    const grossMonthly = d(override === undefined ? line.grossMonthly : override);
    const headcount = d(line.headcount ?? 1);
    const employerRate = d(line.employerRate ?? 0);
    if (!grossMonthly || !headcount || !employerRate) continue;
    if (grossMonthly.isNegative() || headcount.isNegative() || employerRate.isNegative()) {
      throw new RangeError('Payroll values cannot be negative');
    }
    const lineGross = grossMonthly.times(headcount);
    gross = gross.plus(lineGross);
    employerCosts = employerCosts.plus(lineGross.times(employerRate));
  }

  return {
    gross: roundMoney(gross),
    employerCosts: roundMoney(employerCosts),
    totalCashCost: roundMoney(gross.plus(employerCosts)),
    currency,
  };
}
