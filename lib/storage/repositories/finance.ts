import type { CurrencyCode, FinancialModel, FinancialScenario } from '@/types/domain';
import type { ProjectId, ScenarioId } from '@/types/ids';
import { newId } from '@/types/ids';
import { getDb } from '@/lib/storage/db';
import { getProject, nowIso } from './projects';

export async function getFinancialModel(
  projectId: ProjectId | string,
): Promise<FinancialModel | undefined> {
  return getDb().financialModels.where('projectId').equals(projectId).first();
}

export async function ensureFinancialModel(
  projectId: ProjectId | string,
  currency?: CurrencyCode,
): Promise<FinancialModel> {
  const db = getDb();
  const existing = await getFinancialModel(projectId);
  if (existing) return existing;

  const project = await getProject(projectId);
  const selectedCurrency = currency ?? project?.profile.currency ?? 'UZS';
  const now = nowIso();
  const model: FinancialModel = {
    id: newId<'FinancialModelId'>(),
    projectId: projectId as ProjectId,
    currency: selectedCurrency,
    capitalItems: [],
    revenueStreams: [],
    expenses: [],
    payroll: [],
    assumptions: {
      id: newId<'FinancialAssumptionsId'>(),
      projectId: projectId as ProjectId,
      currency: selectedCurrency,
      planningPeriodMonths: project?.profile.planningPeriodMonths ?? 12,
      createdAt: now,
      updatedAt: now,
      schemaVersion: 1,
    },
    createdAt: now,
    updatedAt: now,
    schemaVersion: 1,
  };
  await db.financialModels.add(model);
  return model;
}

export async function saveFinancialModel(model: FinancialModel): Promise<void> {
  await getDb().financialModels.put({ ...model, updatedAt: nowIso() });
}

export async function listScenarios(projectId: ProjectId | string): Promise<FinancialScenario[]> {
  return getDb().scenarios.where('projectId').equals(projectId).toArray();
}

export async function saveScenario(scenario: FinancialScenario): Promise<void> {
  await getDb().scenarios.put({ ...scenario, updatedAt: nowIso() });
}

export async function createScenario(
  projectId: ProjectId,
  name = 'New scenario',
): Promise<FinancialScenario> {
  const now = nowIso();
  const scenario: FinancialScenario = {
    id: newId<'ScenarioId'>(),
    projectId,
    name,
    description: '',
    isBaseline: false,
    overrides: {
      id: newId<'ScenarioOverridesId'>(),
      projectId,
      revenueMultiplier: '1',
      expenseMultiplier: '1',
      priceMultiplier: '1',
      volumeMultiplier: '1',
      createdAt: now,
      updatedAt: now,
      schemaVersion: 1,
    },
    createdAt: now,
    updatedAt: now,
    schemaVersion: 1,
  };
  await getDb().scenarios.add(scenario);
  return scenario;
}

export async function deleteScenario(scenarioId: ScenarioId | string): Promise<void> {
  await getDb().scenarios.delete(scenarioId);
}
