import { describe, expect, it } from "vitest";

import { whatsappLink } from "@/config/site";
import { formatPrice, getProductLayout, products } from "@/data/products";

describe("prices", () => {
  it("shows BDT with the ৳ sign and a thousands separator", () => {
    expect(formatPrice(4500)).toBe("৳4,500");
    expect(formatPrice(12500)).toBe("৳12,500");
  });
});

describe("products layout", () => {
  it("uses the large editorial layout for one or two pieces", () => {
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
