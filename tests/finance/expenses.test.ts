import { describe, expect, it } from 'vitest';

import { aggregateAnnualExpenses, calculateExpenses } from '@/lib/finance/expenses';

describe('expenses', () => {
  it('separates fixed and variable expenses', () => {
    const result = calculateExpenses([
      { id: '1', name: 'Rent', monthlyAmount: 1000, currency: 'USD', type: 'fixed' },
      { id: '2', name: 'Materials', monthlyAmount: 250, currency: 'USD', type: 'variable' },
    ], 'USD');
    expect(result.fixedExpenses.toString()).toBe('1000');
    expect(result.variableExpenses.toString()).toBe('250');
    expect(result.monthlyExpenses.toString()).toBe('1250');
  });

  it('uses monthly overrides and correctly aggregates', () => {
    const expenses = [{
      id: '1',
      name: 'Marketing',
      monthlyAmount: 100,
      currency: 'USD' as const,
      overrides: { 3: 300 },
    }];
    expect(aggregateAnnualExpenses(expenses, 'USD').toString()).toBe('1400');
  });

  it('rejects negative and mismatched expenses', () => {
    expect(() => calculateExpenses([
      { id: '1', name: 'Bad', monthlyAmount: -1, currency: 'USD' },
    ], 'USD')).toThrow(RangeError);
  });
});
