import { Link } from "@tanstack/react-router";

import { ImageSlot } from "@/components/site/ImageSlot";
import { formatPrice, type Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const [first, second] = product.images;

  return (
    <article className="group/card">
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
          <span className="ui-label absolute left-3 top-3 bg-blush px-3 py-2 text-[10px] text-maroon">
            {product.badge}
          </span>
        ) : null}
      </Link>

      <div className="border-b border-hairline pb-7 pt-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
          <h3 className="font-serif text-[28px] leading-[1.15] font-medium">{product.name}</h3>
          <p className="shrink-0 text-[15px] tracking-[0.04em]">{formatPrice(product.price)}</p>
        </div>
        <p className="mt-1 text-muted-foreground">{product.tagline}</p>
        {product.available ? (
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            aria-label={`Order now, ${product.name}`}
            className="btn btn-solid mt-6 w-full sm:w-auto"
          >
            Order now
          </Link>
        ) : (
          <p className="ui-label mt-6 flex min-h-12 items-center text-muted-foreground">Sold out</p>
        )}
      </div>
    </article>
  );
}
