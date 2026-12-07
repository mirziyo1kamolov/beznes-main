import { describe, expect, it } from 'vitest';

import {
  FINANCIAL_CALCULATORS,
  annualExpenseCalculator,
  annualRevenueCalculator,
  breakEvenRevenueCalculator,
  breakEvenUnitsCalculator,
  contributionMarginCalculator,
  grossMarginCalculator,
  markupCalculator,
  operatingProfitCalculator,
  revenueCalculator,
  variableCostCalculator,
} from '@/lib/finance/calculators';
import { compareScenarios } from '@/lib/finance/scenarios';

describe('15 financial calculators', () => {
  it('exposes the complete calculator set', () => {
    expect(FINANCIAL_CALCULATORS).toHaveLength(15);
  });

  it('calculates core examples', () => {
    expect(revenueCalculator(800, 50000).toString()).toBe('40000000');
    expect(variableCostCalculator(800, 30000).toString()).toBe('24000000');
    expect(contributionMarginCalculator(50000, 30000).toString()).toBe('20000');
    expect(breakEvenUnitsCalculator(10000000, 20000)?.toString()).toBe('500');
    expect(breakEvenRevenueCalculator(500, 50000).toString()).toBe('25000000');
    expect(operatingProfitCalculator(40000000, 24000000, 10000000).toString()).toBe('6000000');
  });

  it('handles annual and percentage calculations', () => {
    expect(annualRevenueCalculator(100).toString()).toBe('1200');
    expect(annualExpenseCalculator(100).toString()).toBe('1200');
    expect(grossMarginCalculator(100, 40)?.toString()).toBe('60');
    expect(markupCalculator(40, 100)?.toString()).toBe('150');
  });

  it('returns null instead of dividing by zero', () => {
    expect(breakEvenUnitsCalculator(100, 0)).toBeNull();
    expect(grossMarginCalculator(0, 10)).toBeNull();
  });

  it('keeps scenario comparisons isolated', () => {
    const base = {
      name: 'Base',
      units: 800,
      price: 50000,
      variableCostPerUnit: 30000,
      fixedCosts: 10000000,
      currency: 'UZS' as const,
    };
    const optimistic = { ...base, name: 'Optimistic', units: 1000 };
    const compared = compareScenarios([base, optimistic]);
    expect(compared[0]?.profitLoss.revenue.toString()).toBe('40000000');
    expect(compared[1]?.profitLoss.revenue.toString()).toBe('50000000');
    expect(base.units).toBe(800);
  });
});
