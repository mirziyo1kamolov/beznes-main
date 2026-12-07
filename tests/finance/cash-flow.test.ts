import { describe, expect, it } from 'vitest';

import { calculateCashFlow } from '@/lib/finance/cash-flow';

describe('cash flow', () => {
  it('passes T3 cash flow acceptance values', () => {
    const result = calculateCashFlow({
      openingBalance: 20000000,
      cashIn: 15000000,
      cashOut: 18000000,
      currency: 'UZS',
    });
    expect(result.closingBalance.toString()).toBe('17000000');
  });

  it('returns a negative result when outflows exceed inflows', () => {
    const result = calculateCashFlow({
      openingBalance: 100,
      cashIn: 10,
      cashOut: 200,
      currency: 'USD',
    });
    expect(result.negativeCashFlow).toBe(true);
    expect(result.closingBalance.toString()).toBe('-90');
  });

  it('separates loan principal from interest and excludes depreciation', () => {
    const result = calculateCashFlow({
      openingBalance: 100,
      cashIn: 50,
      loanPrincipalIn: 200,
      loanRepayment: 25,
      interestPaid: 10,
      depreciation: 1000,
      currency: 'USD',
    });
    expect(result.closingBalance.toString()).toBe('315');
  });
});
