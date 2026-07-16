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

### Live mode
Map exactly to Swiggy MCP behavior.
Never assume unsupported parameters.
Always re-read official docs before changing adapter contracts.

## Important state boundaries

### App UI state
Transient screen state.
Safe to reset.

### Cooking session state
Current dish, current step, active timers, pantry status.
Should be recoverable.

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
