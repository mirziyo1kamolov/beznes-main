import type { PitchDeck } from '@/types/domain';
import type { ProjectId } from '@/types/ids';
import { getDb } from '@/lib/storage/db';
import { nowIso } from './projects';

export async function getDeck(projectId: ProjectId | string): Promise<PitchDeck | undefined> {
  return getDb().decks.where('projectId').equals(projectId).first();
}

export async function saveDeck(deck: PitchDeck): Promise<void> {
  await getDb().decks.put({ ...deck, updatedAt: nowIso() });
}
