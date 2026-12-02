import { useSuspenseQuery } from "@tanstack/react-query";

import { Reveal } from "@/components/site/Reveal";
import { getProductLayout } from "@/data/products";
import { storeProductsQuery } from "@/lib/store-products";
import { cn } from "@/lib/utils";

import { ProductCard } from "./ProductCard";

export function ProductsSection() {
  const { data: products } = useSuspenseQuery(storeProductsQuery);
  const layout = getProductLayout(products.length);
  if (products.length === 0) return null;

  return (
    <section id="the-edit" aria-labelledby="edit-title">
      <div className="container-site section-y">
        <Reveal className="text-center">
          <p className="eyebrow">New</p>
          <h2 id="edit-title" className="h-section mt-4">
            The first <em>edit.</em>
          </h2>
        </Reveal>

        <div
          className={cn(
            "mt-10 grid gap-x-3 gap-y-10 lg:mt-16",
            layout === "editorial"
              ? cn(
                  "mx-auto max-w-[960px] md:gap-x-10",
                  products.length > 1 ? "grid-cols-2" : "max-w-[460px] grid-cols-1",
                )
              : "grid-cols-2 md:grid-cols-3 md:gap-x-8 lg:grid-cols-4",
          )}
        >
          {products.map((product) => (
            <Reveal key={product.id}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
