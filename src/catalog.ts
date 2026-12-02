export const CATEGORIES = ["Living", "Workspace", "Everyday"] as const;
export type Category = (typeof CATEGORIES)[number];
export type Product = Readonly<{
  id: string;
  name: string;
  category: Category;
  priceCents: number;
  stock: number;
  color: string;
  material: string;
  description: string;
  image: string;
}>;
export const PRODUCTS: readonly Product[] = [
  {
    id: "obj-001",
    name: "Arc table lamp",
    category: "Living",
    priceCents: 7900,
    stock: 4,
    color: "Saffron",
    material: "Powder-coated steel",
    description:
      "A sculptural reading companion with a generous dome and a small footprint. An original fictional product illustration.",
    image: "lamp.svg",
  },
  {
    id: "obj-002",
    name: "Loop ceramic mug",
    category: "Everyday",
    priceCents: 2499,
    stock: 8,
    color: "Clay",
    material: "Glazed stoneware",
    description:
      "An easy morning ritual. A rounded silhouette and generous handle, imagined in a warm clay glaze.",
    image: "mug.svg",
  },
  {
    id: "obj-003",
    name: "Grid notebook",
    category: "Workspace",
    priceCents: 1800,
    stock: 12,
    color: "Forest",
    material: "Recycled paper",
    description:
      "A quiet place for diagrams, small ideas, and unfinished thoughts. Fictional dotted pages and a cloth-style cover.",
    image: "notebook.svg",
  },
  {
    id: "obj-004",
    name: "Ripple vase",
    category: "Living",
    priceCents: 4200,
    stock: 0,
    color: "Chalk",
    material: "Textured ceramic",
    description:
      "An architectural vessel with a soft, sculpted outline. Designed as a fictional accent for a single branch.",
    image: "vase.svg",
  },
  {
    id: "obj-005",
    name: "Fold everyday tote",
    category: "Everyday",
    priceCents: 3600,
    stock: 6,
    color: "Ink",
    material: "Cotton canvas",
    description:
      "An unhurried everyday carry. The roomy fictional shape pairs comfortable handles with a clean, understated profile.",
    image: "tote.svg",
  },
  {
    id: "obj-006",
    name: "Orbit desk tray",
    category: "Workspace",
    priceCents: 2800,
    stock: 2,
    color: "Terracotta",
    material: "Cast composite",
    description:
      "A landing place for little things. A gently curved fictional tray that brings a little order to the desktop.",
    image: "tray.svg",
  },
  {
    id: "obj-007",
    name: "Analog desk clock",
    category: "Workspace",
    priceCents: 4900,
    stock: 5,
    color: "Sand",
    material: "Painted aluminum",
    description:
      "Time, at a quieter pace. A simple fictional clock face with a clear dial and a softly rounded stand.",
    image: "clock.svg",
  },
  {
    id: "obj-008",
    name: "Form candle",
    category: "Living",
    priceCents: 2499,
    stock: 7,
    color: "Sage",
    material: "Soy wax and ceramic",
    description:
      "A small sculptural glow, imagined in a reusable ceramic vessel. This demonstration makes no real fragrance or safety claims.",
    image: "candle.svg",
  },
  {
    id: "obj-009",
    name: "Contour bottle",
    category: "Everyday",
    priceCents: 3200,
    stock: 9,
    color: "Sky",
    material: "Painted stainless steel",
    description:
      "A simple fictional hydration companion with a softly rounded body and a contrasting twist cap.",
    image: "bottle.svg",
  },
  {
    id: "obj-010",
    name: "Studio throw",
    category: "Living",
    priceCents: 8900,
    stock: 0,
    color: "Rust",
    material: "Woven cotton",
    description:
      "A tactile finishing layer, imagined as a warm striped weave. A fictional catalog item, not a purchasable textile.",
    image: "throw.svg",
  },
  {
    id: "obj-011",
    name: "Quiet bookends",
    category: "Workspace",
    priceCents: 4200,
    stock: 3,
    color: "Moss",
    material: "Powder-coated steel",
    description:
      "Two considered shapes for a well-loved shelf. A fictional pair of bookends with a crisp folded profile.",
    image: "bookends.svg",
  },
  {
    id: "obj-012",
    name: "Everyday bowl",
    category: "Everyday",
    priceCents: 2800,
    stock: 6,
    color: "Cream",
    material: "Glazed stoneware",
    description:
      "A broad, low fictional bowl for everyday rituals, with a soft rim and a gently grounded silhouette.",
    image: "bowl.svg",
  },
];
export type Sort = "featured" | "price-asc" | "price-desc" | "name";
export type Filters = Readonly<{
  query: string;
  category: Category | "All";
  min: string;
  max: string;
  available: boolean;
  sort: Sort;
}>;
export const DEFAULT_FILTERS: Filters = {
  query: "",
  category: "All",
  min: "",
  max: "",
  available: false,
  sort: "featured",
};
export const PAGE_SIZE = 6;
export const money = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    cents / 100,
  );
export function priceCents(value: string): number | null {
  if (!/^\d+(?:\.\d{1,2})?$/.test(value)) return null;
  const [dollars, fraction = ""] = value.split(".");
  const cents = Number(dollars) * 100 + Number(fraction.padEnd(2, "0"));
  return Number.isSafeInteger(cents) && cents >= 0 ? cents : null;
}
export function filterError(filters: Filters): string | null {
  const low = filters.min === "" ? 0 : priceCents(filters.min);
  const high =
    filters.max === "" ? Number.MAX_SAFE_INTEGER : priceCents(filters.max);
  if (low === null || high === null)
    return "Enter prices with no more than two decimal places.";
  return low > high ? "Minimum price must not exceed maximum price." : null;
}
export function selectProducts(
  products: readonly Product[],
  filters: Filters,
): Product[] {
  if (filterError(filters)) return [];
  const low = filters.min === "" ? 0 : (priceCents(filters.min) ?? 0);
  const high =
    filters.max === ""
      ? Number.MAX_SAFE_INTEGER
      : (priceCents(filters.max) ?? 0);
  return products
    .filter(
      (p) =>
        (filters.category === "All" || p.category === filters.category) &&
        p.priceCents >= low &&
        p.priceCents <= high &&
        (!filters.available || p.stock > 0) &&
        `${p.name} ${p.category} ${p.material} ${p.color}`
          .toLowerCase()
          .includes(filters.query.trim().toLowerCase()),
    )
    .sort((a, b) => {
      const order =
        filters.sort === "price-asc"
          ? a.priceCents - b.priceCents
          : filters.sort === "price-desc"
            ? b.priceCents - a.priceCents
            : filters.sort === "name"
              ? a.name.localeCompare(b.name, "en")
              : 0;
      return order || a.id.localeCompare(b.id, "en");
    });
}
export function paginate<T>(
  items: readonly T[],
  requested: number,
  size = PAGE_SIZE,
): { items: T[]; page: number; pages: number } {
  const pages = Math.max(1, Math.ceil(items.length / size));
  const page = Math.min(pages, Math.max(1, Math.floor(requested)));
  return { items: items.slice((page - 1) * size, page * size), page, pages };
}
