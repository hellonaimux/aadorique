export type Size = "S" | "M" | "L" | "XL";

export type Product = {
  id: string;
  slug: string;
  name: string;
  /** One short line shown under the name. */
  tagline: string;
  /** Price in BDT, as a plain number. */
  price: number;
  badge?: string;
  /** Photo URLs. Empty strings show an empty photo slot. The second one fades in on hover. */
  images: string[];
  sizes: Size[];
  available: boolean;
};

/** What a future checkout form collects for one order. */
export type OrderDraft = {
  productId: Product["id"];
  size: Size;
  quantity: number;
  name: string;
  phone: string;
  fullAddress: string;
  area: string;
  note?: string;
};

// Each colour is its own product. Add more here and the homepage adapts.
export const products: Product[] = [
  {
    id: "hibiscus-red",
    slug: "hibiscus-red",
    name: "Hibiscus Red",
    tagline: "The bold one.",
    price: 4500, // EDIT ME: placeholder price, replace with the real one.
    badge: "New",
    images: ["", ""],
    sizes: ["S", "M", "L", "XL"],
    available: true,
  },
  {
    id: "chocolate-brown",
    slug: "chocolate-brown",
    name: "Chocolate Brown",
    tagline: "The quiet one.",
    price: 4500, // EDIT ME: placeholder price, replace with the real one.
    badge: "New",
    images: ["", ""],
    sizes: ["S", "M", "L", "XL"],
    available: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

/** 4500 -> "৳4,500" */
export function formatPrice(amount: number): string {
  return `৳${amount.toLocaleString("en-US")}`;
}

/** One or two pieces get the large editorial layout; three or more switch to a grid. */
export function getProductLayout(count: number): "editorial" | "grid" {
  return count <= 2 ? "editorial" : "grid";
}
