import { describe, expect, it } from 'vitest';

import { calculateBreakEven } from '@/lib/finance/break-even';

describe('break-even', () => {
  it('passes T1 break-even acceptance values', () => {
    const result = calculateBreakEven(50000, 30000, 10000000, 'UZS');
    expect(result.feasible).toBe(true);
    if (!result.feasible) throw new Error('Expected feasible result');
    expect(result.contributionMargin.toString()).toBe('20000');
    expect(result.breakEvenUnits.toString()).toBe('500');
    expect(result.breakEvenRevenue.toString()).toBe('25000000');
  });

  it('passes T4 invalid margin without throwing or dividing by zero', () => {
    const result = calculateBreakEven(20000, 25000, 10000000);
    expect(result).toMatchObject({
      feasible: false,
      reason: 'invalid-margin',
      breakEvenUnits: null,
      breakEvenRevenue: null,
    });
  });

  it('handles missing and zero values', () => {
    const missing = calculateBreakEven(null, 10, 100);
    const zero = calculateBreakEven(0, 10, 100);
    expect(missing.feasible).toBe(false);
    expect(zero.feasible).toBe(false);
    if (missing.feasible || zero.feasible) throw new Error('Expected discriminated failures');
    expect(missing.reason).toBe('missing-value');
    expect(zero.reason).toBe('zero-or-negative-price');
  });
});
