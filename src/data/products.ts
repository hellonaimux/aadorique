export type Size = string;

/** The sizes the admin can tick for a product, in display order. */
export const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL", "XXL", "Free size"] as const;

export type Product = {
  id: string;
  slug: string;
  name: string;
  /** The shop's own code for the piece, e.g. "AD-001". */
  code: string;
  /** One short line shown under the name. */
  tagline: string;
  /** Regular price in BDT, as a plain number. */
  price: number;
  /** Lower price while on offer; null when there is no offer. */
  discountPrice: number | null;
  badge?: string;
  /** Photo URLs. The second one fades in on hover. */
  images: string[];
  sizes: Size[];
  /** In stock. */
  available: boolean;
  /** Listed on the store. */
  showOnStore: boolean;
  sortOrder: number;
};

/** A row of the products table, as the database returns it. */
export type ProductRow = {
  id: string;
  slug: string;
  name: string;
  code: string;
  tagline: string;
  price: number;
  discount_price: number | null;
  badge: string | null;
  images: string[];
  sizes: string[];
  available: boolean;
  show_on_store: boolean;
  sort_order: number;
};

export const PRODUCT_COLUMNS =
  "id, slug, name, code, tagline, price, discount_price, badge, images, sizes, available, show_on_store, sort_order";

/** Where a stored photo file is served from. */
export function productImageUrl(fileName: string): string {
  return `/api/public/product-image/${encodeURIComponent(fileName)}`;
}

export function toProduct(row: ProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    code: row.code,
    tagline: row.tagline,
    price: row.price,
    discountPrice: row.discount_price,
    ...(row.badge ? { badge: row.badge } : {}),
    images: row.images.map(productImageUrl),
    sizes: row.sizes,
    available: row.available,
    showOnStore: row.show_on_store,
    sortOrder: row.sort_order,
  };
}

/** The discount price counts only when it is set and lower than the regular price. */
export function hasDiscount(product: Pick<Product, "price" | "discountPrice">): boolean {
  return product.discountPrice !== null && product.discountPrice < product.price;
}

/** What the customer pays for one piece. */
export function salePrice(product: Pick<Product, "price" | "discountPrice">): number {
  return hasDiscount(product) ? (product.discountPrice ?? product.price) : product.price;
}

/** "Hibiscus Red" -> "hibiscus-red" */
export function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** 4500 -> "৳4,500" */
export function formatPrice(amount: number): string {
  return `৳${amount.toLocaleString("en-US")}`;
}

export const MAX_QUANTITY = 10;

/** Keeps an order quantity between 1 and MAX_QUANTITY. */
export function clampQuantity(quantity: number): number {
  return Math.min(MAX_QUANTITY, Math.max(1, Math.round(quantity)));
}

/** The WhatsApp message a customer sends to order a piece. */
export function orderMessage(
  product: Pick<Product, "name">,
  size: Size | null,
  quantity: number,
): string {
  const count = clampQuantity(quantity);
  return size
    ? `Hi Aadorique, I would like to order ${product.name}, size ${size}, quantity ${count}.`
    : `Hi Aadorique, I would like to order ${product.name}, quantity ${count}. Please help me choose a size.`;
}

/** One or two pieces get the large two-up layout; three or more switch to a grid. */
export function getProductLayout(count: number): "editorial" | "grid" {
  return count <= 2 ? "editorial" : "grid";
}
