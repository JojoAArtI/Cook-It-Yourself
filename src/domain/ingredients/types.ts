export type IngredientUnit = 'g' | 'ml' | 'tsp' | 'tbsp' | 'piece';

export type IngredientCategory =
  | 'produce'
  | 'dairy'
  | 'pantry'
  | 'spice'
  | 'herb';

export interface Ingredient {
  readonly id: string;
  readonly name: string;
  readonly category: IngredientCategory;
  readonly searchTerms: readonly string[];
  readonly dietaryTags: readonly ('vegetarian' | 'vegan')[];
}
