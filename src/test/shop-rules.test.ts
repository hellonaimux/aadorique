import { describe, expect, it } from "vitest";

import { whatsappLink } from "@/config/site";
import {
  clampQuantity,
  formatPrice,
  getProductLayout,
  hasDiscount,
  orderMessage,
  salePrice,
  slugify,
} from "@/data/products";
import {
  matchesSearch,
  orderExportRow,
  orderTotal,
  parseItems,
  type Order,
} from "@/data/orders";

describe("prices", () => {
  it("shows BDT with the ৳ sign and a thousands separator", () => {
    expect(formatPrice(4500)).toBe("৳4,500");
    expect(formatPrice(12500)).toBe("৳12,500");
  });
});

describe("products layout", () => {
  it("uses the large two-up layout for one or two pieces", () => {
    expect(getProductLayout(1)).toBe("editorial");
    expect(getProductLayout(2)).toBe("editorial");
  });

  it("switches to a grid from three pieces up", () => {
    expect(getProductLayout(3)).toBe("grid");
    expect(getProductLayout(10)).toBe("grid");
  });
});

describe("discount price", () => {
  it("charges the discount price when it is lower than the regular price", () => {
    expect(salePrice({ price: 4500, discountPrice: 3900 })).toBe(3900);
    expect(hasDiscount({ price: 4500, discountPrice: 3900 })).toBe(true);
  });

  it("charges the regular price when there is no discount or it is not lower", () => {
    expect(salePrice({ price: 4500, discountPrice: null })).toBe(4500);
    expect(salePrice({ price: 4500, discountPrice: 4500 })).toBe(4500);
    expect(hasDiscount({ price: 4500, discountPrice: 5000 })).toBe(false);
  });
});

describe("product links", () => {
  it("makes the page address from the product name", () => {
    expect(slugify("Hibiscus Red")).toBe("hibiscus-red");
    expect(slugify("  Rosé & Cream!  ")).toBe("rose-cream");
  });
});

describe("orders", () => {
  const order: Order = {
    id: "o1",
    order_number: 1001,
    customer_name: "Nadia Rahman",
    phone: "01712345678",
    address: "House 4, Road 2",
    area: "Dhanmondi",
    note: "",
    status: "confirmed",
    items: [
      { product_id: "p1", name: "Hibiscus Red", code: "AD-001", size: "M", quantity: 2, unit_price: 4500 },
    ],
    delivery_charge: 80,
    total: 9080,
    created_at: "2026-12-02T05:00:00Z",
  };

  it("totals the items plus the delivery charge", () => {
    expect(orderTotal(order.items, 80)).toBe(9080);
    expect(orderTotal([], 0)).toBe(0);
  });

  it("finds an order by number, name or phone", () => {
    expect(matchesSearch(order, "#1001")).toBe(true);
    expect(matchesSearch(order, "nadia")).toBe(true);
    expect(matchesSearch(order, "0171")).toBe(true);
    expect(matchesSearch(order, "karim")).toBe(false);
    expect(matchesSearch(order, "  ")).toBe(true);
  });

  it("writes one Excel row with the order's details", () => {
    expect(orderExportRow(order)).toEqual([
      1001,
      "2026-12-02",
      "Confirmed",
      "Nadia Rahman",
      "01712345678",
      "House 4, Road 2",
      "Dhanmondi",
      "Hibiscus Red (AD-001) · M × 2",
      2,
      80,
      9080,
      "",
    ]);
  });

  it("ignores broken item lines", () => {
    expect(parseItems([{ name: "x" }, null, "y"])).toEqual([]);
    expect(parseItems(order.items)).toEqual(order.items);
  });
});

describe("WhatsApp link", () => {
  it("opens a chat with the greeting already typed", () => {
    expect(whatsappLink(undefined, "8801700000000")).toBe(
      "https://wa.me/8801700000000?text=Hi%20Aadorique%2C%20I%20have%20a%20question.",
    );
  });
});

describe("ordering a piece on WhatsApp", () => {
  const piece = { name: "Hibiscus Red" };

  it("names the piece, size and quantity in the message", () => {
    expect(orderMessage(piece, "M", 2)).toBe(
      "Hi Aadorique, I would like to order Hibiscus Red, size M, quantity 2.",
    );
  });

  it("asks for help with sizing when no size is picked", () => {
    expect(orderMessage(piece, null, 1)).toBe(
      "Hi Aadorique, I would like to order Hibiscus Red, quantity 1. Please help me choose a size.",
    );
  });

  it("keeps the quantity between 1 and 10", () => {
    expect(clampQuantity(0)).toBe(1);
    expect(clampQuantity(4)).toBe(4);
    expect(clampQuantity(11)).toBe(10);
  });
});
