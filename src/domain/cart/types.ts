import type { IngredientNeed } from '@/domain/recipes/types';

export interface ProductVariant {
  readonly spinId: string;
  readonly label: string;
  readonly packQuantity: number;
  readonly unit: IngredientNeed['unit'];
  readonly pricePaise: number;
  readonly inStock: boolean;
}

export interface ProductCandidate {
  readonly productId: string;
  readonly ingredientId: string;
  readonly displayName: string;
  readonly brand: string;
  readonly searchTerms: readonly string[];
  readonly variants: readonly ProductVariant[];
}

export interface CartRecommendation {
  readonly need: IngredientNeed;
  readonly product: ProductCandidate;
  readonly variant: ProductVariant;
  readonly quantity: number;
  readonly wasteQuantity: number;
  readonly reason: string;
  readonly lineTotalPaise: number;
}
