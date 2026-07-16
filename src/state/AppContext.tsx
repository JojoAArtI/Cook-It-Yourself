import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';

import { cookingSessionReducer, createCookingSession, resolveTimer } from '@/domain/cooking/session';
import type { CookingSession, CookingSessionAction } from '@/domain/cooking/types';
import { getMissingIngredients, scaleRecipeIngredients } from '@/domain/recipes/recipeMath';
import type { RecipeCustomization } from '@/domain/recipes/types';
import type { CartRecommendation } from '@/domain/cart/types';
import { defaultRecipeCustomization, paneerButterMasalaRecipe } from '@/fixtures/paneerButterMasala';
import { buildCartRecommendations, prepareDemoCart } from '@/services/recommendationService';
import { MockSwiggyProvider } from '@/services/swiggy';
import type { CartSnapshot } from '@/services/swiggy/types';
import { AsyncSessionStorage, type SessionStorage } from '@/state/sessionStorage';

const mockProvider = new MockSwiggyProvider();
const sessionStorage = new AsyncSessionStorage();

interface AppState {
  readonly customization: RecipeCustomization;
  readonly recommendations: readonly CartRecommendation[];
  readonly cart: CartSnapshot | null;
  readonly cookingSession: CookingSession | null;
  readonly hydrated: boolean;
  readonly commerceBusy: boolean;
  readonly errorMessage: string | null;
}

type AppAction =
  | { readonly type: 'customize'; readonly customization: RecipeCustomization }
  | { readonly type: 'commerceStarted' }
  | { readonly type: 'recommendationsLoaded'; readonly recommendations: readonly CartRecommendation[] }
  | { readonly type: 'cartPrepared'; readonly cart: CartSnapshot }
  | { readonly type: 'commerceFailed'; readonly message: string }
  | { readonly type: 'sessionHydrated'; readonly session: CookingSession | null }
  | { readonly type: 'sessionChanged'; readonly session: CookingSession | null };

const initialState: AppState = {
  customization: defaultRecipeCustomization,
  recommendations: [],
  cart: null,
  cookingSession: null,
  hydrated: false,
  commerceBusy: false,
  errorMessage: null,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'customize':
      return { ...state, customization: action.customization, recommendations: [], cart: null };
    case 'commerceStarted':
      return { ...state, commerceBusy: true, errorMessage: null };
    case 'recommendationsLoaded':
      return { ...state, commerceBusy: false, recommendations: action.recommendations };
    case 'cartPrepared':
      return { ...state, commerceBusy: false, cart: action.cart };
    case 'commerceFailed':
      return { ...state, commerceBusy: false, errorMessage: action.message };
    case 'sessionHydrated':
      return { ...state, hydrated: true, cookingSession: action.session };
    case 'sessionChanged':
      return { ...state, cookingSession: action.session };
  }
}

interface AppContextValue extends AppState {
  readonly recipe: typeof paneerButterMasalaRecipe;
  readonly scaledIngredients: ReturnType<typeof scaleRecipeIngredients>;
  readonly missingIngredients: ReturnType<typeof getMissingIngredients>;
  updateCustomization(patch: Partial<RecipeCustomization>): void;
  togglePantryIngredient(ingredientId: string): void;
  loadRecommendations(): Promise<void>;
  prepareCart(): Promise<void>;
  startCooking(): CookingSession;
  updateCooking(action: CookingSessionAction): void;
  clearCookingSession(): Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({
  children,
  storage = sessionStorage,
}: {
  readonly children: React.ReactNode;
  readonly storage?: SessionStorage;
}) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    void storage.load().then((stored) => {
      const session = stored?.timer
        ? { ...stored, timer: resolveTimer(stored.timer, Date.now()) }
        : stored;
      dispatch({ type: 'sessionHydrated', session });
    });
  }, [storage]);

  useEffect(() => {
    if (!state.hydrated) return;
    if (state.cookingSession) {
      void storage.save(state.cookingSession);
    } else {
      void storage.clear();
    }
  }, [state.cookingSession, state.hydrated, storage]);

  const scaledIngredients = useMemo(
    () => scaleRecipeIngredients(paneerButterMasalaRecipe, state.customization),
    [state.customization],
  );
  const missingIngredients = useMemo(
    () => getMissingIngredients(scaledIngredients, state.customization),
    [scaledIngredients, state.customization],
  );

  const updateCustomization = useCallback((patch: Partial<RecipeCustomization>) => {
    dispatch({ type: 'customize', customization: { ...state.customization, ...patch } });
  }, [state.customization]);

  const togglePantryIngredient = useCallback((ingredientId: string) => {
    const pantryIds = new Set(state.customization.pantryIngredientIds);
    if (pantryIds.has(ingredientId)) pantryIds.delete(ingredientId);
    else pantryIds.add(ingredientId);
    updateCustomization({ pantryIngredientIds: [...pantryIds] });
  }, [state.customization.pantryIngredientIds, updateCustomization]);

  const loadRecommendations = useCallback(async () => {
    dispatch({ type: 'commerceStarted' });
    try {
      const addresses = await mockProvider.getAddresses();
      const address = addresses[0];
      if (!address) throw new Error('No demo address is available.');
      const recommendations = await buildCartRecommendations({
        provider: mockProvider,
        addressId: address.id,
        needs: missingIngredients,
        budgetMode: state.customization.budgetMode,
      });
      dispatch({ type: 'recommendationsLoaded', recommendations });
    } catch (error) {
      dispatch({ type: 'commerceFailed', message: error instanceof Error ? error.message : 'Unable to load demo products.' });
    }
  }, [missingIngredients, state.customization.budgetMode]);

  const prepareCart = useCallback(async () => {
    dispatch({ type: 'commerceStarted' });
    try {
      const addresses = await mockProvider.getAddresses();
      const address = addresses[0];
      if (!address) throw new Error('No demo address is available.');
      const cart = await prepareDemoCart({
        provider: mockProvider,
        addressId: address.id,
        recommendations: state.recommendations,
      });
      dispatch({ type: 'cartPrepared', cart });
    } catch (error) {
      dispatch({ type: 'commerceFailed', message: error instanceof Error ? error.message : 'Unable to prepare the demo cart.' });
    }
  }, [state.recommendations]);

  const startCooking = useCallback(() => {
    const now = Date.now();
    const session = createCookingSession({
      id: `cook_${now}`,
      dishId: paneerButterMasalaRecipe.dish.id,
      customization: state.customization,
      now,
    });
    dispatch({ type: 'sessionChanged', session });
    return session;
  }, [state.customization]);

  const updateCooking = useCallback((action: CookingSessionAction) => {
    if (!state.cookingSession) return;
    dispatch({ type: 'sessionChanged', session: cookingSessionReducer(state.cookingSession, action) });
  }, [state.cookingSession]);

  const clearCookingSession = useCallback(async () => {
    dispatch({ type: 'sessionChanged', session: null });
    await storage.clear();
  }, [storage]);

  const value = useMemo<AppContextValue>(() => ({
    ...state,
    recipe: paneerButterMasalaRecipe,
    scaledIngredients,
    missingIngredients,
    updateCustomization,
    togglePantryIngredient,
    loadRecommendations,
    prepareCart,
    startCooking,
    updateCooking,
    clearCookingSession,
  }), [
    state, scaledIngredients, missingIngredients, updateCustomization, togglePantryIngredient,
    loadRecommendations, prepareCart, startCooking, updateCooking, clearCookingSession,
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider.');
  return context;
}
