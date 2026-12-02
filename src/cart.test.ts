import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  CART_KEY,
  cartTotals,
  loadCart,
  parseCart,
  saveCart,
  withQuantity,
} from "./cart";
beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});
describe("immutable stock-aware cart", () => {
  it("adds, replaces and removes stable product IDs without duplicates", () => {
    const first = withQuantity([], "obj-002", 1);
    const second = withQuantity(first, "obj-002", 2);
    expect(first).toEqual([{ productId: "obj-002", quantity: 1 }]);
    expect(second).toEqual([{ productId: "obj-002", quantity: 2 }]);
    expect(withQuantity(second, "obj-002", 0)).toEqual([]);
  });
  it("rejects invalid quantities, unknown products and stock overflow", () => {
    const cart = withQuantity([], "obj-006", 2);
    for (const qty of [-1, 1.5, 3, NaN])
      expect(withQuantity(cart, "obj-006", qty)).toBe(cart);
    expect(withQuantity(cart, "unknown", 1)).toBe(cart);
    expect(withQuantity(cart, "obj-004", 1)).toBe(cart);
  });
  it("computes exact totals from integer cents, including multiple products", () => {
    const cart = withQuantity(withQuantity([], "obj-002", 3), "obj-001", 1);
    expect(cartTotals(cart)).toEqual({ quantity: 4, cents: 15397 });
    expect(cartTotals([])).toEqual({ quantity: 0, cents: 0 });
  });
  it("ignores unknown items when asked to total an unvalidated internal value", () =>
    expect(cartTotals([{ productId: "absent", quantity: 1 }])).toEqual({
      quantity: 0,
      cents: 0,
    }));
});
describe("versioned storage validation", () => {
  it("round-trips a valid cart using the project-specific key", () => {
    const cart = withQuantity([], "obj-002", 2);
    saveCart(cart);
    expect(loadCart()).toEqual({ cart, error: null, blocked: false });
    expect(JSON.parse(localStorage.getItem(CART_KEY) ?? "")).toEqual({
      version: 1,
      items: cart,
    });
  });
  it.each([
    "broken",
    "null",
    "{}",
    '{"version":2,"items":[]}',
    '{"version":1,"items":[null]}',
    '{"version":1,"items":[{"productId":"unknown","quantity":1}]}',
    '{"version":1,"items":[{"productId":"obj-002","quantity":1.5}]}',
    '{"version":1,"items":[{"productId":"obj-006","quantity":3}]}',
    '{"version":1,"items":[{"productId":"obj-002","quantity":1},{"productId":"obj-002","quantity":1}]}',
  ])("rejects malformed data without overwriting it: %s", (raw) => {
    localStorage.setItem(CART_KEY, raw);
    expect(() => parseCart(raw)).toThrow();
    expect(loadCart().blocked).toBe(true);
    expect(localStorage.getItem(CART_KEY)).toBe(raw);
  });
  it("handles denied reads and propagates denied writes for the UI to report", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Denied");
    });
    expect(loadCart().blocked).toBe(true);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Quota");
    });
    expect(() => saveCart([])).toThrow("Quota");
  });
});
