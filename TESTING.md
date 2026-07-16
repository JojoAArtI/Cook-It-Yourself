# Testing strategy

## What must be tested first

### Domain logic
- servings scaling
- unit conversions
- pantry subtraction
- substitution ranking
- cart recommendation generation

### UI logic
- dish customization state
- cooking step progression
- timer behavior
- recovery after app background/foreground transitions

### Provider logic
- mock provider determinism
- live provider request mapping
- cart merge safeguards
- error translation

## Test pyramid

### Unit tests
Most important layer.
Cover recipe engine and ingredient logic heavily.

### Integration tests
Cover:
- dish -> plan
- plan -> missing ingredients
- missing ingredients -> cart recommendation
- cooking session start -> step progression

### End-to-end tests
Cover the golden demo path:
- home
- dish detail
- customize
- buy ingredients
- start cook
- finish flow

## Failure cases to simulate

- no pantry items selected
- no product matches
- minimum order not met
- out-of-stock ingredient
- address unavailable
- expired auth in live mode
- duplicate-tap during cart action
- timer interruption
# Testing CIY

## Prerequisites

Use Node.js 22.13 or newer and install the locked npm dependencies:

```bash
npm install
```

## Automated checks

```bash
npm run typecheck
npm run lint
npm test
npm run export:android
```

The Jest suite uses `jest-expo` and React Native Testing Library. Tests are colocated in `__tests__` folders and cover:

- serving scaling, spice modifiers, pantry subtraction, validation, and formatting
- low-waste versus lowest-total product ranking
- address-aware mock search and full-cart replacement
- recommendation orchestration and post-mutation cart re-fetch
- cooking step progression and timestamp-based timer behavior
- valid session restoration and corrupt-storage recovery
- Home navigation, dish customization, cart preparation, and cooking progression

Tests must remain deterministic and may not require network access, live Swiggy credentials, a real delivery address, or wall-clock waiting.

## Manual Android acceptance

1. Start the app and confirm the Home, Cook, and Profile tabs render.
2. Open Paneer Butter Masala and change servings from four to two.
3. Change spice level and toggle at least one pantry ingredient.
4. Open Cart Preview and confirm pantry items are separated from missing items.
5. Switch between Low waste and Lowest total and confirm the cart is still clearly labelled as a demo.
6. Prepare the demo cart; confirm the success copy says nothing was ordered.
7. Start Cooking Mode, complete the first step, start the eight-minute timer, pause it, resume it, and add one minute.
8. Restart the app and resume the same step from the Cook tab.
9. Complete all steps and clear the finished session.

## Live-provider safety

No test should weaken `LiveSwiggyMcpProvider` into a fake success path. Live tests must wait for official access and should be added as separate integration tests after re-verifying the current Builders Club documentation.
