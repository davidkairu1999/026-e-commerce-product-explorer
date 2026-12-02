# Pending learning guide

## Source-reading order

1. `catalog.ts`: product data, `priceCents`, filter validation, selection, tie-breaking, and page clamps.
2. `cart.ts`: explain each runtime-validation rejection and why storage prices are never trusted.
3. Unit tests: predict exact totals and selected IDs before running them.
4. `App.tsx`: trace add-to-bag, storage failure, retry, and explicit recovery.
5. `Modal.tsx`: trace show/close cleanup, Tab wrapping, Escape, and native focus restoration.
6. Production E2E tests, CSS breakpoints, and deployment workflow.

## Prediction exercises

- Search ceramic, choose Living, enable In stock only, and bound both prices to 24.99. Predict the sole result.
- Why does a two-item mug cart total exactly $49.98? What breaks if prices are stored as floating-point dollars?
- Which ID wins a tie between equally priced products, in either sort direction?
- What happens to page two after a search returns one product?
- If a storage write fails after an addition, which state survives reload?
- Why reject duplicate persisted cart IDs instead of adding their quantities without validation?

## Debugging exercises

On a separate learning branch, intentionally remove the stable sort tie-breaker, change an inclusive price comparison to a strict comparison, or permit a stock-overflow quantity. Find the focused failing tests and explain the user-visible outcome. Restore the changes afterward.

Temporarily deny storage writes in the browser and verify that an in-memory addition remains visible without changing the stored cart. Inspect why recovery requires explicit confirmation when the persisted payload is malformed.

## Interview questions

- What separates compile-time types from runtime validation at a persistence boundary?
- Why are decimal strings and integer cents useful for money?
- What does a native dialog provide, and which keyboard behaviors are still verified explicitly?
- How would real stock reservation differ from this static demo?
- What evidence does unit coverage provide, and what does it miss about a dialog or responsive layout?

## Reserved independent challenge — unimplemented

Add a persistent favorites collection, a favorites filter, and accessible add/remove controls. Define a separate project-specific storage key and versioned schema, handle corrupted data and failed writes, preserve stable product IDs, reset/clamp pagination under favorites filtering, and write meaningful tests.

Documentation review, personal code walkthrough, and independent implementation remain pending. Passing generated tests is not evidence of personal mastery.
