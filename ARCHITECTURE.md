# Architecture

## High-level structure

CIY is split into four layers:

1. Mobile app
2. Application backend
3. Recipe and ingredient domain engine
4. Swiggy integration adapter

## Mobile app responsibilities

- browsing
- search
- user preferences
- pantry input
- recipe session rendering
- timers
- cooking progress
- local caching of current recipe session

## Implemented mobile foundation

The current repository contains an Expo SDK 57 client. It does not contain the future application backend yet.

- `src/app` contains thin Expo Router route entries and the Home, Cook, and Profile tab shell.
- `src/features` contains screen composition and interaction state bindings.
- `src/domain` contains framework-independent recipe, ingredient, recommendation, and cooking-session logic.
- `src/services/swiggy` contains the commerce port and mock/live provider implementations.
- `src/state` owns app coordination and versioned cooking-session persistence.
- `src/ui` contains design tokens and reusable app-native components.

Route parameters carry stable dish/session IDs only. Recipe customization, recommendations, the cart snapshot, and cooking progress remain outside navigation state.

## Backend responsibilities

- recipe generation orchestration
- user preference persistence
- dish catalog APIs
- ingredient-to-product matching
- mock/live provider selection
- future Swiggy auth handling
- observability

## Domain engine responsibilities

- canonical ingredients
- unit conversion
- serving scaling
- pantry subtraction logic
- substitution logic
- recipe step model
- dish difficulty metadata
- ingredient waste heuristics

## Swiggy adapter responsibilities

Expose an internal interface:

- getAddresses()
- searchProducts(addressId, query)
- getGoToItems(addressId)
- getCart()
- replaceCart(addressId, items)
- clearCart()
- checkout(addressId, paymentMethod?)
- getOrders()
- trackOrder(orderId, lat?, lng?)

## Adapter rules

### Mock mode
Use seeded fixtures and deterministic responses.

The implemented MVP port exposes only:

- `getAddresses()`
- `searchProducts({ addressId, query, offset? })`
- `getCart()`
- `replaceCart({ selectedAddressId, items })`
- `clearCart()`

`MockSwiggyProvider` owns an in-memory, server-style cart. `replaceCart` replaces all lines and application services re-fetch the snapshot after mutation.

### Live mode
Map exactly to Swiggy MCP behavior.
Never assume unsupported parameters.
Always re-read official docs before changing adapter contracts.

`LiveSwiggyMcpProvider` currently throws a typed `provider_unavailable` error for every method. It has no fabricated MCP client, auth shortcut, payload mapping, checkout, payment, order, or tracking behavior.

## Important state boundaries

### App UI state
Transient screen state.
Safe to reset.

### Cooking session state
Current dish, current step, active timers, pantry status.
Should be recoverable.

Only the active cooking session is persisted in AsyncStorage under `ciy.cooking-session.v1`. Running timers store an end timestamp and are reconciled on foreground/restart; the app does not rely on background JavaScript intervals.

### Cart state
Authoritative in Swiggy when live mode is enabled.
Do not assume local memory is correct.

## Suggested project modules

- `src/features/home`
- `src/features/dish`
- `src/features/cart`
- `src/features/cooking`
- `src/features/profile`
- `src/domain/recipes`
- `src/domain/ingredients`
- `src/domain/cart`
- `src/services/api`
- `src/services/swiggy`
- `src/store`
- `src/ui`

## Provider strategy

Create a provider interface first.
Do not spread mock logic across screens.

Good:
- `MockSwiggyProvider`
- `LiveSwiggyMcpProvider`

Bad:
- if/else mock logic inside UI components

## Delivery phases

### Phase A
All demo flows run through mock providers.

### Phase B
Swap provider implementation and keep UI/domain flow unchanged.

## Architecture principle

The recipe system is the product.
Swiggy integration is a commerce accelerator layered on top.
