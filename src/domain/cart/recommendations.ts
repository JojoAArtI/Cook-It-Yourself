import type { CartRecommendation, ProductCandidate, ProductVariant } from '@/domain/cart/types';
import type { BudgetMode, IngredientNeed } from '@/domain/recipes/types';

interface RankedVariant {
  readonly product: ProductCandidate;
  readonly variant: ProductVariant;
  readonly quantity: number;
  readonly wasteQuantity: number;
  readonly wasteRatio: number;
  readonly totalPaise: number;
}

function rankVariant(need: IngredientNeed, product: ProductCandidate, variant: ProductVariant): RankedVariant {
  if (variant.unit !== need.unit) {
    throw new Error(`Cannot compare ${variant.unit} with required unit ${need.unit}.`);
  }
  const quantity = Math.ceil(need.scaledQuantity / variant.packQuantity);
  const suppliedQuantity = quantity * variant.packQuantity;
  const wasteQuantity = suppliedQuantity - need.scaledQuantity;
  return {
    product,
    variant,
    quantity,
    wasteQuantity,
    wasteRatio: wasteQuantity / suppliedQuantity,
    totalPaise: quantity * variant.pricePaise,
  };
}

export function recommendProduct(
  need: IngredientNeed,
  products: readonly ProductCandidate[],
  budgetMode: BudgetMode,
): CartRecommendation | null {
  const ranked = products.flatMap((product) =>
    product.variants
      .filter((variant) => variant.inStock && variant.unit === need.unit)
      .map((variant) => rankVariant(need, product, variant)),
  );

  ranked.sort((left, right) => {
    if (budgetMode === 'value') {
      return left.totalPaise - right.totalPaise || left.wasteRatio - right.wasteRatio;
    }
    return left.wasteRatio - right.wasteRatio || left.totalPaise - right.totalPaise;
  });

  const winner = ranked[0];
  if (!winner) {
    return null;
  }

  const reason = budgetMode === 'value'
    ? 'Lowest total for the quantity you need'
    : winner.wasteQuantity === 0
      ? 'Exact quantity match with no expected waste'
      : 'Closest pack size to reduce leftover waste';

  return {
    need,
    product: winner.product,
    variant: winner.variant,
    quantity: winner.quantity,
    wasteQuantity: winner.wasteQuantity,
    reason,
    lineTotalPaise: winner.totalPaise,
  };
}

export function calculateRecommendationTotal(recommendations: readonly CartRecommendation[]): number {
  return recommendations.reduce((total, recommendation) => total + recommendation.lineTotalPaise, 0);
}
