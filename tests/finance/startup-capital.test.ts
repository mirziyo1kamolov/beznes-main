import { describe, expect, it } from 'vitest';

import { calculateStartupCapital } from '@/lib/finance/startup-capital';

describe('startup capital', () => {
  it('totals assets, pre-opening costs, and deposits', () => {
    const result = calculateStartupCapital([
      { id: '1', name: 'Equipment', amount: 400, currency: 'USD', kind: 'asset' },
      { id: '2', name: 'Licenses', amount: 100, currency: 'USD', kind: 'preopening' },
      { id: '3', name: 'Rent deposit', amount: 50.5, currency: 'USD', kind: 'deposits' },
    ], 'USD');
    expect(result.assets.toString()).toBe('400');
    expect(result.preopeningCosts.toString()).toBe('100');
    expect(result.deposits.toString()).toBe('50.5');
    expect(result.total.toString()).toBe('550.5');
  });

  it('rejects mixed currencies', () => {
    expect(() => calculateStartupCapital([
      { id: '1', name: 'Equipment', amount: 400, currency: 'EUR', kind: 'asset' },
    ], 'USD')).toThrow(/Currency mismatch/);
  });

  it('rejects negative items', () => {
    expect(() => calculateStartupCapital([
      { id: '1', name: 'Bad', amount: -1, currency: 'UZS', kind: 'asset' },
    ], 'UZS')).toThrow(RangeError);
  });
});
