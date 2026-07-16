# Agent rules for this repository

You are working on CIY, a standalone React Native app.

## Authoritative Swiggy docs

Before writing any Swiggy-related code, verify against the official Builders Club docs:

- Index: https://mcp.swiggy.com/builders/llms.txt
- Full docs: https://mcp.swiggy.com/builders/llms-full.txt
- Per-page markdown: append `.md` to any `https://mcp.swiggy.com/builders/docs/...` URL

Examples:
- https://mcp.swiggy.com/builders/docs/start/authenticate.md
- https://mcp.swiggy.com/builders/docs/reference/instamart/search_products.md
- https://mcp.swiggy.com/builders/docs/reference/instamart/update_cart.md
- https://mcp.swiggy.com/builders/docs/reference/instamart/get_cart.md
- https://mcp.swiggy.com/builders/docs/reference/instamart/checkout.md

## Mandatory rules

1. Never invent Swiggy tool names, parameters, flows, limits, or error codes.
2. Always verify Swiggy behavior before changing MCP integration code.
3. Build against abstractions:
   - `SwiggyProvider`
   - `MockSwiggyProvider`
   - `LiveSwiggyMcpProvider`
4. Keep recipe logic independent from Swiggy-specific data.
5. Do not couple core recipe models to Instamart response shapes.
6. Treat the cart as server-authoritative in live mode.
7. Assume `update_cart` replaces the entire Instamart cart until verified otherwise.
8. Do not implement blind retries for live checkout.
9. Prefer clean, typed interfaces and small modules.
10. If a requirement is unclear, document the ambiguity and choose the safest demo-first implementation.

## Product rules

1. CIY is not a generic chatbot.
2. The primary UX is app-native, visual, and structured.
3. The AI layer supports discovery, scaling, substitutions, and cooking assistance.
4. Timers and step states must work without depending on model output after recipe generation.
5. The UI should feel familiar to users of food commerce apps, but should not require Swiggy-hosted widgets.

## MVP scope guardrails

Prioritize:
- dish browsing
- dish detail
- customization
- recipe scaling
- pantry-aware ingredient missing list
- mock ingredient-to-product mapping
- mock cart handoff
- interactive cooking mode
- step timers
- substitution help
- demo script stability

Avoid unless explicitly asked:
- advanced auth UX
- multi-user sync
- analytics dashboards
- loyalty or rewards
- coupon optimization
- voice assistant mode
- restaurant fallback flow

## Engineering expectations

- TypeScript everywhere possible
- strict typing
- no giant files
- no hidden magic constants
- no unsafe `any` without explanation
- write docs when architecture changes
- add tests for domain logic
- keep UI state and domain state separate

## Output style

When implementing:
- explain the plan
- name affected files
- keep changes incremental
- prefer production-grade code structure over hacks
