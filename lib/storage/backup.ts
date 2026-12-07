import { z } from 'zod';

import type {
  AppSettings,
  BusinessModelCanvas,
  BusinessPlan,
  BusinessProject,
  Competitor,
  ContentTask,
  CustomerPersona,
  DocumentVersion,
  ExportRecord,
  FinancialModel,
  FinancialScenario,
  MarketingCampaign,
  PitchDeck,
  PitchSlide,
  ResearchSource,
  RiskRecord,
  RoadmapMilestone,
  SwotAnalysis,
} from '@/types/domain';
import { getDb } from '@/lib/storage/db';
import {
  businessModelCanvasSchema,
  businessPlanSchema,
  businessProjectSchema,
  competitorSchema,
  contentTaskSchema,
  customerPersonaSchema,
  financialModelSchema,
  financialScenarioSchema,
  marketingCampaignSchema,
  pitchDeckSchema,
  pitchSlideSchema,
  researchSourceSchema,
  riskRecordSchema,
  roadmapMilestoneSchema,
  swotAnalysisSchema,
} from '@/lib/validation';
import { isoDate, localeCode, positiveInt } from '@/lib/validation/primitives';

export const BACKUP_FORMAT = 'biznesai-backup';
export const BACKUP_VERSION = 1;
const FILE_IN_ZIP = 'workspace.json';

export interface WorkspaceBackupPayload {
  projects: BusinessProject[];
  plans: BusinessPlan[];
  canvases: BusinessModelCanvas[];
  swots: SwotAnalysis[];
  financialModels: FinancialModel[];
  scenarios: FinancialScenario[];
  campaigns: MarketingCampaign[];
  contentTasks: ContentTask[];
  competitors: Competitor[];
  personas: CustomerPersona[];
  researchSources: ResearchSource[];
  milestones: RoadmapMilestone[];
  risks: RiskRecord[];
  decks: PitchDeck[];
  slides: PitchSlide[];
  versions: DocumentVersion[];
  exports: ExportRecord[];
  settings: AppSettings[];
}

export interface WorkspaceBackup {
  format: typeof BACKUP_FORMAT;
  version: typeof BACKUP_VERSION;
  exportedAt: string;
  payload: WorkspaceBackupPayload;
}

const settingsSchema = z.object({
  id: z.string().min(1),
  createdAt: isoDate,
  updatedAt: isoDate,
  schemaVersion: positiveInt,
  locale: localeCode,
  theme: z.enum(['light', 'dark', 'system']),
  activeProjectId: z.string().uuid().nullable(),
  recentProjectIds: z.array(z.string().uuid()),
});

const versionSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  targetType: z.enum(['plan', 'canvas', 'swot', 'financial-model', 'deck']),
  targetId: z.string().min(1),
  label: z.string(),
  content: z.unknown(),
  createdAt: isoDate,
  updatedAt: isoDate,
  schemaVersion: positiveInt,
});

const exportSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  type: z.enum(['pdf', 'docx', 'pptx', 'xlsx', 'json', 'zip']),
  fileName: z.string().min(1),
  createdBy: z.literal('user'),
  createdAt: isoDate,
  updatedAt: isoDate,
  schemaVersion: positiveInt,
});

const payloadSchema = z.object({
  projects: z.array(businessProjectSchema),
  plans: z.array(businessPlanSchema),
  canvases: z.array(businessModelCanvasSchema),
  swots: z.array(swotAnalysisSchema),
  financialModels: z.array(financialModelSchema),
  scenarios: z.array(financialScenarioSchema),
  campaigns: z.array(marketingCampaignSchema),
  contentTasks: z.array(contentTaskSchema),
  competitors: z.array(competitorSchema),
  personas: z.array(customerPersonaSchema),
  researchSources: z.array(researchSourceSchema),
  milestones: z.array(roadmapMilestoneSchema),
  risks: z.array(riskRecordSchema),
  decks: z.array(pitchDeckSchema),
  slides: z.array(pitchSlideSchema),
  versions: z.array(versionSchema),
  exports: z.array(exportSchema),
  settings: z.array(settingsSchema),
});

export const envelopeSchema = z.object({
  format: z.literal(BACKUP_FORMAT),
  version: z.literal(BACKUP_VERSION),
  exportedAt: isoDate,
  payload: payloadSchema,
});

async function readPayload(): Promise<WorkspaceBackupPayload> {
  const db = getDb();
  const [
    projects,
    plans,
    canvases,
    swots,
    financialModels,
    scenarios,
    campaigns,
    contentTasks,
    competitors,
    personas,
    researchSources,
    milestones,
    risks,
    decks,
    slides,
    versions,
    exports,
    settings,
  ] = await db.transaction(
    'r',
    [
      db.projects,
      db.plans,
      db.canvases,
      db.swots,
      db.financialModels,
      db.scenarios,
      db.campaigns,
      db.contentTasks,
      db.competitors,
      db.personas,
      db.researchSources,
      db.milestones,
      db.risks,
      db.decks,
      db.slides,
      db.versions,
      db.exports,
      db.settings,
    ],
    async () => Promise.all([
      db.projects.toArray(),
      db.plans.toArray(),
      db.canvases.toArray(),
      db.swots.toArray(),
      db.financialModels.toArray(),
      db.scenarios.toArray(),
      db.campaigns.toArray(),
      db.contentTasks.toArray(),
      db.competitors.toArray(),
      db.personas.toArray(),
      db.researchSources.toArray(),
      db.milestones.toArray(),
      db.risks.toArray(),
      db.decks.toArray(),
      db.slides.toArray(),
      db.versions.toArray(),
      db.exports.toArray(),
      db.settings.toArray(),
    ]),
  );

  return {
    projects,
    plans,
    canvases,
    swots,
    financialModels,
    scenarios,
    campaigns,
    contentTasks,
    competitors,
    personas,
    researchSources,
    milestones,
    risks,
    decks,
    slides,
    versions,
    exports,
    settings,
  };
}

export async function exportWorkspaceJson(): Promise<string> {
  const backup: WorkspaceBackup = {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    payload: await readPayload(),
  };
  return JSON.stringify(backup, null, 2);
}

export async function exportWorkspaceZip(): Promise<Blob> {
  const { default: JSZip } = await import('jszip');
  const zip = new JSZip();
  zip.file(FILE_IN_ZIP, await exportWorkspaceJson());
  return zip.generateAsync({ type: 'blob', mimeType: 'application/zip' });
}

function parseBackup(json: string): WorkspaceBackup {
  let value: unknown;
  try {
    value = JSON.parse(json) as unknown;
  } catch (error) {
    throw new TypeError('Backup is not valid JSON', { cause: error });
  }
  const result = envelopeSchema.safeParse(value);
  if (!result.success) {
    throw new Error(`Backup validation failed: ${result.error.issues.map((issue) => issue.message).join('; ')}`);
  }
  // Zod validates UUIDs and all entity fields; branded IDs are represented as strings at runtime.
  return result.data as WorkspaceBackup;
}

export async function importWorkspaceJson(json: string): Promise<void> {
  const backup = parseBackup(json);

  const db = getDb();
  await db.transaction(
    'rw',
    [
      db.projects,
      db.plans,
      db.canvases,
      db.swots,
      db.financialModels,
      db.scenarios,
      db.campaigns,
      db.contentTasks,
      db.competitors,
      db.personas,
      db.researchSources,
      db.milestones,
      db.risks,
      db.decks,
      db.slides,
      db.versions,
      db.exports,
      db.settings,
    ],
    async () => {
      await Promise.all([
        db.projects.clear(),
        db.plans.clear(),
        db.canvases.clear(),
        db.swots.clear(),
        db.financialModels.clear(),
        db.scenarios.clear(),
        db.campaigns.clear(),
        db.contentTasks.clear(),
        db.competitors.clear(),
        db.personas.clear(),
        db.researchSources.clear(),
        db.milestones.clear(),
        db.risks.clear(),
        db.decks.clear(),
        db.slides.clear(),
        db.versions.clear(),
        db.exports.clear(),
        db.settings.clear(),
      ]);
      const { payload } = backup;
      await Promise.all([
        db.projects.bulkPut(payload.projects),
        db.plans.bulkPut(payload.plans),
        db.canvases.bulkPut(payload.canvases),
        db.swots.bulkPut(payload.swots),
        db.financialModels.bulkPut(payload.financialModels),
        db.scenarios.bulkPut(payload.scenarios),
        db.campaigns.bulkPut(payload.campaigns),
        db.contentTasks.bulkPut(payload.contentTasks),
        db.competitors.bulkPut(payload.competitors),
        db.personas.bulkPut(payload.personas),
        db.researchSources.bulkPut(payload.researchSources),
        db.milestones.bulkPut(payload.milestones),
        db.risks.bulkPut(payload.risks),
        db.decks.bulkPut(payload.decks),
        db.slides.bulkPut(payload.slides),
        db.versions.bulkPut(payload.versions),
        db.exports.bulkPut(payload.exports),
        db.settings.bulkPut(payload.settings),
      ]);
    },
  );
}

export async function importWorkspaceZip(file: Blob): Promise<void> {
  const { default: JSZip } = await import('jszip');
  const zip = await JSZip.loadAsync(file);
  const backupFile = zip.file(FILE_IN_ZIP);
  if (!backupFile) throw new Error(`ZIP backup does not contain ${FILE_IN_ZIP}`);
  await importWorkspaceJson(await backupFile.async('string'));
}
