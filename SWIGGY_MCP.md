# Swiggy MCP integration notes

## Purpose

This file captures how CIY should think about future Swiggy integration.

## Relevant Instamart tools

Discovery:
- get_addresses
- search_products
- your_go_to_items
- create_address
- delete_address

Cart:
- get_cart
- update_cart
- clear_cart

Order:
- checkout

Tracking:
- get_orders
- get_order_details
- track_order

Support:
- report_error

## Live-flow rules

### Address selection
Address must be resolved before product search.

### Product search
Search before cart mutation.
Select a specific variant, not only a parent product.

### Variant handling
Store both:
- product-level display metadata
- variant-level cart metadata

The important cart-level identifier is `spinId`.

### Cart mutation
Treat cart replacement as full-cart replacement.
Before mutating:
1. fetch current cart
2. decide whether to preserve existing items
3. confirm intent
4. update cart
5. re-fetch cart

### Checkout
Never blind-retry checkout on transient failure.
Check order state first.

### Tracking
Do not poll too aggressively.

## Auth notes for future live mode

- OAuth 2.1 with PKCE
- no static API key model
- access token lifecycle must be handled safely
- secure storage only
- exact-match redirect URIs for production callbacks

## Demo implementation rule

Until Builders Club access is granted:
- do not fake a “live” logo or claim real Instamart access
- explicitly label the flow as demo or mock if needed
- keep contracts realistic so the adapter swap later is easy

## Product-specific integration decisions

### Ingredient-to-search query mapping
For each canonical ingredient, support:
- primary search query
- synonym queries
- preferred brands
- fallback generic query

### Matching policy
Rank candidate variants by:
- semantic match to ingredient
- quantity closeness
- waste score
- budget score
- diet suitability
- user brand preference

### Cart explanation
Users should see why each product variant was chosen:
- best quantity match
- cheapest option
- low waste
- preferred brand
- best available alternative

## Error handling policy

Map live errors into user-readable states:
- out of stock
- address not serviceable
- minimum order not met
- cart expired
- auth expired
- upstream issue
