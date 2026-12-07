import type { BusinessProfile, BusinessProject } from '@/types/domain';
import type { ProjectId } from '@/types/ids';
import { newId } from '@/types/ids';
import { getDb } from '@/lib/storage/db';
import type { BusinessProfileInput } from '@/lib/validation/project';

export function nowIso(): string {
  return new Date().toISOString();
}

export interface ListProjectsOptions {
  includeArchived?: boolean;
  favoritesOnly?: boolean;
  status?: BusinessProject['status'];
}

export async function listProjects(options: ListProjectsOptions = {}): Promise<BusinessProject[]> {
  const db = getDb();
  let projects = await db.projects.orderBy('updatedAt').reverse().toArray();
  if (!options.includeArchived) projects = projects.filter((project) => project.status !== 'archived');
  if (options.favoritesOnly) projects = projects.filter((project) => project.isFavorite);
  if (options.status) projects = projects.filter((project) => project.status === options.status);
  return projects;
}

export async function getProject(projectId: ProjectId | string): Promise<BusinessProject | undefined> {
  return getDb().projects.get(projectId);
}

export function buildNewProject(
  input: BusinessProfileInput,
  options: { status?: BusinessProject['status']; completionPercent?: number } = {},
): BusinessProject {
  const createdAt = nowIso();
  const projectId = newId<'ProjectId'>();
  const profile: BusinessProfile = {
    ...input,
    description: input.description ?? '',
    id: newId<'BusinessProfileId'>(),
    createdAt,
    updatedAt: createdAt,
    schemaVersion: 1,
  };

  return {
    id: projectId,
    name: profile.name,
    profile,
    status: options.status ?? 'active',
    completionPercent: options.completionPercent ?? 0,
    isFavorite: false,
    createdAt,
    updatedAt: createdAt,
    schemaVersion: 1,
  };
}

export async function createProject(project: BusinessProject): Promise<ProjectId> {
  await getDb().projects.add(project);
  return project.id;
}

export async function updateProject(
  projectId: ProjectId | string,
  updates: Partial<Omit<BusinessProject, 'id' | 'createdAt' | 'schemaVersion'>>,
): Promise<void> {
  const db = getDb();
  const existing = await db.projects.get(projectId);
  if (!existing) throw new Error(`Project not found: ${projectId}`);

  const updatedAt = nowIso();
  const nextProject: BusinessProject = {
    ...existing,
    ...updates,
    profile: updates.profile
      ? { ...existing.profile, ...updates.profile, updatedAt }
      : { ...existing.profile, updatedAt },
    updatedAt,
  };
  await db.projects.put(nextProject);
}

export async function renameProject(projectId: ProjectId | string, name: string): Promise<void> {
  const nextName = name.trim();
  if (!nextName) throw new TypeError('Project name cannot be empty');
  const project = await getProject(projectId);
  if (!project) throw new Error(`Project not found: ${projectId}`);
  await updateProject(projectId, {
    name: nextName,
    profile: { ...project.profile, name: nextName },
  });
}

export async function toggleFavorite(projectId: ProjectId | string): Promise<boolean> {
  const project = await getProject(projectId);
  if (!project) throw new Error(`Project not found: ${projectId}`);
  const isFavorite = !project.isFavorite;
  await updateProject(projectId, { isFavorite });
  return isFavorite;
}

export async function archiveProject(projectId: ProjectId | string): Promise<void> {
  await updateProject(projectId, { status: 'archived', archivedAt: nowIso() });
}

export async function restoreProject(projectId: ProjectId | string): Promise<void> {
  const project = await getProject(projectId);
  if (!project) throw new Error(`Project not found: ${projectId}`);
  const { archivedAt: _archivedAt, ...restored } = project;
  await getDb().projects.put({ ...restored, status: 'active', updatedAt: nowIso() });
}

export async function deleteProject(projectId: ProjectId | string): Promise<void> {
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
        db.plans.where('projectId').equals(projectId).delete(),
        db.canvases.where('projectId').equals(projectId).delete(),
        db.swots.where('projectId').equals(projectId).delete(),
        db.financialModels.where('projectId').equals(projectId).delete(),
        db.scenarios.where('projectId').equals(projectId).delete(),
        db.campaigns.where('projectId').equals(projectId).delete(),
        db.contentTasks.where('projectId').equals(projectId).delete(),
        db.competitors.where('projectId').equals(projectId).delete(),
        db.personas.where('projectId').equals(projectId).delete(),
        db.researchSources.where('projectId').equals(projectId).delete(),
        db.milestones.where('projectId').equals(projectId).delete(),
        db.risks.where('projectId').equals(projectId).delete(),
        db.decks.where('projectId').equals(projectId).delete(),
        db.slides.where('projectId').equals(projectId).delete(),
        db.versions.where('projectId').equals(projectId).delete(),
        db.exports.where('projectId').equals(projectId).delete(),
        db.settings.toCollection().modify((settings) => {
          if (settings.activeProjectId === projectId) settings.activeProjectId = null;
          settings.recentProjectIds = settings.recentProjectIds.filter((recentId) => recentId !== projectId);
          settings.updatedAt = nowIso();
        }),
        db.projects.delete(projectId),
      ]);
    },
  );
}

export async function duplicateProject(
  projectId: ProjectId | string,
  requestedName?: string,
): Promise<ProjectId> {
  const db = getDb();
  const source = await db.projects.get(projectId);
  if (!source) throw new Error(`Project not found: ${projectId}`);

  const duplicateId = newId<'ProjectId'>();
  const now = nowIso();
  const duplicateName = requestedName?.trim() || source.name;
  const copiedProject: BusinessProject = {
    ...source,
    id: duplicateId,
    name: duplicateName,
    profile: {
      ...source.profile,
      name: duplicateName,
      id: newId<'BusinessProfileId'>(),
      createdAt: now,
      updatedAt: now,
    },
    status: 'active',
    isFavorite: false,
    completionPercent: source.completionPercent,
    createdAt: now,
    updatedAt: now,
  };

  await db.transaction(
    'rw',
    [db.projects, db.plans, db.canvases, db.swots, db.financialModels, db.scenarios, db.decks, db.slides],
    async () => {
      const [plans, canvases, swots, models, scenarios, decks, slides] = await Promise.all([
        db.plans.where('projectId').equals(projectId).toArray(),
        db.canvases.where('projectId').equals(projectId).toArray(),
        db.swots.where('projectId').equals(projectId).toArray(),
        db.financialModels.where('projectId').equals(projectId).toArray(),
        db.scenarios.where('projectId').equals(projectId).toArray(),
        db.decks.where('projectId').equals(projectId).toArray(),
        db.slides.where('projectId').equals(projectId).toArray(),
      ]);

      const deckIdMap = new Map(decks.map((deck) => [deck.id, crypto.randomUUID()]));
      const slideIdMap = new Map(slides.map((slide) => [slide.id, crypto.randomUUID()]));
      const planIdMap = new Map(plans.map((plan) => [plan.id, crypto.randomUUID()]));
      const canvasIdMap = new Map(canvases.map((canvas) => [canvas.id, crypto.randomUUID()]));
      const swotIdMap = new Map(swots.map((swot) => [swot.id, crypto.randomUUID()]));
      const modelIdMap = new Map(models.map((model) => [model.id, crypto.randomUUID()]));

      await db.projects.add(copiedProject);
      await Promise.all([
        db.plans.bulkPut(plans.map((plan) => ({
          ...plan,
          id: planIdMap.get(plan.id) ?? crypto.randomUUID(),
          projectId: duplicateId,
          createdAt: now,
          updatedAt: now,
          sections: plan.sections.map((section) => ({
            ...section,
            id: crypto.randomUUID() as typeof section.id,
            projectId: duplicateId,
            createdAt: now,
            updatedAt: now,
          })),
        }))),
        db.canvases.bulkPut(canvases.map((canvas) => ({
          ...canvas,
          id: canvasIdMap.get(canvas.id) ?? crypto.randomUUID(),
          projectId: duplicateId,
          createdAt: now,
          updatedAt: now,
          notes: canvas.notes.map((note) => ({
            ...note,
            id: crypto.randomUUID() as typeof note.id,
            projectId: duplicateId,
            createdAt: now,
            updatedAt: now,
          })),
        }))),
        db.swots.bulkPut(swots.map((swot) => ({
          ...swot,
          id: swotIdMap.get(swot.id) ?? crypto.randomUUID(),
          projectId: duplicateId,
          createdAt: now,
          updatedAt: now,
          items: swot.items.map((item) => ({
            ...item,
            id: crypto.randomUUID() as typeof item.id,
            projectId: duplicateId,
            createdAt: now,
            updatedAt: now,
          })),
        }))),
        db.financialModels.bulkPut(models.map((model) => ({
          ...model,
          id: modelIdMap.get(model.id) ?? crypto.randomUUID(),
          projectId: duplicateId,
          createdAt: now,
          updatedAt: now,
          capitalItems: model.capitalItems.map((item) => ({
            ...item,
            id: crypto.randomUUID() as typeof item.id,
            projectId: duplicateId,
            createdAt: now,
            updatedAt: now,
          })),
          revenueStreams: model.revenueStreams.map((stream) => ({
            ...stream,
            id: crypto.randomUUID() as typeof stream.id,
            projectId: duplicateId,
            createdAt: now,
            updatedAt: now,
          })),
          expenses: model.expenses.map((expense) => ({
            ...expense,
            id: crypto.randomUUID() as typeof expense.id,
            projectId: duplicateId,
            createdAt: now,
            updatedAt: now,
          })),
          payroll: model.payroll.map((person) => ({
            ...person,
            id: crypto.randomUUID() as typeof person.id,
            projectId: duplicateId,
            createdAt: now,
            updatedAt: now,
          })),
          assumptions: {
            ...model.assumptions,
            id: crypto.randomUUID(),
            projectId: duplicateId,
            createdAt: now,
            updatedAt: now,
          },
        }))),
        db.scenarios.bulkPut(scenarios.map((scenario) => ({
          ...scenario,
          id: crypto.randomUUID() as typeof scenario.id,
          projectId: duplicateId,
          createdAt: now,
          updatedAt: now,
          overrides: {
            ...scenario.overrides,
            id: crypto.randomUUID(),
            projectId: duplicateId,
            createdAt: now,
            updatedAt: now,
          },
        }))),
        db.decks.bulkPut(decks.map((deck) => ({
          ...deck,
          id: deckIdMap.get(deck.id) ?? crypto.randomUUID(),
          projectId: duplicateId,
          slideIds: deck.slideIds.flatMap((id) => {
            const mappedId = slideIdMap.get(id);
            return mappedId ? [mappedId as typeof id] : [];
          }),
          createdAt: now,
          updatedAt: now,
        }))),
        db.slides.bulkPut(slides.map((slide) => ({
          ...slide,
          id: (slideIdMap.get(slide.id) ?? crypto.randomUUID()) as typeof slide.id,
          deckId: deckIdMap.get(slide.deckId) ?? slide.deckId,
          projectId: duplicateId,
          createdAt: now,
          updatedAt: now,
        }))),
      ]);
    },
  );

  return duplicateId;
}
