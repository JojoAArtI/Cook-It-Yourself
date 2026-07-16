import type {
  IngredientNeed,
  Recipe,
  RecipeCustomization,
  ScaledRecipeIngredient,
  SpiceLevel,
} from '@/domain/recipes/types';

const MIN_SERVINGS = 1;
const MAX_SERVINGS = 12;

const SPICE_MULTIPLIER = {
  mild: 0.5,
  medium: 1,
  hot: 1.5,
} as const satisfies Record<SpiceLevel, number>;

function roundQuantity(quantity: number, unit: ScaledRecipeIngredient['unit']): number {
  if (unit === 'g' || unit === 'ml') {
    return Math.round(quantity);
  }

  if (unit === 'piece') {
    return Math.round(quantity * 4) / 4;
  }

  return Math.round(quantity * 10) / 10;
}

export function scaleRecipeIngredients(
  recipe: Recipe,
  customization: RecipeCustomization,
): readonly ScaledRecipeIngredient[] {
  if (
    !Number.isInteger(customization.servings) ||
    customization.servings < MIN_SERVINGS ||
    customization.servings > MAX_SERVINGS
  ) {
    throw new RangeError(`Servings must be an integer from ${MIN_SERVINGS} to ${MAX_SERVINGS}.`);
  }

  const ingredientById = new Map(recipe.ingredients.map((ingredient) => [ingredient.id, ingredient]));
  const servingMultiplier = customization.servings / recipe.dish.baseServings;
  const spiceMultiplier = SPICE_MULTIPLIER[customization.spiceLevel];

  return recipe.recipeIngredients.map((recipeIngredient) => {
    const ingredient = ingredientById.get(recipeIngredient.ingredientId);
    if (!ingredient) {
      throw new Error(`Recipe references unknown ingredient: ${recipeIngredient.ingredientId}`);
    }

    const adjustedQuantity =
      recipeIngredient.quantity *
      servingMultiplier *
      (recipeIngredient.spiceSensitive ? spiceMultiplier : 1);

    return {
      ...recipeIngredient,
      ingredient,
      scaledQuantity: roundQuantity(adjustedQuantity, recipeIngredient.unit),
    };
  });
}

export function getMissingIngredients(
  scaledIngredients: readonly ScaledRecipeIngredient[],
  customization: RecipeCustomization,
): readonly IngredientNeed[] {
  const pantryIds = new Set(customization.pantryIngredientIds);

  return scaledIngredients
    .filter((item) => !item.pantryEligible || !pantryIds.has(item.ingredientId))
    .map((item) => ({ ...item, sourceServings: customization.servings }));
}

export function getPantryIngredients(
  scaledIngredients: readonly ScaledRecipeIngredient[],
  customization: RecipeCustomization,
): readonly ScaledRecipeIngredient[] {
  const pantryIds = new Set(customization.pantryIngredientIds);
  return scaledIngredients.filter(
    (item) => item.pantryEligible && pantryIds.has(item.ingredientId),
  );
}

export function formatQuantity(quantity: number, unit: ScaledRecipeIngredient['unit']): string {
  const display = Number.isInteger(quantity) ? quantity.toString() : quantity.toFixed(1);
  if (unit === 'piece') {
    return `${display} ${quantity === 1 ? 'piece' : 'pieces'}`;
  }
  return `${display} ${unit}`;
}
