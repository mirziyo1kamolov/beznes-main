import type Decimal from 'decimal.js';

export type DecimalInput = Decimal.Value;
export type CurrencyCode = 'UZS' | 'USD' | 'EUR' | 'RUB' | 'KZT';

export interface MoneyValue {
  amount: Decimal;
  currency: CurrencyCode;
}

export interface PeriodValue {
  period: number;
  amount: DecimalInput;
  currency?: CurrencyCode;
}

export interface RevenueStream {
  id: string;
  name: string;
  monthlyAmount?: DecimalInput;
  quantity?: DecimalInput;
  price?: DecimalInput;
  currency: CurrencyCode;
  overrides?: Record<number, DecimalInput>;
}

export interface ExpenseLine {
  id: string;
  name: string;
  monthlyAmount?: DecimalInput;
  currency: CurrencyCode;
  type?: 'fixed' | 'variable';
  isCashExpense?: boolean;
  overrides?: Record<number, DecimalInput>;
}

export interface PayrollLine {
  id: string;
  name: string;
  grossMonthly?: DecimalInput;
  headcount?: DecimalInput;
  employerRate?: DecimalInput;
  currency: CurrencyCode;
  overrides?: Record<number, DecimalInput>;
}

export interface StartupItem {
  id: string;
  name: string;
  amount: DecimalInput;
  currency: CurrencyCode;
  kind: 'asset' | 'preopening' | 'deposits';
}

export type BreakEvenResult =
  | {
      feasible: true;
      contributionMargin: Decimal;
      breakEvenUnits: Decimal;
      breakEvenRevenue: Decimal;
    }
  | {
      feasible: false;
      reason: 'missing-value' | 'zero-or-negative-price' | 'invalid-margin';
      contributionMargin: Decimal | null;
      breakEvenUnits: null;
      breakEvenRevenue: null;
    };

export interface ScenarioInput {
  name: string;
  units: DecimalInput;
  price: DecimalInput;
  variableCostPerUnit: DecimalInput;
  fixedCosts: DecimalInput;
  currency: CurrencyCode;
}
