import { z } from 'zod';

import { idString, isoDate, positiveInt } from './primitives';

const entityFields = {
  id: idString,
  createdAt: isoDate,
  updatedAt: isoDate,
  schemaVersion: positiveInt,
};

export const planSectionSchema = z.object({
  ...entityFields,
  projectId: idString,
  key: z.string().min(1).max(120),
  title: z.string().min(1).max(200),
  content: z.string().max(200_000),
  included: z.boolean(),
  manuallyEdited: z.boolean(),
  order: z.number().int().nonnegative(),
});

export const businessPlanSchema = z.object({
  ...entityFields,
  projectId: idString,
  sections: z.array(planSectionSchema),
});

export const canvasBlockKey = z.enum([
  'key-partners',
  'key-activities',
  'key-resources',
  'value-propositions',
  'customer-relationships',
  'channels',
  'customer-segments',
  'cost-structure',
  'revenue-streams',
]);

export const canvasNoteSchema = z.object({
  ...entityFields,
  projectId: idString,
  blockKey: canvasBlockKey,
  content: z.string().max(5000),
  color: z.enum(['blue', 'indigo', 'cyan', 'green', 'gold', 'slate']),
  order: z.number().int().nonnegative(),
});

export const businessModelCanvasSchema = z.object({
  ...entityFields,
  projectId: idString,
  notes: z.array(canvasNoteSchema),
});

export const swotQuadrant = z.enum(['strengths', 'weaknesses', 'opportunities', 'threats']);

export const swotItemSchema = z.object({
  ...entityFields,
  projectId: idString,
  quadrant: swotQuadrant,
  title: z.string().trim().min(1).max(200),
  description: z.string().max(2000),
  importance: z.number().int().min(1).max(5),
  impact: z.number().int().min(1).max(5),
  order: z.number().int().nonnegative(),
});

export const swotAnalysisSchema = z.object({
  ...entityFields,
  projectId: idString,
  items: z.array(swotItemSchema),
});
