import { Reveal } from "@/components/site/Reveal";
import { getProductLayout, products } from "@/data/products";
import { cn } from "@/lib/utils";

import { ProductCard } from "./ProductCard";

export function ProductsSection() {
  const layout = getProductLayout(products.length);

  return (
    <section id="the-edit" aria-labelledby="edit-title" className="border-t border-hairline">
      <div className="container-site section-y">
        <Reveal className="text-center">
          <p className="eyebrow">New</p>
          <h2 id="edit-title" className="h-section mt-4">
            Two pieces. <em>One mood.</em>
          </h2>
        </Reveal>

        {layout === "editorial" ? (
          <div className="mx-auto mt-14 grid max-w-[1120px] gap-14 md:grid-cols-2 md:gap-x-10 lg:mt-20 lg:gap-x-20">
            {products.map((product, index) => (
              <Reveal key={product.id} className={cn(index === 1 && "md:mt-[72px]")}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-x-10">
            {products.map((product) => (
              <Reveal key={product.id}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
