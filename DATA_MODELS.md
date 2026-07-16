# Data models

## Dish

```json
{
  "id": "dish_paneer_butter_masala",
  "name": "Paneer Butter Masala",
  "slug": "paneer-butter-masala",
  "cuisine": "North Indian",
  "difficulty": "medium",
  "baseServings": 4,
  "estimatedCookMinutes": 45,
  "estimatedPrepMinutes": 20,
  "tags": ["vegetarian", "curry", "popular"],
  "heroImage": "local-or-remote-image-ref"
}
```

## Recipe boundaries

- `Dish` contains browse/detail metadata only.
- `Recipe` owns canonical ingredient references, base quantities, equipment, and structured cooking steps.
- `RecipeCustomization` stores servings, spice, pantry IDs, budget mode, diet compatibility, and time mode.
- `ScaledRecipeIngredient` and `IngredientNeed` are derived values and are not stored as provider payloads.
- Quantities remain numeric in canonical units (`g`, `ml`, `tsp`, `tbsp`, `piece`) until UI formatting.

## Commerce boundaries

- `ProductCandidate` and `ProductVariant` are CIY commerce models, not Instamart response types.
- `ProductVariant.spinId` is the variant-level cart identifier required by the verified future adapter contract.
- `CartRecommendation` connects an ingredient need to a reviewed product variant, pack count, waste quantity, reason, and line total.
- `CartSnapshot` is provider-authoritative. All monetary values use integer paise.

## Cooking session

```json
{
  "id": "cook_...",
  "dishId": "dish_paneer_butter_masala",
  "currentStepIndex": 1,
  "completedStepIds": ["step_prep"],
  "timer": {
    "stepId": "step_aromatics",
    "durationSeconds": 480,
    "remainingSeconds": 420,
    "status": "running",
    "endsAtEpochMs": 1770000000000
  },
  "status": "active"
}
```

The persisted object also contains the immutable customization snapshot and start/update timestamps. Invalid or corrupt stored sessions are deleted instead of partially restored.
