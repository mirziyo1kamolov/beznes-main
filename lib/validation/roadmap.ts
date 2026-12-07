import { z } from 'zod';

import { idString, isoDate, positiveInt } from './primitives';

export const roadmapMilestoneSchema = z.object({
  id: idString,
  createdAt: isoDate,
  updatedAt: isoDate,
  schemaVersion: positiveInt,
  projectId: idString,
  title: z.string().trim().min(1).max(200),
  description: z.string().max(3000),
  category: z.enum(['product', 'sales', 'marketing', 'operations', 'finance', 'other']),
  status: z.enum(['not_started', 'in_progress', 'completed', 'blocked']),
  priority: z.enum(['low', 'medium', 'high']),
  dueDate: isoDate.optional(),
  dependencies: z.array(idString),
});
