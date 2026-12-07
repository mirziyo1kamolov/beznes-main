import Decimal from 'decimal.js';

import type { BreakEvenResult, CurrencyCode, DecimalInput } from '@/types/finance';
import { d, roundMoney, roundUnits } from './decimal';

export function calculateBreakEven(
  price: DecimalInput | null | undefined,
  variableCost: DecimalInput | null | undefined,
  fixedCosts: DecimalInput | null | undefined,
  currency?: CurrencyCode,
): BreakEvenResult {
  const priceValue = d(price);
  const variableValue = d(variableCost);
  const fixedValue = d(fixedCosts);

  if (priceValue === null || variableValue === null || fixedValue === null) {
    return {
      feasible: false,
      reason: 'missing-value',
      contributionMargin: null,
      breakEvenUnits: null,
      breakEvenRevenue: null,
    };
  }

  if (priceValue.isZero() || priceValue.isNegative()) {
    return {
      feasible: false,
      reason: 'zero-or-negative-price',
      contributionMargin: null,
      breakEvenUnits: null,
      breakEvenRevenue: null,
    };
  }

  if (fixedValue.isNegative() || variableValue.isNegative()) {
    return {
      feasible: false,
      reason: 'invalid-margin',
      contributionMargin: null,
      breakEvenUnits: null,
      breakEvenRevenue: null,
    };
  }

  const contributionMargin = priceValue.minus(variableValue);
  if (!contributionMargin.isFinite() || !contributionMargin.isPositive()) {
    return {
      feasible: false,
      reason: 'invalid-margin',
      contributionMargin: contributionMargin.isFinite() ? roundMoney(contributionMargin) : null,
      breakEvenUnits: null,
      breakEvenRevenue: null,
    };
  }

  const units = fixedValue.div(contributionMargin);
  if (!units.isFinite() || !units.isPositive()) {
    return {
      feasible: false,
      reason: 'invalid-margin',
      contributionMargin: roundMoney(contributionMargin),
      breakEvenUnits: null,
      breakEvenRevenue: null,
    };
  }

  return {
    feasible: true,
    contributionMargin: roundMoney(contributionMargin),
    breakEvenUnits: roundUnits(units),
    breakEvenRevenue: roundMoney(units.times(priceValue)),
  };
}
