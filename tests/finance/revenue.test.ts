import { describe, expect, it } from 'vitest';

import { aggregateAnnualRevenue, calculateRevenue } from '@/lib/finance/revenue';

describe('revenue', () => {
  it('supports multiple streams and quantity times price', () => {
    const result = calculateRevenue([
      { id: '1', name: 'Subscriptions', quantity: 10, price: 50, currency: 'USD' },
      { id: '2', name: 'Services', monthlyAmount: 300, currency: 'USD' },
    ], 'USD');
    expect(result.monthlyRevenue.toString()).toBe('800');
  });

  it('uses monthly overrides and aggregates 12 months', () => {
    const streams = [{
      id: '1',
      name: 'Sales',
      monthlyAmount: 100,
      currency: 'USD' as const,
      overrides: { 6: 250, 12: 400 },
    }];
    expect(calculateRevenue(streams, 'USD', 6).monthlyRevenue.toString()).toBe('250');
    expect(aggregateAnnualRevenue(streams, 'USD').toString()).toBe('1650');
  });

  it('handles large UZS values and missing streams', () => {
    const result = calculateRevenue([
      { id: '1', name: 'Large', monthlyAmount: '1000000000000', currency: 'UZS' },
    ], 'UZS');
    expect(result.monthlyRevenue.toString()).toBe('1000000000000');
  });

  it('rejects currency mismatch', () => {
    expect(() => calculateRevenue([
      { id: '1', name: 'Wrong', monthlyAmount: 100, currency: 'EUR' },
    ], 'USD')).toThrow(/Currency mismatch/);
  });
});
