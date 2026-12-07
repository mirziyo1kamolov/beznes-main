import Decimal from 'decimal.js';

import type { CurrencyCode, ExpenseLine } from '@/types/finance';
import { assertSameCurrency, d, roundMoney } from './decimal';

export interface ExpenseResult {
  monthlyExpenses: Decimal;
  annualExpenses: Decimal;
  fixedExpenses: Decimal;
  variableExpenses: Decimal;
  currency: CurrencyCode;
}

export function calculateExpenses(
  expenses: ExpenseLine[],
  currency: CurrencyCode,
  month = 1,
): ExpenseResult {
  let monthly = new Decimal(0);
  let fixed = new Decimal(0);
  let variable = new Decimal(0);

  for (const expense of expenses) {
    assertSameCurrency(currency, expense.currency);
    const override = expense.overrides?.[month];
    const amount = d(override === undefined ? expense.monthlyAmount : override);
    if (!amount) continue;
    if (amount.isNegative()) throw new RangeError('Expenses cannot be negative');
    monthly = monthly.plus(amount);
    if (expense.type === 'variable') variable = variable.plus(amount);
    else fixed = fixed.plus(amount);
  }

  return {
    monthlyExpenses: roundMoney(monthly),
    annualExpenses: roundMoney(monthly.times(12)),
    fixedExpenses: roundMoney(fixed),
    variableExpenses: roundMoney(variable),
    currency,
  };
}

export function aggregateAnnualExpenses(expenses: ExpenseLine[], currency: CurrencyCode): Decimal {
  let annual = new Decimal(0);
  for (let month = 1; month <= 12; month += 1) {
    annual = annual.plus(calculateExpenses(expenses, currency, month).monthlyExpenses);
  }
  return roundMoney(annual);
}
