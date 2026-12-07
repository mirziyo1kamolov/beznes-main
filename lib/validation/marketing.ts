import { z } from 'zod';

import { currencyCode, idString, isoDate, positiveInt, safeUrl } from './primitives';

const entityFields = {
  id: idString,
  createdAt: isoDate,
  updatedAt: isoDate,
  schemaVersion: positiveInt,
};

export const marketingCampaignSchema = z.object({
  ...entityFields,
  projectId: idString,
  name: z.string().trim().min(1).max(160),
  objective: z.string().max(1000),
  channel: z.string().trim().min(1).max(120),
  budget: z.string().regex(/^(?:0|[1-9]\d*)(?:\.\d+)?$/),
  currency: currencyCode,
  startDate: isoDate.optional(),
  endDate: isoDate.optional(),
  notes: z.string().max(5000),
}).refine((campaign) => (
  campaign.startDate === undefined
  || campaign.endDate === undefined
  || campaign.endDate >= campaign.startDate
), {
  path: ['endDate'],
  message: 'End date must not be before start date',
});

export const contentTaskSchema = z.object({
  ...entityFields,
  projectId: idString,
  title: z.string().trim().min(1).max(200),
  platform: z.string().max(120),
  status: z.enum(['idea', 'draft', 'in_progress', 'ready', 'published_manual']),
  scheduledAt: isoDate.optional(),
  notes: z.string().max(5000),
});

export const competitorSchema = z.object({
  ...entityFields,
  projectId: idString,
  name: z.string().trim().min(1).max(160),
  website: safeUrl,
  notes: z.string().max(5000),
  dimensions: z.record(z.string(), z.string().max(1000)),
});

export const customerPersonaSchema = z.object({
  ...entityFields,
  projectId: idString,
  name: z.string().trim().min(1).max(160),
  description: z.string().max(3000),
  needs: z.array(z.string().max(500)),
  assumptions: z.array(z.string().max(500)),
});

export const researchSourceSchema = z.object({
  ...entityFields,
  projectId: idString,
  title: z.string().trim().min(1).max(200),
  url: safeUrl,
  notes: z.string().max(5000),
  verification: z.enum(['unverified', 'verified_user', 'observation', 'assumption']),
  checkedAt: isoDate.optional(),
});
