import { z } from 'zod';

import { currencyCode, idString, isoDate, localeCode, nonNegativeInt, positiveInt, yearMonth } from './primitives';

export const businessStage = z.enum(['idea', 'validation', 'prelaunch', 'launched', 'growth']);
export const projectStatus = z.enum(['draft', 'active', 'archived']);

export const businessProfileSchema = z.object({
  name: z.string().trim().min(1).max(120),
  industry: z.string().trim().min(1).max(120),
  description: z.string().max(4000).default(''),
  location: z.string().trim().min(1).max(160),
  stage: businessStage,
  currency: currencyCode,
  documentLocale: localeCode,
  planningPeriodMonths: positiveInt.max(120),
  startMonth: yearMonth,
  product: z.string().max(2000).optional(),
  targetMarket: z.string().max(2000).optional(),
  goals: z.string().max(2000).optional(),
  templateKey: z.string().max(100).optional(),
});

export const businessProjectSchema = z.object({
  id: idString,
  createdAt: isoDate,
  updatedAt: isoDate,
  schemaVersion: positiveInt,
  name: z.string().trim().min(1).max(120),
  profile: businessProfileSchema.extend({
    id: idString,
    createdAt: isoDate,
    updatedAt: isoDate,
    schemaVersion: positiveInt,
  }),
  status: projectStatus,
  completionPercent: nonNegativeInt.max(100),
  isFavorite: z.boolean(),
  archivedAt: isoDate.optional(),
  lastOpenedAt: isoDate.optional(),
});

export const projectWizardSchema = z.object({
  info: z.object({
    name: z.string().trim().min(1).max(120),
    industry: z.string().trim().min(1).max(120),
    description: z.string().max(4000).default(''),
    location: z.string().trim().min(1).max(160),
    stage: businessStage,
    currency: currencyCode,
    documentLocale: localeCode,
    planningPeriodMonths: positiveInt.max(120),
    startMonth: yearMonth,
  }),
  product: z.object({
    product: z.string().max(2000).default(''),
    targetMarket: z.string().max(2000).default(''),
  }),
  market: z.object({
    customerProblem: z.string().max(2000).default(''),
    customerSegments: z.string().max(2000).default(''),
    alternatives: z.string().max(2000).default(''),
  }),
  finance: z.object({
    startupCapital: z.string().optional(),
    expectedPrice: z.string().optional(),
    expectedMonthlySales: z.string().optional(),
    assumptionsAcknowledged: z.boolean().default(false),
  }),
  goals: z.object({
    goals: z.string().max(2000).default(''),
    firstMilestone: z.string().max(500).default(''),
  }),
  templateKey: z.string().max(100).optional(),
});

export type BusinessProfileInput = z.input<typeof businessProfileSchema>;
export type ProjectWizardInput = z.input<typeof projectWizardSchema>;
