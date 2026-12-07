import type {
  Competitor,
  ContentTask,
  CustomerPersona,
  MarketingCampaign,
  ResearchSource,
} from '@/types/domain';
import type {
  CampaignId,
  CompetitorId,
  ContentTaskId,
  PersonaId,
  ProjectId,
  SourceId,
} from '@/types/ids';
import { getDb } from '@/lib/storage/db';
import { nowIso } from './projects';

export async function listCampaigns(projectId: ProjectId | string): Promise<MarketingCampaign[]> {
  return getDb().campaigns.where('projectId').equals(projectId).toArray();
}

export async function saveCampaign(campaign: MarketingCampaign): Promise<void> {
  await getDb().campaigns.put({ ...campaign, updatedAt: nowIso() });
}

export async function deleteCampaign(id: CampaignId | string): Promise<void> {
  await getDb().campaigns.delete(id);
}

export async function listContentTasks(projectId: ProjectId | string): Promise<ContentTask[]> {
  return getDb().contentTasks.where('projectId').equals(projectId).toArray();
}

export async function saveContentTask(task: ContentTask): Promise<void> {
  await getDb().contentTasks.put({ ...task, updatedAt: nowIso() });
}

export async function deleteContentTask(id: ContentTaskId | string): Promise<void> {
  await getDb().contentTasks.delete(id);
}

export async function listCompetitors(projectId: ProjectId | string): Promise<Competitor[]> {
  return getDb().competitors.where('projectId').equals(projectId).toArray();
}

export async function saveCompetitor(competitor: Competitor): Promise<void> {
  await getDb().competitors.put({ ...competitor, updatedAt: nowIso() });
}

export async function deleteCompetitor(id: CompetitorId | string): Promise<void> {
  await getDb().competitors.delete(id);
}

export async function listPersonas(projectId: ProjectId | string): Promise<CustomerPersona[]> {
  return getDb().personas.where('projectId').equals(projectId).toArray();
}

export async function savePersona(persona: CustomerPersona): Promise<void> {
  await getDb().personas.put({ ...persona, updatedAt: nowIso() });
}

export async function deletePersona(id: PersonaId | string): Promise<void> {
  await getDb().personas.delete(id);
}

export async function listResearchSources(projectId: ProjectId | string): Promise<ResearchSource[]> {
  return getDb().researchSources.where('projectId').equals(projectId).toArray();
}

export async function saveResearchSource(source: ResearchSource): Promise<void> {
  await getDb().researchSources.put({ ...source, updatedAt: nowIso() });
}

export async function deleteResearchSource(id: SourceId | string): Promise<void> {
  await getDb().researchSources.delete(id);
}
