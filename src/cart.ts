import { PRODUCTS } from "./catalog";
export const CART_KEY = "project100:026:cart:v1";
export type CartLine = Readonly<{ productId: string; quantity: number }>;
export type Cart = readonly CartLine[];
export type CartState = { cart: Cart; error: string | null; blocked: boolean };
export function withQuantity(cart: Cart, id: string, quantity: number): Cart {
  const product = PRODUCTS.find((p) => p.id === id);
  if (
    !product ||
    !Number.isInteger(quantity) ||
    quantity < 0 ||
    quantity > product.stock
  )
    return cart;
  const rest = cart.filter((line) => line.productId !== id);
  return quantity === 0
    ? rest
    : [...rest, { productId: id, quantity }].sort((a, b) =>
        a.productId.localeCompare(b.productId, "en"),
      );
}
export function cartTotals(cart: Cart): { quantity: number; cents: number } {
  return cart.reduce(
    (sum, line) => {
      const p = PRODUCTS.find((product) => product.id === line.productId);
      return p
        ? {
            quantity: sum.quantity + line.quantity,
            cents: sum.cents + p.priceCents * line.quantity,
          }
        : sum;
    },
    { quantity: 0, cents: 0 },
  );
}
export function parseCart(raw: string): Cart {
  const parsed: unknown = JSON.parse(raw);
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !("version" in parsed) ||
    parsed.version !== 1 ||
    !("items" in parsed) ||
    !Array.isArray(parsed.items) ||
    parsed.items.length > PRODUCTS.length
  )
    throw new Error("Invalid cart format");
  const ids = new Set<string>();
  const result: CartLine[] = [];
  for (const item of parsed.items) {
    if (
      typeof item !== "object" ||
      item === null ||
      !("productId" in item) ||
      typeof item.productId !== "string" ||
      !("quantity" in item) ||
      typeof item.quantity !== "number" ||
      !Number.isInteger(item.quantity)
    )
      throw new Error("Invalid cart item");
    const product = PRODUCTS.find((p) => p.id === item.productId);
    if (
      !product ||
      item.quantity < 1 ||
      item.quantity > product.stock ||
      ids.has(item.productId)
    )
      throw new Error("Invalid cart quantity or product");
    ids.add(item.productId);
    result.push({ productId: item.productId, quantity: item.quantity });
  }
  return result.sort((a, b) => a.productId.localeCompare(b.productId, "en"));
}
export function loadCart(): CartState {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return {
      cart: raw === null ? [] : parseCart(raw),
      error: null,
      blocked: false,
    };
  } catch {
    return {
      cart: [],
      error:
        "Your saved cart could not be read. The original data has been preserved. Start a fresh cart only if you want to replace it.",
      blocked: true,
    };
  }
}
export function saveCart(cart: Cart): void {
  localStorage.setItem(CART_KEY, JSON.stringify({ version: 1, items: cart }));
}
