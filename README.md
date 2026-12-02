# Common — E-Commerce Product Explorer

Project 026 of Project 100. A fictional, fully interactive catalog with original local product illustrations, exact cart totals, and a responsive shopping-inspired interface. **There are no real products, payments, checkout, or purchases.**

![Common product explorer](docs/screenshots/explorer-1440.png)

## Reproduce locally

Use Node **24.22.3** (`.nvmrc`) and npm.

```sh
npm ci
npm run dev
```

The repository-specific app path is `/026-e-commerce-product-explorer/`.

```sh
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm audit
```

Playwright starts the production preview automatically. Use `npm run preview` for a manual production walkthrough. `CAPTURE_SCREENSHOTS=1 npm run test:e2e` refreshes actual screenshots. Unit/component coverage is written to `coverage/`.

The exact `playwright-core` override keeps axe and Playwright Test type/runtime versions aligned. Every dependency is locked, and no global development installation is required.

## Implemented

- Twelve fictional products and twelve original bundled SVG illustrations.
- Search, category, inclusive price range, availability filters, deterministic sorting, six-item pagination, and reset/empty states.
- Accessible product-detail dialogs with focus wrapping, Escape dismissal, and focus restoration.
- Simulated persistent cart: add, increase/decrease, confirmed removal, stock caps, exact integer-cent totals.
- Versioned runtime validation of localStorage, explicit recovery for malformed data, visible failed-write states, and retry.
- Responsive 375/768/1440 pixel layouts, semantic controls, keyboard navigation, focus indicators, reduced-motion support, and automated accessibility checks.

Cart storage is isolated under **`project100:026:cart:v1`**. Filters are intentionally not persisted. A denied write keeps the current cart in memory and reports that reload may restore the prior saved cart. Invalid saved data is preserved until an explicit confirmed reset. Cart data stays in the browser; there is no synchronization or server.

## Read next

[Architecture](docs/architecture.md) · [Learning guide](docs/learning-guide.md) · [Verification](docs/verification.md) · [Demo](docs/demo.md) · [Project report](docs/project-report.md)

**Reserved learner challenge, unimplemented:** persistent favorites, a favorites filter, and accessible controls. Documentation review, personal walkthrough, and independent change remain pending. This is not marked Completed.

## Verified release checkpoint

The public repository, tested application SHA, successful workflow and verified live demonstration are recorded in [the release checkpoint](docs/release.md). Application status is **Implemented**; personal learning remains pending.
