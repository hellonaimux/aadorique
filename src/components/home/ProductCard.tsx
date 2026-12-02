import { Link } from "@tanstack/react-router";

import { ImageSlot } from "@/components/site/ImageSlot";
import { formatPrice, hasDiscount, salePrice, type Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const [first, second] = product.images;

  return (
    <article className="group/card text-center">
      <Link
        to="/product/$slug"
        params={{ slug: product.slug }}
        aria-label={`${product.name}, view piece`}
        className="relative block"
      >
        <ImageSlot aspect="4/5" label={product.name} src={first} alt={product.name} />
        {second ? (
          <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-focus-within/card:opacity-100 group-hover/card:opacity-100 motion-reduce:transition-none">
            <ImageSlot aspect="4/5" label={product.name} src={second} alt="" className="h-full" />
          </div>
        ) : null}
        {product.badge ? (
          <span className="ui-label absolute left-2 top-2 bg-blush px-2.5 py-1.5 text-[10px] text-maroon lg:left-3 lg:top-3">
            {product.badge}
          </span>
        ) : null}
      </Link>

      <h3 className="mt-5 font-serif text-[22px] leading-[1.15] font-medium lg:text-[28px]">
        {product.name}
      </h3>
      <p className="mt-2 text-[15px] tracking-[0.04em]">
        {formatPrice(salePrice(product))}
        {hasDiscount(product) ? (
          <s className="ml-2 text-[13px] text-muted-foreground">
            <span className="sr-only">Regular price </span>
            {formatPrice(product.price)}
          </s>
        ) : null}
      </p>
      <p className="mt-1 text-[13px] text-muted-foreground">
        {product.available ? product.tagline : "Sold out"}
      </p>
    </article>
  );
}
