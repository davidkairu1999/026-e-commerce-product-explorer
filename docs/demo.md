# Demo

Run `npm ci`, `npm run build`, then `npm run preview`. Open the printed local URL under `/026-e-commerce-product-explorer/`.

1. Inspect the original fictional illustrations. Open Arc table lamp details with the keyboard; use Tab, Shift+Tab, and Escape to verify focus behavior.
2. Advance to page two, then search for ceramic. Choose Living and In stock only; set minimum and maximum to 24.99. The single matching product is Form candle.
3. Reset and sort by ascending price. Grid notebook comes first. Equal prices break ties by stable ID.
4. Search for a nonexistent object, then recover with Reset all filters. Reverse price bounds to see validation.
5. Add Loop ceramic mug. Open the bag, increase to two, and observe exactly $49.98. Reload and reopen the bag to verify persistence.
6. Remove the mug with confirmation. Add Orbit desk tray twice; additional quantities are blocked at its synthetic stock of two. Total: $56.00.
7. Inspect the unavailable products. They cannot be added to the cart.
8. Resize to 375, 768, and 1440 pixels. The Playwright suite also exercises malformed storage and failed writes.

All products, material descriptions, stock counts, and prices are fictional. There is no checkout, payment, shipping, or real order. Cart data is browser-local.

Actual production-preview screenshots: [mobile](screenshots/explorer-375.png), [tablet](screenshots/explorer-768.png), [desktop](screenshots/explorer-1440.png).

The coordinating release step records the actual published SHA, matching successful CI, public visibility, and verified live URL. A predicted GitHub Pages URL is not a verification result.

## Verified release checkpoint

The public repository, tested application SHA, successful workflow and verified live demonstration are recorded in [the release checkpoint](release.md). Application status is **Implemented**; personal learning remains pending.
