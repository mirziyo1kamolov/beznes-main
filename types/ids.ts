export type Branded<T, B extends string> = T & { readonly __brand: B };

export type ProjectId = Branded<string, 'ProjectId'>;
export type SectionId = Branded<string, 'SectionId'>;
export type CanvasNoteId = Branded<string, 'CanvasNoteId'>;
export type SwotItemId = Branded<string, 'SwotItemId'>;
export type RevenueStreamId = Branded<string, 'RevenueStreamId'>;
export type ExpenseId = Branded<string, 'ExpenseId'>;
export type PayrollId = Branded<string, 'PayrollId'>;
export type CapitalItemId = Branded<string, 'CapitalItemId'>;
export type MilestoneId = Branded<string, 'MilestoneId'>;
export type RiskId = Branded<string, 'RiskId'>;
export type SlideId = Branded<string, 'SlideId'>;
export type CampaignId = Branded<string, 'CampaignId'>;
export type ContentTaskId = Branded<string, 'ContentTaskId'>;
export type CompetitorId = Branded<string, 'CompetitorId'>;
export type PersonaId = Branded<string, 'PersonaId'>;
export type SourceId = Branded<string, 'SourceId'>;
export type ScenarioId = Branded<string, 'ScenarioId'>;
export type VersionId = Branded<string, 'VersionId'>;
export type ExportId = Branded<string, 'ExportId'>;

export const newId = <T extends string>(): Branded<string, T> =>
  crypto.randomUUID() as Branded<string, T>;
