import { describe, expect, it } from "vitest";
import {
  DEFAULT_FILTERS,
  filterError,
  money,
  paginate,
  priceCents,
  PRODUCTS,
  selectProducts,
} from "./catalog";
describe("catalog selection", () => {
  it("contains unique deterministic products and integer prices", () => {
    expect(PRODUCTS).toHaveLength(12);
    expect(new Set(PRODUCTS.map((p) => p.id)).size).toBe(12);
    expect(
      PRODUCTS.every((p) => Number.isInteger(p.priceCents) && p.stock >= 0),
    ).toBe(true);
  });
  it.each([
    ["24.99", 2499],
    ["0", 0],
    ["28.1", 2810],
    ["0002.05", 205],
  ])("parses exact decimal price %s", (raw, value) =>
    expect(priceCents(raw)).toBe(value),
  );
  it.each(["-1", "1.001", "abc", "1e2", "", "9007199254740991"])(
    "rejects invalid price %s",
    (raw) => expect(priceCents(raw)).toBeNull(),
  );
  it("applies inclusive price boundaries without floating rounding", () =>
    expect(
      selectProducts(PRODUCTS, {
        ...DEFAULT_FILTERS,
        min: "24.99",
        max: "24.99",
      }).map((p) => p.name),
    ).toEqual(["Loop ceramic mug", "Form candle"]));
  it("combines case-insensitive text, category, availability and prices", () =>
    expect(
      selectProducts(PRODUCTS, {
        ...DEFAULT_FILTERS,
        query: "  CERAMIC ",
        category: "Living",
        available: true,
        min: "20",
        max: "45",
      }).map((p) => p.name),
    ).toEqual(["Form candle"]));
  it("returns empty for missing searches and reversed or invalid prices", () => {
    expect(
      selectProducts(PRODUCTS, { ...DEFAULT_FILTERS, query: "zzzz" }),
    ).toEqual([]);
    expect(filterError({ ...DEFAULT_FILTERS, min: "50", max: "20" })).toMatch(
      "Minimum",
    );
    expect(filterError({ ...DEFAULT_FILTERS, min: "1.234" })).toMatch(
      "decimal",
    );
    expect(selectProducts(PRODUCTS, { ...DEFAULT_FILTERS, min: "-1" })).toEqual(
      [],
    );
  });
  it("uses stable tie-breaking without mutating catalog order", () => {
    const original = [...PRODUCTS];
    const ascending = selectProducts(PRODUCTS, {
      ...DEFAULT_FILTERS,
      sort: "price-asc",
    });
    expect(ascending[0].name).toBe("Grid notebook");
    expect(
      ascending.filter((p) => p.priceCents === 2499).map((p) => p.id),
    ).toEqual(["obj-002", "obj-008"]);
    expect(
      selectProducts(PRODUCTS, { ...DEFAULT_FILTERS, sort: "price-desc" })[0]
        .name,
    ).toBe("Studio throw");
    expect(
      selectProducts(PRODUCTS, { ...DEFAULT_FILTERS, sort: "name" })[0].name,
    ).toBe("Analog desk clock");
    expect(PRODUCTS).toEqual(original);
  });
  it("clamps pages after dataset changes and retains every matching item once", () => {
    expect(paginate(PRODUCTS, 99).page).toBe(2);
    expect(paginate(PRODUCTS, -2).page).toBe(1);
    expect(paginate([], 8)).toEqual({ items: [], page: 1, pages: 1 });
    expect([
      ...paginate(PRODUCTS, 1).items,
      ...paginate(PRODUCTS, 2).items,
    ]).toEqual(PRODUCTS);
    expect(paginate(PRODUCTS.slice(0, 2), 2).page).toBe(1);
  });
  it("formats exact cents", () => expect(money(4998)).toBe("$49.98"));
});
