import { z } from 'zod';

import { idString, isoDate, positiveInt } from './primitives';

export const slideLayoutEnum = z.enum([
  'title',
  'problem',
  'solution',
  'market',
  'business-model',
  'traction',
  'team',
  'financials',
]);

export const pitchSlideSchema = z.object({
  id: idString,
  createdAt: isoDate,
  updatedAt: isoDate,
  schemaVersion: positiveInt,
  projectId: idString,
  deckId: idString,
  title: z.string().max(200),
  layout: slideLayoutEnum,
  content: z.record(z.string(), z.string()),
  notes: z.string().max(5000),
  order: z.number().int().nonnegative(),
});

export const pitchDeckSchema = z.object({
  id: idString,
  createdAt: isoDate,
  updatedAt: isoDate,
  schemaVersion: positiveInt,
  projectId: idString,
  title: z.string().trim().min(1).max(200),
  themeKey: z.string().min(1).max(100),
  slideIds: z.array(idString),
});
