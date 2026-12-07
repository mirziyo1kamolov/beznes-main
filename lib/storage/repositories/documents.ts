import type {
  BusinessModelCanvas,
  BusinessPlan,
  DocumentVersion,
  SwotAnalysis,
  VersionTarget,
} from '@/types/domain';
import type { ProjectId, VersionId } from '@/types/ids';
import { newId } from '@/types/ids';
import { getDb } from '@/lib/storage/db';
import { nowIso } from './projects';

export async function getBusinessPlan(projectId: ProjectId | string): Promise<BusinessPlan | undefined> {
  return getDb().plans.where('projectId').equals(projectId).first();
}

export async function saveBusinessPlan(plan: BusinessPlan): Promise<void> {
  await getDb().plans.put({ ...plan, updatedAt: nowIso() });
}

export async function getCanvas(projectId: ProjectId | string): Promise<BusinessModelCanvas | undefined> {
  return getDb().canvases.where('projectId').equals(projectId).first();
}

export async function saveCanvas(canvas: BusinessModelCanvas): Promise<void> {
  await getDb().canvases.put({ ...canvas, updatedAt: nowIso() });
}

export async function getSwot(projectId: ProjectId | string): Promise<SwotAnalysis | undefined> {
  return getDb().swots.where('projectId').equals(projectId).first();
}

export async function saveSwot(swot: SwotAnalysis): Promise<void> {
  await getDb().swots.put({ ...swot, updatedAt: nowIso() });
}

export async function snapshotVersion(input: {
  projectId: ProjectId;
  targetType: VersionTarget;
  targetId: string;
  content: unknown;
  label?: string;
}): Promise<VersionId> {
  const db = getDb();
  const now = nowIso();
  const version: DocumentVersion = {
    id: newId<'VersionId'>(),
    projectId: input.projectId,
    targetType: input.targetType,
    targetId: input.targetId,
    label: input.label ?? `Snapshot ${now}`,
    content: structuredClone(input.content),
    createdAt: now,
    updatedAt: now,
    schemaVersion: 1,
  };

  await db.transaction('rw', db.versions, async () => {
    await db.versions.add(version);
    const versions = await db.versions
      .where('projectId')
      .equals(input.projectId)
      .filter((entry) => entry.targetType === input.targetType && entry.targetId === input.targetId)
      .sortBy('createdAt');
    const excess = versions.slice(0, Math.max(0, versions.length - 20));
    if (excess.length > 0) await db.versions.bulkDelete(excess.map((entry) => entry.id));
  });
  return version.id;
}

export async function listVersions(
  projectId: ProjectId | string,
  targetType?: VersionTarget,
  targetId?: string,
): Promise<DocumentVersion[]> {
  const versions = await getDb().versions.where('projectId').equals(projectId).toArray();
  return versions
    .filter((version) => (
      (targetType === undefined || version.targetType === targetType)
      && (targetId === undefined || version.targetId === targetId)
    ))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function deleteVersion(versionId: VersionId | string): Promise<void> {
  await getDb().versions.delete(versionId);
}
