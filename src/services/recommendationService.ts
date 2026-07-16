import { recommendProduct } from '@/domain/cart/recommendations';
import type { CartRecommendation } from '@/domain/cart/types';
import type { BudgetMode, IngredientNeed } from '@/domain/recipes/types';
import type { SwiggyProvider } from '@/services/swiggy/SwiggyProvider';
import { CommerceProviderError, type CartSnapshot } from '@/services/swiggy/types';

export async function buildCartRecommendations(input: {
  readonly provider: SwiggyProvider;
  readonly addressId: string;
  readonly needs: readonly IngredientNeed[];
  readonly budgetMode: BudgetMode;
}): Promise<readonly CartRecommendation[]> {
  const recommendations: CartRecommendation[] = [];
  for (const need of input.needs) {
    const query = need.ingredient.searchTerms[0] ?? need.ingredient.name;
    const candidates = await input.provider.searchProducts({ addressId: input.addressId, query });
    const recommendation = recommendProduct(need, candidates, input.budgetMode);
    if (!recommendation) {
      throw new CommerceProviderError(
        'product_not_found',
        `No demo product matches ${need.ingredient.name}.`,
      );
    }
    recommendations.push(recommendation);
  }
  return recommendations;
}

export async function prepareDemoCart(input: {
  readonly provider: SwiggyProvider;
  readonly addressId: string;
  readonly recommendations: readonly CartRecommendation[];
}): Promise<CartSnapshot> {
  await input.provider.getCart();
  await input.provider.replaceCart({
    selectedAddressId: input.addressId,
    items: input.recommendations.map((recommendation) => ({
      spinId: recommendation.variant.spinId,
      quantity: recommendation.quantity,
    })),
  });
  return input.provider.getCart();
}
