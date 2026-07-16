import AsyncStorage from '@react-native-async-storage/async-storage';

import { createCookingSession } from '@/domain/cooking/session';
import { defaultRecipeCustomization } from '@/fixtures/paneerButterMasala';
import { AsyncSessionStorage, COOKING_SESSION_STORAGE_KEY } from '@/state/sessionStorage';

describe('AsyncSessionStorage', () => {
  beforeEach(() => AsyncStorage.clear());

  it('round-trips a valid active session', async () => {
    const storage = new AsyncSessionStorage();
    const session = createCookingSession({ id: 'session', dishId: 'dish', customization: defaultRecipeCustomization, now: 10 });
    await storage.save(session);
    await expect(storage.load()).resolves.toEqual(session);
  });

  it('discards corrupt stored data', async () => {
    const storage = new AsyncSessionStorage();
    await AsyncStorage.setItem(COOKING_SESSION_STORAGE_KEY, '{not-json');
    await expect(storage.load()).resolves.toBeNull();
    await expect(AsyncStorage.getItem(COOKING_SESSION_STORAGE_KEY)).resolves.toBeNull();
  });
});
