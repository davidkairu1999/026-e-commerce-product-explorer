import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { CART_KEY } from "../src/cart";
const errors: string[] = [];
test.beforeEach(async ({ page }) => {
  errors.length = 0;
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400)
      errors.push(`${response.status()} ${response.url()}`);
  });
  await page.goto("./");
});
test.afterEach(() => expect(errors).toEqual([]));
for (const width of [375, 768, 1440])
  test(`responsive catalog and accessibility at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    await expect(
      page.getByRole("heading", { name: /Good objects/ }),
    ).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect(
      await page
        .locator("img")
        .evaluateAll((images) =>
          images.every((image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0),
        ),
    ).toBe(true);
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze()
      ).violations,
    ).toEqual([]);
    if (process.env.CAPTURE_SCREENSHOTS)
      await page.screenshot({
        path: `docs/screenshots/explorer-${width}.png`,
        fullPage: true,
      });
  });
test("combined filtering, exact price bounds, empty reset and pagination", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "View Analog desk clock details" }),
  ).toBeVisible();
  await page.getByRole("searchbox").fill("ceramic");
  await page.getByRole("radio", { name: /^Living/ }).check();
  await page.getByRole("checkbox", { name: "In stock only" }).check();
  await page.getByLabel("Minimum", { exact: true }).fill("24.99");
  await page.getByLabel("Maximum", { exact: true }).fill("24.99");
  await expect(
    page.getByRole("button", { name: "View Form candle details" }),
  ).toBeVisible();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByRole("searchbox").fill("does not exist");
  await expect(
    page.getByRole("heading", { name: "No objects found" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Reset all filters" }).click();
  await expect(page.locator(".product-card")).toHaveCount(6);
  await expect(page.getByRole("button", { name: "Previous" })).toBeDisabled();
  await page
    .getByRole("combobox", { name: "Sort by", exact: true })
    .selectOption("price-asc");
  await expect(page.locator(".product-card").first()).toContainText(
    "Grid notebook",
  );
});
test("exact cart totals, quantities, stock limits and reload persistence", async ({
  page,
}) => {
  const mug = page
    .locator(".product-card")
    .filter({
      has: page.getByRole("button", { name: "View Loop ceramic mug details" }),
    });
  await mug.getByRole("button", { name: "Add to demo bag" }).click();
  await page.getByRole("button", { name: "Open demo bag, 1 items" }).click();
  await page
    .getByRole("button", { name: "Increase Loop ceramic mug quantity" })
    .click();
  await expect(page.getByTestId("cart-total")).toHaveText("$49.98");
  await page.getByRole("button", { name: "Close Your demo bag" }).click();
  await page.reload();
  await page.getByRole("button", { name: "Open demo bag, 2 items" }).click();
  await expect(page.getByTestId("cart-total")).toHaveText("$49.98");
  await page
    .getByRole("button", { name: "Decrease Loop ceramic mug quantity" })
    .click();
  await expect(page.getByTestId("cart-total")).toHaveText("$24.99");
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Remove Loop ceramic mug" }).click();
  await expect(
    page.getByRole("heading", { name: "Your bag is taking a breather." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Close Your demo bag" }).click();
  const tray = page
    .locator(".product-card")
    .filter({
      has: page.getByRole("button", { name: "View Orbit desk tray details" }),
    });
  await tray.getByRole("button", { name: "Add to demo bag" }).click();
  await tray.getByRole("button", { name: "Add to demo bag" }).click();
  await expect(
    tray.getByRole("button", { name: "Stock limit reached" }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Open demo bag, 2 items" }).click();
  await expect(
    page.getByRole("button", { name: "Increase Orbit desk tray quantity" }),
  ).toBeDisabled();
  await expect(page.getByTestId("cart-total")).toHaveText("$56.00");
});
test("product details use keyboard focus, Escape and restoration", async ({
  page,
}) => {
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to collection" }),
  ).toBeFocused();
  const trigger = page.getByRole("button", {
    name: "View Arc table lamp details",
  });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("dialog", { name: "Arc table lamp" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Close Arc table lamp" }),
  ).toBeFocused();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.keyboard.press("Shift+Tab");
  expect(
    await page.evaluate(() =>
      document.querySelector("dialog")?.contains(document.activeElement),
    ),
  ).toBe(true);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(trigger).toBeFocused();
});
test("malformed storage is preserved until explicit reset", async ({
  page,
}) => {
  await page.evaluate(
    (key) => localStorage.setItem(key, "broken cart"),
    CART_KEY,
  );
  await page.reload();
  await expect(page.getByRole("alert")).toContainText(
    "original data has been preserved",
  );
  expect(
    await page.evaluate((key) => localStorage.getItem(key), CART_KEY),
  ).toBe("broken cart");
  page.once("dialog", (dialog) => dialog.dismiss());
  await page.getByRole("button", { name: "Start fresh cart" }).click();
  expect(
    await page.evaluate((key) => localStorage.getItem(key), CART_KEY),
  ).toBe("broken cart");
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Start fresh cart" }).click();
  await expect(page.getByRole("alert")).toHaveCount(0);
});
test("failed writes remain visible and do not overwrite persisted data", async ({
  page,
}) => {
  await page.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("Quota exceeded", "QuotaExceededError");
    };
  });
  await page
    .locator(".product-card")
    .first()
    .getByRole("button", { name: "Add to demo bag" })
    .click();
  await expect(page.getByRole("alert")).toContainText("could not be saved");
  await expect(
    page.getByRole("button", { name: "Open demo bag, 1 items" }),
  ).toBeVisible();
  expect(
    await page.evaluate((key) => localStorage.getItem(key), CART_KEY),
  ).toBeNull();
});
