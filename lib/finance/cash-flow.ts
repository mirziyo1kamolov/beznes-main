import Decimal from 'decimal.js';

import type { CurrencyCode, DecimalInput } from '@/types/finance';
import { d, roundMoney } from './decimal';

export interface CashFlowInput {
  openingBalance?: DecimalInput;
  cashIn?: DecimalInput;
  cashOut?: DecimalInput;
  loanPrincipalIn?: DecimalInput;
  loanRepayment?: DecimalInput;
  interestPaid?: DecimalInput;
  depreciation?: DecimalInput;
  currency: CurrencyCode;
}

export interface CashFlowResult {
  openingBalance: Decimal;
  cashIn: Decimal;
  cashOut: Decimal;
  closingBalance: Decimal;
  negativeCashFlow: boolean;
  currency: CurrencyCode;
}

export function calculateCashFlow(input: CashFlowInput): CashFlowResult {
  const opening = d(input.openingBalance) ?? new Decimal(0);
  const operatingIn = d(input.cashIn) ?? new Decimal(0);
  const operatingOut = d(input.cashOut) ?? new Decimal(0);
  const principalIn = d(input.loanPrincipalIn) ?? new Decimal(0);
  const principalRepayment = d(input.loanRepayment) ?? new Decimal(0);
  const interest = d(input.interestPaid) ?? new Decimal(0);

  if ([opening, operatingIn, operatingOut, principalIn, principalRepayment, interest]
    .some((value) => value.isNegative())) {
    throw new RangeError('Cash flow entries cannot be negative');
  }

  // Principal is financing cash flow: proceeds increase cash and repayments reduce it.
  // Interest is operating cash outflow. Depreciation is intentionally excluded.
  const closing = opening
    .plus(operatingIn)
    .plus(principalIn)
    .minus(operatingOut)
    .minus(principalRepayment)
    .minus(interest);

  return {
    openingBalance: roundMoney(opening),
    cashIn: roundMoney(operatingIn.plus(principalIn)),
    cashOut: roundMoney(operatingOut.plus(principalRepayment).plus(interest)),
    closingBalance: roundMoney(closing),
    negativeCashFlow: closing.isNegative(),
    currency: input.currency,
  };
}
