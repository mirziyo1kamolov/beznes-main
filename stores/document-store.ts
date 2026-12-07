'use client';

import { create } from 'zustand';

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

export interface DocumentState {
  activeSectionKey: string | null;
  saveStatus: SaveStatus;
  lastSavedAt: string | null;
  setActiveSectionKey: (key: string | null) => void;
  setSaveStatus: (status: SaveStatus) => void;
  setLastSavedAt: (timestamp: string | null) => void;
}

export const useDocumentStore = create<DocumentState>((set) => ({
  activeSectionKey: null,
  saveStatus: 'idle',
  lastSavedAt: null,
  setActiveSectionKey: (activeSectionKey) => set({ activeSectionKey }),
  setSaveStatus: (saveStatus) => set({ saveStatus }),
  setLastSavedAt: (lastSavedAt) => set({ lastSavedAt }),
}));
