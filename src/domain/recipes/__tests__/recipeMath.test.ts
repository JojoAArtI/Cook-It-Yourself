import { formatQuantity, getMissingIngredients, scaleRecipeIngredients } from '@/domain/recipes/recipeMath';
import { defaultRecipeCustomization, paneerButterMasalaRecipe } from '@/fixtures/paneerButterMasala';

describe('recipe math', () => {
  it.each([
    [2, 200],
    [4, 400],
    [6, 600],
  ])('scales paneer for %i servings', (servings, expectedGrams) => {
    const scaled = scaleRecipeIngredients(paneerButterMasalaRecipe, {
      ...defaultRecipeCustomization,
      servings,
    });
    expect(scaled.find((item) => item.ingredientId === 'paneer')?.scaledQuantity).toBe(expectedGrams);
  });

  it('applies spice level only to spice-sensitive ingredients', () => {
    const mild = scaleRecipeIngredients(paneerButterMasalaRecipe, {
      ...defaultRecipeCustomization,
      spiceLevel: 'mild',
    });
    const hot = scaleRecipeIngredients(paneerButterMasalaRecipe, {
      ...defaultRecipeCustomization,
      spiceLevel: 'hot',
    });
    expect(mild.find((item) => item.ingredientId === 'chilli')?.scaledQuantity).toBe(1);
    expect(hot.find((item) => item.ingredientId === 'chilli')?.scaledQuantity).toBe(3);
    expect(hot.find((item) => item.ingredientId === 'paneer')?.scaledQuantity).toBe(400);
  });

  it('subtracts selected pantry ingredients but keeps required shopping items', () => {
    const customization = {
      ...defaultRecipeCustomization,
      pantryIngredientIds: ['tomato', 'salt', 'paneer'],
    };
    const missing = getMissingIngredients(
      scaleRecipeIngredients(paneerButterMasalaRecipe, customization),
      customization,
    );
    expect(missing.map((item) => item.ingredientId)).not.toContain('tomato');
    expect(missing.map((item) => item.ingredientId)).not.toContain('salt');
    expect(missing.map((item) => item.ingredientId)).toContain('paneer');
  });

  it('rejects invalid serving counts and formats user-facing units', () => {
    expect(() => scaleRecipeIngredients(paneerButterMasalaRecipe, {
      ...defaultRecipeCustomization,
      servings: 0,
    })).toThrow(RangeError);
    expect(formatQuantity(1, 'piece')).toBe('1 piece');
    expect(formatQuantity(1.5, 'tsp')).toBe('1.5 tsp');
  });
});
