import { calculateRecommendationTotal, recommendProduct } from '@/domain/cart/recommendations';
import type { ProductCandidate } from '@/domain/cart/types';
import { scaleRecipeIngredients } from '@/domain/recipes/recipeMath';
import type { IngredientNeed } from '@/domain/recipes/types';
import { defaultRecipeCustomization, paneerButterMasalaRecipe } from '@/fixtures/paneerButterMasala';

const products = [
  {
    productId: 'cheap', ingredientId: 'paneer', displayName: 'Value paneer', brand: 'A', searchTerms: ['paneer'],
    variants: [{ spinId: 'cheap_500', label: '500 g', packQuantity: 500, unit: 'g', pricePaise: 10000, inStock: true }],
  },
  {
    productId: 'exact', ingredientId: 'paneer', displayName: 'Exact paneer', brand: 'B', searchTerms: ['paneer'],
    variants: [{ spinId: 'exact_400', label: '400 g', packQuantity: 400, unit: 'g', pricePaise: 12000, inStock: true }],
  },
] as const satisfies readonly ProductCandidate[];

function paneerNeed(): IngredientNeed {
  const item = scaleRecipeIngredients(paneerButterMasalaRecipe, defaultRecipeCustomization)
    .find((ingredient) => ingredient.ingredientId === 'paneer');
  if (!item) throw new Error('Missing paneer fixture.');
  return { ...item, sourceServings: 4 };
}

describe('cart recommendation ranking', () => {
  it('uses price first in value mode and waste first in balanced mode', () => {
    const value = recommendProduct(paneerNeed(), products, 'value');
    const balanced = recommendProduct(paneerNeed(), products, 'balanced');
    expect(value?.variant.spinId).toBe('cheap_500');
    expect(balanced?.variant.spinId).toBe('exact_400');
    expect(balanced?.wasteQuantity).toBe(0);
  });

  it('calculates recommendation totals in paise', () => {
    const recommendation = recommendProduct(paneerNeed(), products, 'balanced');
    expect(recommendation && calculateRecommendationTotal([recommendation])).toBe(12000);
  });
});
