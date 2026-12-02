# Project 026 — E-Commerce Product Explorer

**PASS — Implemented. Personal learning remains pending; this is not Completed.**

Verification date: 2026-12-02.

## Published application evidence

- Public repository: [026-e-commerce-product-explorer](https://github.com/davidkairu1999/026-e-commerce-product-explorer).
- Verified application commit: [`8f7e34c43b02853dccf2850a10cd3d0845589031`](https://github.com/davidkairu1999/026-e-commerce-product-explorer/commit/8f7e34c43b02853dccf2850a10cd3d0845589031).
- Matching successful validation/deployment: [GitHub Actions run 46924212722](https://github.com/davidkairu1999/026-e-commerce-product-explorer/actions/runs/46924212722).
- Verified live HTTPS demonstration: [E-Commerce Product Explorer](https://davidkairu1999.github.io/026-e-commerce-product-explorer/).
- The full 8-test browser suite passed against this live site on 2026-12-02, including project-specific functionality and responsive accessibility.

The application commit above identifies the tested implementation. Later documentation-only checkpoints do not change that implementation. The consolidated batch release ledger records each final published HEAD and its matching workflow, plus the separate portfolio and master-index release SHAs.

## Implemented scope

A fictional twelve-product explorer with local illustrations, combined catalog filters, pagination, detail dialogs, and a stock-limited simulated cart with exact totals. Personal learning remains pending.

Technologies: React 19, Strict TypeScript, Vite, CSS, Vitest, React Testing Library, Playwright, axe-core, ESLint, GitHub Actions, SVG, localStorage.

## Architecture

Pure catalog selection is separate from cart transitions and storage validation. Decimal price filters parse into integer cents; cart totals use catalog prices and integer arithmetic. React handles responsive filters, native dialogs, and accessible cart controls.

## Engineering challenges

- Combining search, category, price, availability, sorting, and page resets deterministically.
- Enforcing integer quantities and stock limits while preserving exact totals and stable product IDs.
- Protecting malformed saved carts and maintaining modal focus, Escape dismissal, and restoration.

## Technical decisions

- Bundle twelve fictional products and authored SVG images with no external catalog or payment service.
- Trust prices from the local catalog rather than persisted cart data.
- Require explicit confirmation before replacing unreadable cart storage; leave favorites unimplemented for independent practice.

## Verification evidence

- 37 unit/component tests and 8 production Chromium tests passed.
- V8 coverage: 71.52% statements, 78.16% branches, 62.71% functions, and 72.46% lines; browser dialog/cart checks are additional evidence outside unit coverage.
- Zero axe violations in tested default/responsive/detail states; 375/768/1440px layouts, exact totals, stock limits, keyboard focus, and reload persistence verified.
- Clean install, lint, strict typecheck, production build, and audit passed with zero reported dependency vulnerabilities.

All required local commands ran: `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run test:e2e`, `npm audit`. Coverage is measured unit/component coverage within each documented source scope; browser-only behavior is additional evidence. Automated accessibility checks do not establish full WCAG compliance.

Actual functioning-application screenshots: [375px](screenshots/explorer-375.png) · [768px](screenshots/explorer-768.png) · [1440px](screenshots/explorer-1440.png).

## Documentation

[Setup](../README.md), [architecture](architecture.md), [verification and production asset sizes](verification.md), [demo](demo.md), [learning guide](learning-guide.md), [release checkpoint](release.md).

## Limitations

Products, prices and images are fictional. Cart storage is local and unencrypted. No purchases, checkout, payments, affiliate links or external catalog are implemented.

## Reserved independent challenge

Add a persistent favorites collection with a favorites filter and accessible controls. **Unimplemented and reserved for the learner.**

- Pending personal review: composable catalog filters, stable sorting, pagination, and exact currency arithmetic.
- Pending personal walkthrough: stock-aware cart transitions, versioned persistence, and modal focus behavior.
- Pending independent practice: persistent favorites with a favorites filter and accessible controls.

Documentation review: **pending**. Personal code walkthrough: **pending**. Independently implemented change: **pending**. No personal mastery or real commercial impact is claimed.

## Evidence-based draft résumé bullet

Built e-commerce product explorer using React and strict TypeScript; pure catalog selection is separate from cart transitions and storage validation. Decimal price filters parse into integer cents; cart totals use catalog prices and integer arithmetic. React handles responsive filters, native dialogs, and accessible cart controls. Verified with 37 unit/component tests, 8 production-browser tests, responsive accessibility scans and a successful GitHub Pages deployment. This draft describes engineering evidence, not completed personal study.
