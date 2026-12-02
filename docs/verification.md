# Verification evidence

Date: **2026-12-02**. Existing Node **v24.22.3**, macOS arm64, Playwright Chromium **159.0.8154.6**, production Vite preview.

| Check | Actual result |
| --- | --- |
| `npm ci` | PASS — 206 packages installed from lockfile |
| `npm run lint` | PASS |
| `npm run typecheck` | PASS — strict TypeScript including E2E sources |
| `npm test` | PASS — **37 tests**, 3 files |
| `npm run build` | PASS — 19 modules transformed |
| `npm run test:e2e` | PASS — **8 Chromium tests** |
| `npm audit` | PASS — **0 vulnerabilities**, 207 packages audited |

## Actual coverage

V8 unit/component coverage: **71.52% statements** (108/151), **78.16% branches** (111/142), **62.71% functions** (37/59), **72.46% lines** (100/138). Catalog and cart modules each have 100% measured line coverage. Dialog rendering, focus, Escape, quantity controls, and removal are primarily exercised by the real browser suite, which is **not included in these unit coverage percentages**. Bootstrap and test setup are excluded. Coverage is not a claim of correctness or learning completion.

## Verified behavior

- Deterministic catalog IDs, integer cents, decimal-price validation, inclusive boundaries, combined filters, sorting tie-breaks, immutable ordering, pagination/clamping, empty states, and recovery.
- Exact $49.98 two-mug total, $56.00 stock-limited two-tray total, quantity increases/decreases, confirmed removal, stock caps, and reload persistence.
- Versioned cart runtime validation, duplicates/unknown IDs/invalid quantities rejected, unreadable saved bytes preserved until confirmed replacement.
- Failed writes display a warning, retain in-memory changes, and leave prior storage unchanged.
- All twelve bundled product illustrations and the three transparent hero variants use local paths; initial visible assets were confirmed loaded by the browser.
- Page overflow checks pass at **375, 768, and 1440 pixels**. Screenshots at all three widths were captured from the working production build and visually inspected.
- Axe WCAG 2 A/AA and 2.1 AA checks found **zero violations** at those three widths and in the detail-dialog state.
- Real keyboard events verify skip-link focus, detail opening, initial focus, reverse-Tab wrapping, Escape dismissal, and focus restoration.
- Successful E2E runs recorded no uncaught page errors, console errors, or HTTP 400+ asset responses.

Automated accessibility checks and these focused keyboard checks do not establish full WCAG compliance or coverage of all assistive technologies.

## Production artifacts

Vite reported **238.82 kB JavaScript / 74.84 kB gzip**, **17.18 kB CSS / 4.66 kB gzip**, and **0.55 kB HTML**. SVG illustrations are separate static assets. These are actual build artifact measurements, not runtime performance claims.

## Issues found and resolved

Three low-contrast secondary label colors were darkened after axe failures. Native modal Tab behavior could briefly move focus toward browser chrome when moving backward from the first button; explicit wrapping was added and verified. The original opaque hero illustration backgrounds were replaced with locally authored transparent SVG variants after visual review. No checks were weakened to suppress these issues.

## Release evidence boundary

Exact published SHA, public visibility, successful matching Actions run, actual live URL, portfolio deployment, and master-index integration are recorded by the coordinating release step. This document establishes local implementation evidence only. Personal documentation review, walkthrough, and independent change remain pending.

## Verified release checkpoint

The public repository, tested application SHA, successful workflow and verified live demonstration are recorded in [the release checkpoint](release.md). Application status is **Implemented**; personal learning remains pending.
