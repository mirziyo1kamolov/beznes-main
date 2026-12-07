import type {
  CampaignId,
  CapitalItemId,
  CanvasNoteId,
  CompetitorId,
  ContentTaskId,
  ExpenseId,
  ExportId,
  MilestoneId,
  PersonaId,
  PayrollId,
  ProjectId,
  RevenueStreamId,
  RiskId,
  ScenarioId,
  SectionId,
  SlideId,
  SourceId,
  SwotItemId,
  VersionId,
} from './ids';

export type CurrencyCode = 'UZS' | 'USD' | 'EUR' | 'RUB' | 'KZT';
export type LocaleCode = 'uz' | 'ru' | 'en';
export type BusinessStage = 'idea' | 'validation' | 'prelaunch' | 'launched' | 'growth';
export type ProjectStatus = 'draft' | 'active' | 'archived';
export type Timestamps = { createdAt: string; updatedAt: string };
export type BaseEntity = Timestamps & { id: string; schemaVersion: number };

export interface BusinessProfile {
  id: string;
  createdAt: string;
  updatedAt: string;
  schemaVersion: number;
  name: string;
  industry: string;
  description: string;
  location: string;
  stage: BusinessStage;
  currency: CurrencyCode;
  documentLocale: LocaleCode;
  planningPeriodMonths: number;
  startMonth: string;
  product?: string;
  targetMarket?: string;
  goals?: string;
  templateKey?: string;
}

export interface BusinessProject extends BaseEntity {
  id: ProjectId;
  name: string;
  profile: BusinessProfile;
  status: ProjectStatus;
  completionPercent: number;
  isFavorite: boolean;
  archivedAt?: string;
  lastOpenedAt?: string;
}

export interface BusinessPlanSection extends BaseEntity {
  id: SectionId;
  projectId: ProjectId;
  key: string;
  title: string;
  content: string;
  included: boolean;
  manuallyEdited: boolean;
  order: number;
}

export interface BusinessPlan extends BaseEntity {
  projectId: ProjectId;
  sections: BusinessPlanSection[];
}

export type CanvasBlockKey =
  | 'key-partners'
  | 'key-activities'
  | 'key-resources'
  | 'value-propositions'
  | 'customer-relationships'
  | 'channels'
  | 'customer-segments'
  | 'cost-structure'
  | 'revenue-streams';

export type CanvasNoteColor = 'blue' | 'indigo' | 'cyan' | 'green' | 'gold' | 'slate';

export interface CanvasNote extends BaseEntity {
  id: CanvasNoteId;
  projectId: ProjectId;
  blockKey: CanvasBlockKey;
  content: string;
  color: CanvasNoteColor;
  order: number;
}

export interface BusinessModelCanvas extends BaseEntity {
  projectId: ProjectId;
  notes: CanvasNote[];
}

export type SwotQuadrant = 'strengths' | 'weaknesses' | 'opportunities' | 'threats';

export interface SwotItem extends BaseEntity {
  id: SwotItemId;
  projectId: ProjectId;
  quadrant: SwotQuadrant;
  title: string;
  description: string;
  importance: number;
  impact: number;
  order: number;
}

export interface SwotAnalysis extends BaseEntity {
  projectId: ProjectId;
  items: SwotItem[];
}

export interface CapitalItem extends BaseEntity {
  id: CapitalItemId;
  projectId: ProjectId;
  name: string;
  category: 'asset' | 'preopening' | 'deposits' | 'other';
  quantity: string;
  unitCost: string;
  currency: CurrencyCode;
  contingencyPercent: string;
}

export type RevenueModel = 'one_time' | 'subscription' | 'usage' | 'commission' | 'other';

export interface RevenueStreamInput extends BaseEntity {
  id: RevenueStreamId;
  projectId: ProjectId;
  name: string;
  model: RevenueModel;
  currency: CurrencyCode;
  price: string;
  volume: string;
  growthPercent: string;
  discountPercent: string;
  refundPercent: string;
  collectionDelayDays: number;
  monthlyOverrides?: Record<number, string>;
  subscription?: {
    monthlyPrice?: string;
    churnPercent?: string;
    customers?: string;
  };
}

export type ExpenseFrequency = 'one_time' | 'weekly' | 'monthly' | 'quarterly' | 'annual';

export interface ExpenseInput extends BaseEntity {
  id: ExpenseId;
  projectId: ProjectId;
  name: string;
  category: 'fixed' | 'variable' | 'one_time';
  frequency: ExpenseFrequency;
  amount: string;
  currency: CurrencyCode;
  startMonth: number;
  endMonth?: number;
  annualGrowthPercent: string;
  isCashExpense: boolean;
}

export interface PayrollInput extends BaseEntity {
  id: PayrollId;
  projectId: ProjectId;
  role: string;
  department: string;
  headcount: string;
  monthlySalary: string;
  currency: CurrencyCode;
  startMonth: number;
  endMonth?: number;
  employerContributionPercent: string;
  additionalCompensation: string;
}

export interface FinancialAssumptions extends BaseEntity {
  projectId: ProjectId;
  currency: CurrencyCode;
  planningPeriodMonths: number;
  taxPercent?: string;
  exchangeRate?: {
    from: CurrencyCode;
    to: CurrencyCode;
    rate: string;
    date: string;
  };
}

export interface FinancialModel extends BaseEntity {
  projectId: ProjectId;
  currency: CurrencyCode;
  capitalItems: CapitalItem[];
  revenueStreams: RevenueStreamInput[];
  expenses: ExpenseInput[];
  payroll: PayrollInput[];
  assumptions: FinancialAssumptions;
}

export interface ScenarioOverrides extends BaseEntity {
  projectId: ProjectId;
  revenueMultiplier?: string;
  expenseMultiplier?: string;
  priceMultiplier?: string;
  volumeMultiplier?: string;
  custom?: Record<string, string>;
}

export interface FinancialScenario extends BaseEntity {
  id: ScenarioId;
  projectId: ProjectId;
  name: string;
  description: string;
  overrides: ScenarioOverrides;
  isBaseline: boolean;
}

export interface MarketingCampaign extends BaseEntity {
  id: CampaignId;
  projectId: ProjectId;
  name: string;
  objective: string;
  channel: string;
  budget: string;
  currency: CurrencyCode;
  startDate?: string;
  endDate?: string;
  notes: string;
}

export type ContentTaskStatus = 'idea' | 'draft' | 'in_progress' | 'ready' | 'published_manual';

export interface ContentTask extends BaseEntity {
  id: ContentTaskId;
  projectId: ProjectId;
  title: string;
  platform: string;
  status: ContentTaskStatus;
  scheduledAt?: string;
  notes: string;
}

export interface Competitor extends BaseEntity {
  id: CompetitorId;
  projectId: ProjectId;
  name: string;
  website: string;
  notes: string;
  dimensions: Record<string, string>;
}

export interface CustomerPersona extends BaseEntity {
  id: PersonaId;
  projectId: ProjectId;
  name: string;
  description: string;
  needs: string[];
  assumptions: string[];
}

export type SourceVerification = 'unverified' | 'verified_user' | 'observation' | 'assumption';

export interface ResearchSource extends BaseEntity {
  id: SourceId;
  projectId: ProjectId;
  title: string;
  url: string;
  notes: string;
  verification: SourceVerification;
  checkedAt?: string;
}

export type MilestoneCategory = 'product' | 'sales' | 'marketing' | 'operations' | 'finance' | 'other';
export type MilestoneStatus = 'not_started' | 'in_progress' | 'completed' | 'blocked';
export type MilestonePriority = 'low' | 'medium' | 'high';

export interface RoadmapMilestone extends BaseEntity {
  id: MilestoneId;
  projectId: ProjectId;
  title: string;
  description: string;
  category: MilestoneCategory;
  status: MilestoneStatus;
  priority: MilestonePriority;
  dueDate?: string;
  dependencies: MilestoneId[];
}

export type RiskCategory = 'market' | 'financial' | 'operational' | 'legal' | 'technology' | 'other';
export type RiskStatus = 'identified' | 'mitigating' | 'accepted' | 'closed';

export interface RiskRecord extends BaseEntity {
  id: RiskId;
  projectId: ProjectId;
  title: string;
  description: string;
  category: RiskCategory;
  likelihood: number;
  impact: number;
  status: RiskStatus;
  mitigation: string;
}

export type SlideLayout =
  | 'title'
  | 'problem'
  | 'solution'
  | 'market'
  | 'business-model'
  | 'traction'
  | 'team'
  | 'financials';

export interface PitchSlide extends BaseEntity {
  id: SlideId;
  projectId: ProjectId;
  deckId: string;
  title: string;
  layout: SlideLayout;
  content: Record<string, string>;
  notes: string;
  order: number;
}

export interface PitchDeck extends BaseEntity {
  projectId: ProjectId;
  title: string;
  themeKey: string;
  slideIds: SlideId[];
}

export type VersionTarget = 'plan' | 'canvas' | 'swot' | 'financial-model' | 'deck';

export interface DocumentVersion extends BaseEntity {
  id: VersionId;
  projectId: ProjectId;
  targetType: VersionTarget;
  targetId: string;
  label: string;
  content: unknown;
}

export type ExportType = 'pdf' | 'docx' | 'pptx' | 'xlsx' | 'json' | 'zip';

export interface ExportRecord extends BaseEntity {
  id: ExportId;
  projectId: ProjectId;
  type: ExportType;
  fileName: string;
  createdBy: 'user';
}

export interface AppSettings extends BaseEntity {
  locale: LocaleCode;
  theme: 'light' | 'dark' | 'system';
  activeProjectId: ProjectId | null;
  recentProjectIds: ProjectId[];
}
