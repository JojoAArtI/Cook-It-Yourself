import type { Ingredient, IngredientUnit } from '@/domain/ingredients/types';

export type SpiceLevel = 'mild' | 'medium' | 'hot';
export type BudgetMode = 'value' | 'balanced';
export type DietPreference = 'vegetarian';
export type TimeMode = 'standard';

export interface Dish {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly cuisine: string;
  readonly difficulty: 'easy' | 'medium' | 'hard';
  readonly baseServings: number;
  readonly estimatedPrepMinutes: number;
  readonly estimatedCookMinutes: number;
  readonly estimatedCostPerServingPaise: number;
  readonly tags: readonly string[];
  readonly heroImageKey: 'paneer-butter-masala';
  readonly summary: string;
}

export interface RecipeIngredient {
  readonly ingredientId: string;
  readonly quantity: number;
  readonly unit: IngredientUnit;
  readonly pantryEligible: boolean;
  readonly spiceSensitive?: boolean;
  readonly note?: string;
}

export interface RecipeCustomization {
  readonly servings: number;
  readonly spiceLevel: SpiceLevel;
  readonly pantryIngredientIds: readonly string[];
  readonly budgetMode: BudgetMode;
  readonly dietPreference: DietPreference;
  readonly timeMode: TimeMode;
}

export interface CookingStep {
  readonly id: string;
  readonly title: string;
  readonly instruction: string;
  readonly expectedMinutes: number;
  readonly ingredientIds: readonly string[];
  readonly equipment: readonly string[];
  readonly visualCue: string;
  readonly rescueTip: string;
  readonly timerSeconds?: number;
}

export interface Recipe {
  readonly dish: Dish;
  readonly ingredients: readonly Ingredient[];
  readonly recipeIngredients: readonly RecipeIngredient[];
  readonly equipment: readonly string[];
  readonly steps: readonly CookingStep[];
}

export interface ScaledRecipeIngredient extends RecipeIngredient {
  readonly ingredient: Ingredient;
  readonly scaledQuantity: number;
}

export interface IngredientNeed extends ScaledRecipeIngredient {
  readonly sourceServings: number;
}
