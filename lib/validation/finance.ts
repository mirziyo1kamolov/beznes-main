import { z } from 'zod';

import {
  currencyCode,
  decimalString,
  idString,
  isoDate,
  nonNegativeDecimalString,
  nonNegativeInt,
  percentString,
  positiveInt,
} from './primitives';

const entityFields = {
  id: idString,
  createdAt: isoDate,
  updatedAt: isoDate,
  schemaVersion: positiveInt,
};

export const capitalItemSchema = z.object({
  ...entityFields,
  projectId: idString,
  name: z.string().trim().min(1).max(160),
  category: z.enum(['asset', 'preopening', 'deposits', 'other']),
  quantity: nonNegativeDecimalString,
  unitCost: nonNegativeDecimalString,
  currency: currencyCode,
  contingencyPercent: percentString,
});

export const revenueModelEnum = z.enum(['one_time', 'subscription', 'usage', 'commission', 'other']);

export const revenueStreamSchema = z.object({
  ...entityFields,
  projectId: idString,
  name: z.string().trim().min(1).max(160),
  model: revenueModelEnum,
  currency: currencyCode,
  price: nonNegativeDecimalString,
  volume: nonNegativeDecimalString,
  growthPercent: decimalString,
  discountPercent: percentString,
  refundPercent: percentString,
  collectionDelayDays: nonNegativeInt,
  monthlyOverrides: z.record(z.string().regex(/^(?:[1-9]|1[0-2])$/), nonNegativeDecimalString).optional(),
  subscription: z.object({
    monthlyPrice: nonNegativeDecimalString.optional(),
    churnPercent: percentString.optional(),
    customers: nonNegativeDecimalString.optional(),
  }).optional(),
});

export const expenseFrequencyEnum = z.enum(['one_time', 'weekly', 'monthly', 'quarterly', 'annual']);

export const expenseSchema = z.object({
  ...entityFields,
  projectId: idString,
  name: z.string().trim().min(1).max(160),
  category: z.enum(['fixed', 'variable', 'one_time']),
  frequency: expenseFrequencyEnum,
  amount: nonNegativeDecimalString,
  currency: currencyCode,
  startMonth: positiveInt.max(120),
  endMonth: positiveInt.max(120).optional(),
  annualGrowthPercent: decimalString,
  isCashExpense: z.boolean(),
}).refine((expense) => expense.endMonth === undefined || expense.endMonth >= expense.startMonth, {
  path: ['endMonth'],
  message: 'End month must not be before start month',
});

export const payrollSchema = z.object({
  ...entityFields,
  projectId: idString,
  role: z.string().trim().min(1).max(120),
  department: z.string().max(120),
  headcount: nonNegativeDecimalString,
  monthlySalary: nonNegativeDecimalString,
  currency: currencyCode,
  startMonth: positiveInt.max(120),
  endMonth: positiveInt.max(120).optional(),
  employerContributionPercent: percentString,
  additionalCompensation: nonNegativeDecimalString,
}).refine((payroll) => payroll.endMonth === undefined || payroll.endMonth >= payroll.startMonth, {
  path: ['endMonth'],
  message: 'End month must not be before start month',
});

export const financialAssumptionsSchema = z.object({
  ...entityFields,
  projectId: idString,
  currency: currencyCode,
  planningPeriodMonths: positiveInt.max(120),
  taxPercent: percentString.optional(),
  exchangeRate: z.object({
    from: currencyCode,
    to: currencyCode,
    rate: nonNegativeDecimalString,
    date: isoDate,
  }).optional(),
});

export const financialModelSchema = z.object({
  ...entityFields,
  projectId: idString,
  currency: currencyCode,
  capitalItems: z.array(capitalItemSchema),
  revenueStreams: z.array(revenueStreamSchema),
  expenses: z.array(expenseSchema),
  payroll: z.array(payrollSchema),
  assumptions: financialAssumptionsSchema,
});

export const scenarioOverridesSchema = z.object({
  ...entityFields,
  projectId: idString,
  revenueMultiplier: nonNegativeDecimalString.optional(),
  expenseMultiplier: nonNegativeDecimalString.optional(),
  priceMultiplier: nonNegativeDecimalString.optional(),
  volumeMultiplier: nonNegativeDecimalString.optional(),
  custom: z.record(z.string(), decimalString).optional(),
});

export const financialScenarioSchema = z.object({
  ...entityFields,
  projectId: idString,
  name: z.string().trim().min(1).max(120),
  description: z.string().max(1000),
  overrides: scenarioOverridesSchema,
  isBaseline: z.boolean(),
});
