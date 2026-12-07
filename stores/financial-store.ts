'use client';

import { create } from 'zustand';

import type { ScenarioId } from '@/types/ids';

interface FinancialState {
  activeScenarioId: ScenarioId | null;
  setActiveScenarioId: (scenarioId: ScenarioId | null) => void;
}

export const useFinancialStore = create<FinancialState>((set) => ({
  activeScenarioId: null,
  setActiveScenarioId: (activeScenarioId) => set({ activeScenarioId }),
}));
