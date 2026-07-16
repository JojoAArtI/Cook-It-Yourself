# Security and privacy

## Principle

Only store what the product truly needs.

## Sensitive data classes

Potentially sensitive:
- auth tokens
- delivery addresses
- order/cart contents
- user preferences
- recipe history

## Rules

1. Never log auth tokens.
2. Never log full cart or order payloads in plaintext unless absolutely required for local debugging.
3. Prefer session correlation IDs over raw payload logging.
4. Keep mock and live environments clearly separated.
5. Do not use Swiggy-originated data for analytics or model training without explicit user consent and proper legal review.
6. Delete derived user data when required.

## Live-mode storage posture

- secure OS storage for any client-side token that must exist temporarily
- backend secrets in a proper secret manager
- minimal data retention
- hashed or pseudonymous user identifiers where possible

## Demo-mode posture

- fixtures only
- no real user PII in seeded data
- no screenshots with private production data
