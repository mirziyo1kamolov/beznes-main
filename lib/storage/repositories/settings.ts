import type { AppSettings } from '@/types/domain';
import { getDb } from '@/lib/storage/db';
import { nowIso } from './projects';

export const DEFAULT: AppSettings = {
  id: 'app-settings',
  locale: 'uz',
  theme: 'system',
  activeProjectId: null,
  recentProjectIds: [],
  createdAt: '1970-01-01T00:00:00.000Z',
  updatedAt: '1970-01-01T00:00:00.000Z',
  schemaVersion: 1,
};

export async function getSettings(): Promise<AppSettings> {
  const db = getDb();
  const existing = await db.settings.get(DEFAULT.id);
  if (existing) return existing;
  const now = nowIso();
  const initial: AppSettings = { ...DEFAULT, createdAt: now, updatedAt: now };
  await db.settings.add(initial);
  return initial;
}

export type SettingsUpdate = Partial<Omit<AppSettings, 'id' | 'createdAt' | 'schemaVersion'>>;

export async function saveSettings(update: SettingsUpdate): Promise<AppSettings> {
  const db = getDb();
  const current = await getSettings();
  const next: AppSettings = {
    ...current,
    ...update,
    updatedAt: nowIso(),
  };
  await db.settings.put(next);
  return next;
}
