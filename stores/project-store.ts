'use client';

import { create } from 'zustand';

import type { BusinessProject } from '@/types/domain';
import type { ProjectId } from '@/types/ids';

export interface ProjectState {
  projects: BusinessProject[];
  loaded: boolean;
  loading: boolean;
  error: string | null;
  setProjects: (projects: BusinessProject[]) => void;
  upsert: (project: BusinessProject) => void;
  remove: (projectId: ProjectId | string) => void;
  setLoaded: (loaded: boolean) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  projects: [],
  loaded: false,
  loading: false,
  error: null,
  setProjects: (projects) => set({ projects, loaded: true, loading: false, error: null }),
  upsert: (project) => set((state) => {
    const existingIndex = state.projects.findIndex((entry) => entry.id === project.id);
    const projects = existingIndex === -1
      ? [...state.projects, project]
      : state.projects.map((entry) => (entry.id === project.id ? project : entry));
    return { projects };
  }),
  remove: (projectId) => set((state) => ({
    projects: state.projects.filter((project) => project.id !== projectId),
  })),
  setLoaded: (loaded) => set({ loaded }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error, loading: false }),
}));
