import AsyncStorage from '@react-native-async-storage/async-storage';

import type { CookingSession } from '@/domain/cooking/types';

export const COOKING_SESSION_STORAGE_KEY = 'ciy.cooking-session.v1';

export interface SessionStorage {
  load(): Promise<CookingSession | null>;
  save(session: CookingSession): Promise<void>;
  clear(): Promise<void>;
}

function isCookingSession(value: unknown): value is CookingSession {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<CookingSession>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.dishId === 'string' &&
    typeof candidate.currentStepIndex === 'number' &&
    Array.isArray(candidate.completedStepIds) &&
    (candidate.status === 'active' || candidate.status === 'finished') &&
    typeof candidate.startedAtEpochMs === 'number' &&
    typeof candidate.updatedAtEpochMs === 'number' &&
    !!candidate.customization &&
    typeof candidate.customization === 'object'
  );
}

export class AsyncSessionStorage implements SessionStorage {
  async load(): Promise<CookingSession | null> {
    try {
      const raw = await AsyncStorage.getItem(COOKING_SESSION_STORAGE_KEY);
      if (!raw) return null;
      const parsed: unknown = JSON.parse(raw);
      if (!isCookingSession(parsed)) {
        await this.clear();
        return null;
      }
      return parsed;
    } catch {
      await this.clear();
      return null;
    }
  }

  async save(session: CookingSession): Promise<void> {
    await AsyncStorage.setItem(COOKING_SESSION_STORAGE_KEY, JSON.stringify(session));
  }

  async clear(): Promise<void> {
    await AsyncStorage.removeItem(COOKING_SESSION_STORAGE_KEY);
  }
}
