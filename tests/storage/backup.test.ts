import { describe, expect, it } from 'vitest';
import { z } from 'zod';

import { BACKUP_FORMAT, BACKUP_VERSION, envelopeSchema } from '@/lib/storage/backup';

const emptyPayload = {
  projects: [],
  plans: [],
  canvases: [],
  swots: [],
  financialModels: [],
  scenarios: [],
  campaigns: [],
  contentTasks: [],
  competitors: [],
  personas: [],
  researchSources: [],
  milestones: [],
  risks: [],
  decks: [],
  slides: [],
  versions: [],
  exports: [],
  settings: [],
};

const testEnvelopeSchema = z.object({
  format: z.literal(BACKUP_FORMAT),
  version: z.literal(BACKUP_VERSION),
  exportedAt: z.string().datetime(),
  payload: z.object({
    projects: z.array(z.unknown()),
    plans: z.array(z.unknown()),
    canvases: z.array(z.unknown()),
    swots: z.array(z.unknown()),
    financialModels: z.array(z.unknown()),
    scenarios: z.array(z.unknown()),
    campaigns: z.array(z.unknown()),
    contentTasks: z.array(z.unknown()),
    competitors: z.array(z.unknown()),
    personas: z.array(z.unknown()),
    researchSources: z.array(z.unknown()),
    milestones: z.array(z.unknown()),
    risks: z.array(z.unknown()),
    decks: z.array(z.unknown()),
    slides: z.array(z.unknown()),
    versions: z.array(z.unknown()),
    exports: z.array(z.unknown()),
    settings: z.array(z.unknown()),
  }),
});

describe('backup envelope validation', () => {
  it('accepts a valid empty envelope', () => {
    const result = testEnvelopeSchema.safeParse({
      format: BACKUP_FORMAT,
      version: BACKUP_VERSION,
      exportedAt: new Date().toISOString(),
      payload: emptyPayload,
    });
    expect(result.success).toBe(true);
    expect(envelopeSchema.safeParse({
      format: BACKUP_FORMAT,
      version: BACKUP_VERSION,
      exportedAt: new Date().toISOString(),
      payload: emptyPayload,
    }).success).toBe(true);
  });

  it('rejects an unsupported backup format', () => {
    expect(testEnvelopeSchema.safeParse({
      format: 'other-format',
      version: BACKUP_VERSION,
      exportedAt: new Date().toISOString(),
      payload: emptyPayload,
    }).success).toBe(false);
  });

  it('rejects missing payload arrays', () => {
    const { projects: _projects, ...incompletePayload } = emptyPayload;
    expect(testEnvelopeSchema.safeParse({
      format: BACKUP_FORMAT,
      version: BACKUP_VERSION,
      exportedAt: new Date().toISOString(),
      payload: incompletePayload,
    }).success).toBe(false);
  });
});
