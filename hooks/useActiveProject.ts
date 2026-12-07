'use client';

import { useLiveQuery } from 'dexie-react-hooks';

import { getProject } from '@/lib/storage/repositories/projects';
import { useSettingsStore } from '@/stores/settings-store';
import type { BusinessProject } from '@/types/domain';

interface ActiveProjectQuery {
  project: BusinessProject | null;
  error: Error | null;
}

export interface ActiveProjectResult extends ActiveProjectQuery {
  loading: boolean;
}

export function useActiveProject(): ActiveProjectResult {
  const projectId = useSettingsStore((state) => state.activeProjectId);
  const result = useLiveQuery<ActiveProjectQuery>(
    async () => {
      if (!projectId) return { project: null, error: null };
      try {
        return { project: (await getProject(projectId)) ?? null, error: null };
      } catch (error) {
        return {
          project: null,
          error: error instanceof Error ? error : new Error(String(error)),
        };
      }
    },
    [projectId],
  );

  return {
    project: result?.project ?? null,
    loading: projectId !== null && result === undefined,
    error: result?.error ?? null,
  };
}
