import { z } from 'zod';

import { idString, isoDate, positiveInt } from './primitives';

export const riskRecordSchema = z.object({
  id: idString,
  createdAt: isoDate,
  updatedAt: isoDate,
  schemaVersion: positiveInt,
  projectId: idString,
  title: z.string().trim().min(1).max(200),
  description: z.string().max(3000),
  category: z.enum(['market', 'financial', 'operational', 'legal', 'technology', 'other']),
  likelihood: z.number().int().min(1).max(5),
  impact: z.number().int().min(1).max(5),
  status: z.enum(['identified', 'mitigating', 'accepted', 'closed']),
  mitigation: z.string().max(3000),
});
