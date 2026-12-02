# Architecture and decisions

## Flow

```text
PRODUCTS → selectProducts(filters) → paginate() → product cards
    └────────────────────────────────────────→ detail dialog

loadCart() → runtime validation → cart state
                                  ↓
                    withQuantity() stock/ID constraints
                                  ↓
                   saveCart() + in-memory feedback
                                  ↓
                   cartTotals() integer-cent total
```

- `src/catalog.ts`: typed immutable catalog, exact decimal-price parser, filter validation, deterministic selection/sorting, pagination, and currency display.
- `src/cart.ts`: project namespace, versioned schema validation, immutable stock-aware transitions, exact totals, storage boundary.
- `src/App.tsx`: filter state, pagination resets, details/bag state, and user feedback.
- `src/Modal.tsx`: native dialog lifecycle plus explicit Tab wrapping; native Escape and close semantics restore the triggering focus.
- `public/products/`: original locally authored SVG assets, one per product. No external font, image, commerce API, tracking, or scraping.

## Correctness rules

Prices are integer cents. User-entered decimal bounds are parsed as strings into integer cents, avoiding binary floating-point multiplication. Both price bounds are inclusive. Invalid precision or reversed bounds yields a specific validation message and no products.

Search matches name, category, material, and color without case sensitivity. All filters intersect. Sorting always has a stable product-ID tie-breaker and operates on a new array. A filter/sort change resets to page one; the pagination helper also clamps requested pages to the available result count. Empty results have one logical page and no product cards.

Cart lines contain stable catalog IDs and positive integer quantities. A transition rejects unknown IDs, fractions, negatives, and quantities beyond stock. Zero explicitly removes a line. A product is never represented twice. Prices are looked up from the bundled catalog rather than trusted from persisted data. Totals are integer multiplication and addition, formatted only at the display boundary.

## Persistence contract

The localStorage key is `project100:026:cart:v1`; payload `{ version: 1, items: [...] }`. Runtime validation rejects unsupported versions, duplicate IDs, unknown products, malformed quantities, and stock overflow. Invalid saved bytes are not silently replaced. The app blocks cart additions until the user explicitly confirms a fresh cart.

`localStorage.setItem` is synchronous and atomic at the API boundary. If it throws, the previous stored value is retained while the current tab shows its in-memory cart and a visible warning/retry. Browser storage can be denied or cleared, is not encrypted, and is not remote synchronization. No submitted answers, credentials, payment details, or personal information are collected.

## Accessibility and layout

Semantic labelled native inputs implement filtering. Product image buttons have accessible names and each product illustration has descriptive alt text. Details and cart use native modal dialogs. Explicit Tab wrapping complements native modality; Escape and close restore focus. Cart removal and replacing unreadable storage require confirmation. Status announcements describe additions; a status message inside the detail modal remains available while background content is inert.

CSS adapts a desktop filter rail/three-column grid to tablet/two-column layouts and mobile stacked filtering. Keyboard focus is visible and reduced-motion preferences remove transitions. Automated axe tests and keyboard browser tests do not establish complete WCAG conformance.

## Limitations

The catalog has twelve fixed synthetic products, fixed stock, one fictional USD currency, no taxes/shipping model, no inventory backend, no cart cross-tab synchronization, and no checkout or payments. Two unavailable products exercise empty/stock behavior. Native dialogs require a modern browser. The only executed browser suite is Chromium.

The Pages workflow gates deployment on locked install, lint, types, unit coverage tests, build, production E2E, and dependency audit. Vite's base path prevents deployment from replacing the account-root portfolio.
