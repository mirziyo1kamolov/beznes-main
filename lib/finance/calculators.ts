import Decimal from 'decimal.js';

import type { DecimalInput } from '@/types/finance';
import { d, roundMoney } from './decimal';

export function revenueCalculator(quantity: DecimalInput, price: DecimalInput): Decimal {
  return roundMoney((d(quantity) ?? new Decimal(0)).times(d(price) ?? new Decimal(0)));
}

export function variableCostCalculator(quantity: DecimalInput, costPerUnit: DecimalInput): Decimal {
  return roundMoney((d(quantity) ?? new Decimal(0)).times(d(costPerUnit) ?? new Decimal(0)));
}

export function contributionMarginCalculator(price: DecimalInput, variableCost: DecimalInput): Decimal {
  return roundMoney((d(price) ?? new Decimal(0)).minus(d(variableCost) ?? new Decimal(0)));
}

export function breakEvenUnitsCalculator(fixedCosts: DecimalInput, contributionMargin: DecimalInput): Decimal | null {
  const fixed = d(fixedCosts);
  const margin = d(contributionMargin);
  if (!fixed || !margin || margin.isZero() || margin.isNegative()) return null;
  return roundMoney(fixed.div(margin));
}

export function breakEvenRevenueCalculator(units: DecimalInput, price: DecimalInput): Decimal {
  return roundMoney((d(units) ?? new Decimal(0)).times(d(price) ?? new Decimal(0)));
}

export function operatingProfitCalculator(
  revenue: DecimalInput,
  variableCosts: DecimalInput,
  fixedCosts: DecimalInput,
): Decimal {
  return roundMoney(
    (d(revenue) ?? new Decimal(0))
      .minus(d(variableCosts) ?? new Decimal(0))
      .minus(d(fixedCosts) ?? new Decimal(0)),
  );
}

export function closingCashCalculator(opening: DecimalInput, inFlow: DecimalInput, outFlow: DecimalInput): Decimal {
  return roundMoney(
    (d(opening) ?? new Decimal(0)).plus(d(inFlow) ?? new Decimal(0)).minus(d(outFlow) ?? new Decimal(0)),
  );
}

export function netProfitCalculator(revenue: DecimalInput, totalCosts: DecimalInput): Decimal {
  return roundMoney((d(revenue) ?? new Decimal(0)).minus(d(totalCosts) ?? new Decimal(0)));
}

export function grossMarginCalculator(revenue: DecimalInput, costOfGoods: DecimalInput): Decimal | null {
  const sales = d(revenue);
  const costs = d(costOfGoods);
  if (!sales || sales.isZero()) return null;
  return roundMoney(sales.minus(costs ?? new Decimal(0)).div(sales).times(100));
}

export function markupCalculator(cost: DecimalInput, sellingPrice: DecimalInput): Decimal | null {
  const baseCost = d(cost);
  const price = d(sellingPrice);
  if (!baseCost || baseCost.isZero()) return null;
  return roundMoney((price ?? new Decimal(0)).minus(baseCost).div(baseCost).times(100));
}

export function runwayMonthsCalculator(cash: DecimalInput, monthlyBurn: DecimalInput): Decimal | null {
  const availableCash = d(cash);
  const burn = d(monthlyBurn);
  if (!availableCash || !burn || burn.isZero() || burn.isNegative()) return null;
  return roundMoney(availableCash.div(burn));
}

export function debtCoverageCalculator(netOperatingCashFlow: DecimalInput, debtService: DecimalInput): Decimal | null {
  const cashFlow = d(netOperatingCashFlow);
  const service = d(debtService);
  if (!cashFlow || !service || service.isZero()) return null;
  return roundMoney(cashFlow.div(service));
}

export function roiCalculator(gain: DecimalInput, investment: DecimalInput): Decimal | null {
  const profit = d(gain);
  const invested = d(investment);
  if (!profit || !invested || invested.isZero()) return null;
  return roundMoney(profit.div(invested).times(100));
}

export function annualRevenueCalculator(monthlyRevenue: DecimalInput): Decimal {
  return roundMoney((d(monthlyRevenue) ?? new Decimal(0)).times(12));
}

export function annualExpenseCalculator(monthlyExpense: DecimalInput): Decimal {
  return roundMoney((d(monthlyExpense) ?? new Decimal(0)).times(12));
}

export const FINANCIAL_CALCULATORS = [
  'revenue',
  'variableCost',
  'contributionMargin',
  'breakEvenUnits',
  'breakEvenRevenue',
  'operatingProfit',
  'closingCash',
  'netProfit',
  'grossMargin',
  'markup',
  'runwayMonths',
  'debtCoverage',
  'roi',
  'annualRevenue',
  'annualExpense',
] as const;
