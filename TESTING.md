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
