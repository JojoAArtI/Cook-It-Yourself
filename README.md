# CIY

Cook It Yourself.

CIY is a standalone React Native app for discovering dishes, personalizing recipes, buying missing ingredients through Swiggy Instamart, and following interactive cooking steps.

## What the app does

A user can:
- browse dish categories
- open a dish detail page
- personalize by servings, spice level, dietary preferences, pantry state, time, and budget
- see a scaled ingredient list
- add missing ingredients to an Instamart-ready cart
- follow an interactive guided cooking flow with timers and step states

## Current build strategy

We are building in two phases:

### Phase A
Demo-first, mock-first.
No live Swiggy credentials required.
Use local mock adapters and seeded recipe data.

### Phase B
Replace mocks with a real Swiggy MCP adapter once Builders Club access is granted.

## Non-goals for the first MVP

- social feed
- ratings and reviews
- user-generated recipes
- subscriptions or meal plans
- complicated nutrition coaching
- web dashboard
- iOS-first polish before Android flow is stable

## Core product thesis

Recipe apps stop at instructions.
Food delivery apps stop at ordering.
CIY connects dish discovery, pantry-aware recipe planning, ingredient buying, and execution in the kitchen.

## Primary flows

1. Discover dish
2. Personalize dish
3. Generate cooking plan
4. Buy missing ingredients
5. Cook interactively
6. Handle cooking help and substitutions

## Tech direction

- Expo SDK 57 / React Native 0.86 mobile app
- Expo Router with a three-tab Android-first shell
- strict TypeScript
- modular domain-driven app structure
- mock Swiggy provider first
- real Swiggy MCP provider later
- backend-for-frontend for orchestration and auth handling

## Running the foundation

Prerequisites:

- Node.js 22.13 or newer (Node 22 LTS is recommended)
- npm
- Android Studio/emulator, or another Expo-compatible development target

```bash
npm install
npm run android
```

Other useful commands:

```bash
npm run typecheck
npm run lint
npm test
npm run export:android
```

The current app is deliberately **Demo Mode only**. Dish data, product matches, the address, and the cart are deterministic local fixtures. Preparing the cart does not authenticate with Swiggy, mutate a real Instamart cart, place an order, or initiate payment.

## Implemented demo flow

1. Open the featured Paneer Butter Masala dish.
2. Change servings, spice level, pantry items, and shopping preference.
3. Review scaled ingredients and deterministic mock product variants.
4. Prepare a full-replacement demo cart and re-read its server-style snapshot.
5. Start Cooking Mode, progress through structured steps, and use step timers.
6. Resume the locally persisted session from the Cook tab after a restart.
