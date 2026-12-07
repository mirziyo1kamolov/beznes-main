import type { RoadmapMilestone } from '@/types/domain';
import type { MilestoneId, ProjectId } from '@/types/ids';
import { getDb } from '@/lib/storage/db';
import { nowIso } from './projects';

export async function listMilestones(projectId: ProjectId | string): Promise<RoadmapMilestone[]> {
  return getDb().milestones.where('projectId').equals(projectId).toArray();
}

export async function saveMilestone(milestone: RoadmapMilestone): Promise<void> {
  await getDb().milestones.put({ ...milestone, updatedAt: nowIso() });
}

export async function deleteMilestone(id: MilestoneId | string): Promise<void> {
  await getDb().milestones.delete(id);
}
