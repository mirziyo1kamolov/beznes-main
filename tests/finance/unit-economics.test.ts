import { describe, expect, it } from 'vitest';

import { calculateUnitEconomics } from '@/lib/finance/unit-economics';

describe('unit economics', () => {
  it('calculates contribution, payback, and LTV', () => {
    const result = calculateUnitEconomics({
      price: 100,
      variableCostPerUnit: 40,
      customerAcquisitionCost: 60,
      monthlyContributionPerCustomer: 30,
      churnRate: 0.1,
      currency: 'USD',
    });
    expect(result.contributionMargin?.toString()).toBe('60');
    expect(result.contributionMarginPercent?.toString()).toBe('60');
    expect(result.paybackMonths?.toString()).toBe('2');
    expect(result.ltv?.toString()).toBe('300');
  });

  it('distinguishes missing values from zero contribution', () => {
    expect(calculateUnitEconomics({ currency: 'UZS' }).contributionMargin).toBeNull();
    const zero = calculateUnitEconomics({ price: 0, variableCostPerUnit: 0, currency: 'UZS' });
    expect(zero.contributionMargin?.toString()).toBe('0');
  });
});
