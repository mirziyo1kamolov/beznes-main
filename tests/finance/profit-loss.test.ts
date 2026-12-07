import { describe, expect, it } from 'vitest';

import { calculateProfitLoss } from '@/lib/finance/profit-loss';

describe('profit and loss', () => {
  it('passes T2 operating profit acceptance values', () => {
    const result = calculateProfitLoss({
      units: 800,
      price: 50000,
      variableCostPerUnit: 30000,
      fixedCosts: 10000000,
      currency: 'UZS',
    });
    expect(result.revenue.toString()).toBe('40000000');
    expect(result.variableCosts.toString()).toBe('24000000');
    expect(result.operatingProfit.toString()).toBe('6000000');
  });

  it('subtracts depreciation from operating profit but keeps it separate', () => {
    const result = calculateProfitLoss({
      revenue: 100,
      variableCosts: 30,
      fixedCosts: 20,
      depreciation: 10,
      currency: 'UZS',
    });
    expect(result.operatingProfit.toString()).toBe('40');
  });

  it('supports fractional values and zero sales', () => {
    expect(calculateProfitLoss({
      units: 0,
      price: 12.5,
      variableCostPerUnit: 3.25,
      fixedCosts: 0,
      currency: 'USD',
    }).operatingProfit.toString()).toBe('0');
  });
});
