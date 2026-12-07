'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { AppSettings, LocaleCode } from '@/types/domain';
import type { ProjectId } from '@/types/ids';

interface PersistedPreferences {
  locale: LocaleCode;
  theme: AppSettings['theme'];
  activeProjectId: ProjectId | null;
  recentProjectIds: ProjectId[];
}

interface SettingsState extends PersistedPreferences {
  setLocale: (locale: LocaleCode) => void;
  setTheme: (theme: AppSettings['theme']) => void;
  setActiveProjectId: (projectId: ProjectId | null) => void;
  pushRecentProject: (projectId: ProjectId) => void;
  hydrate: (settings: AppSettings) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist<SettingsState, [], [], PersistedPreferences>(
    (set) => ({
      locale: 'uz',
      theme: 'system',
      activeProjectId: null,
      recentProjectIds: [],
      setLocale: (locale) => set({ locale }),
      setTheme: (theme) => set({ theme }),
      setActiveProjectId: (activeProjectId) => set({ activeProjectId }),
      pushRecentProject: (projectId) => set((state) => ({
        recentProjectIds: [
          projectId,
          ...state.recentProjectIds.filter((recentId) => recentId !== projectId),
        ].slice(0, 6),
      })),
      hydrate: (settings) => set({
        locale: settings.locale,
        theme: settings.theme,
        activeProjectId: settings.activeProjectId,
        recentProjectIds: settings.recentProjectIds,
      }),
    }),
    {
      name: 'biznesai-settings',
      partialize: ({ locale, theme, activeProjectId, recentProjectIds }) => ({
        locale,
        theme,
        activeProjectId,
        recentProjectIds,
      }),
    },
  ),
);
