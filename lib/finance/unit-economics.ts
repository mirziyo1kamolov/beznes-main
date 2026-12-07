import Decimal from 'decimal.js';

import type { CurrencyCode, DecimalInput } from '@/types/finance';
import { d, roundMoney } from './decimal';

export interface UnitEconomicsInput {
  price?: DecimalInput;
  variableCostPerUnit?: DecimalInput;
  currency: CurrencyCode;
  customerAcquisitionCost?: DecimalInput;
  monthlyContributionPerCustomer?: DecimalInput;
  churnRate?: DecimalInput;
}

export function calculateUnitEconomics(input: UnitEconomicsInput) {
  const price = d(input.price);
  const variableCost = d(input.variableCostPerUnit);
  if (price === null || variableCost === null) {
    return {
      contributionMargin: null,
      contributionMarginPercent: null,
      paybackMonths: null,
      ltv: null,
      currency: input.currency,
    };
  }
  if (price.isNegative() || variableCost.isNegative()) throw new RangeError('Unit economics values cannot be negative');

  const margin = price.minus(variableCost);
  const marginPercent = price.isZero() ? new Decimal(0) : margin.div(price).times(100);
  const cac = d(input.customerAcquisitionCost) ?? new Decimal(0);
  const monthlyContribution = d(input.monthlyContributionPerCustomer) ?? margin;
  const churn = d(input.churnRate);
  const payback = cac.isZero()
    ? new Decimal(0)
    : monthlyContribution.isZero() || monthlyContribution.isNegative()
      ? new Decimal(0)
      : cac.div(monthlyContribution);
  const ltv = churn !== null && !churn.isZero()
    ? monthlyContribution.div(churn)
    : new Decimal(0);

  return {
    contributionMargin: roundMoney(margin),
    contributionMarginPercent: roundMoney(marginPercent),
    paybackMonths: monthlyContribution.isZero() ? null : roundMoney(payback),
    ltv: roundMoney(ltv),
    currency: input.currency,
  };
}
