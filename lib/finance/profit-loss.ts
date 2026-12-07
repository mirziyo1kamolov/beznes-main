import Decimal from 'decimal.js';

import type { CurrencyCode, DecimalInput } from '@/types/finance';
import { d, roundMoney } from './decimal';

export interface ProfitLossInput {
  units?: DecimalInput;
  price?: DecimalInput;
  variableCostPerUnit?: DecimalInput;
  fixedCosts?: DecimalInput;
  depreciation?: DecimalInput;
  revenue?: DecimalInput;
  variableCosts?: DecimalInput;
  currency: CurrencyCode;
}

export interface ProfitLossResult {
  revenue: Decimal;
  variableCosts: Decimal;
  fixedCosts: Decimal;
  depreciation: Decimal;
  operatingProfit: Decimal;
  currency: CurrencyCode;
}

export function calculateProfitLoss(input: ProfitLossInput): ProfitLossResult {
  const units = d(input.units);
  const price = d(input.price);
  const unitVariableCost = d(input.variableCostPerUnit);
  const calculatedRevenue = units !== null && price !== null ? units.times(price) : null;
  const calculatedVariable = units !== null && unitVariableCost !== null
    ? units.times(unitVariableCost)
    : null;

  const revenue = d(input.revenue) ?? calculatedRevenue ?? new Decimal(0);
  const variableCosts = d(input.variableCosts) ?? calculatedVariable ?? new Decimal(0);
  const fixedCosts = d(input.fixedCosts) ?? new Decimal(0);
  const depreciation = d(input.depreciation) ?? new Decimal(0);

  if ([revenue, variableCosts, fixedCosts, depreciation].some((value) => value.isNegative())) {
    throw new RangeError('Profit and loss values cannot be negative');
  }

  return {
    revenue: roundMoney(revenue),
    variableCosts: roundMoney(variableCosts),
    fixedCosts: roundMoney(fixedCosts),
    depreciation: roundMoney(depreciation),
    operatingProfit: roundMoney(revenue.minus(variableCosts).minus(fixedCosts).minus(depreciation)),
    currency: input.currency,
  };
}
