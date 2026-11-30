import { describe, expect, it } from "vitest";

import { whatsappLink } from "@/config/site";
import {
  clampQuantity,
  formatPrice,
  getProductLayout,
  orderMessage,
  products,
} from "@/data/products";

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

describe("products", () => {
  it("lists each colour as its own product with sizes S to XL", () => {
    expect(products.map((p) => p.slug)).toEqual(["hibiscus-red", "chocolate-brown"]);
    for (const product of products) {
      expect(product.sizes).toEqual(["S", "M", "L", "XL"]);
    }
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
  const piece = products[0]!;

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
