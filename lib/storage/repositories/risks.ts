import type { RiskRecord } from '@/types/domain';
import type { ProjectId, RiskId } from '@/types/ids';
import { getDb } from '@/lib/storage/db';
import { nowIso } from './projects';

export async function listRisks(projectId: ProjectId | string): Promise<RiskRecord[]> {
  return getDb().risks.where('projectId').equals(projectId).toArray();
}

export async function saveRisk(risk: RiskRecord): Promise<void> {
  await getDb().risks.put({ ...risk, updatedAt: nowIso() });
}

export async function deleteRisk(id: RiskId | string): Promise<void> {
  await getDb().risks.delete(id);
}
