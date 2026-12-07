import Dexie, { type Table } from 'dexie';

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

export const DB_NAME = 'biznesai';

export class BiznesAIDatabase extends Dexie {
  projects!: Table<BusinessProject, string>;
  plans!: Table<BusinessPlan, string>;
  canvases!: Table<BusinessModelCanvas, string>;
  swots!: Table<SwotAnalysis, string>;
  financialModels!: Table<FinancialModel, string>;
  scenarios!: Table<FinancialScenario, string>;
  campaigns!: Table<MarketingCampaign, string>;
  contentTasks!: Table<ContentTask, string>;
  competitors!: Table<Competitor, string>;
  personas!: Table<CustomerPersona, string>;
  researchSources!: Table<ResearchSource, string>;
  milestones!: Table<RoadmapMilestone, string>;
  risks!: Table<RiskRecord, string>;
  decks!: Table<PitchDeck, string>;
  slides!: Table<PitchSlide, string>;
  versions!: Table<DocumentVersion, string>;
  exports!: Table<ExportRecord, string>;
  settings!: Table<AppSettings, string>;

  constructor() {
    super(DB_NAME);
    this.version(1).stores({
      projects: 'id, name, status, updatedAt, createdAt, isFavorite, archivedAt',
      plans: 'id, projectId, updatedAt',
      canvases: 'id, projectId, updatedAt',
      swots: 'id, projectId, updatedAt',
      financialModels: 'id, projectId, updatedAt',
      scenarios: 'id, projectId, isBaseline, updatedAt',
      campaigns: 'id, projectId, updatedAt',
      contentTasks: 'id, projectId, status, scheduledAt, updatedAt',
      competitors: 'id, projectId, updatedAt',
      personas: 'id, projectId, updatedAt',
      researchSources: 'id, projectId, verification, updatedAt',
      milestones: 'id, projectId, status, dueDate, updatedAt',
      risks: 'id, projectId, status, category, updatedAt',
      decks: 'id, projectId, updatedAt',
      slides: 'id, projectId, deckId, order',
      versions: 'id, projectId, targetType, targetId, createdAt',
      exports: 'id, projectId, type, createdAt',
      settings: 'id',
    });
  }
}

let database: BiznesAIDatabase | undefined;

export function getDb(): BiznesAIDatabase {
  if (typeof window === 'undefined') {
    throw new Error('BiznesAI IndexedDB is only available in the browser');
  }
  database ??= new BiznesAIDatabase();
  return database;
}

export async function clearAllData(): Promise<void> {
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
    },
  );
}
