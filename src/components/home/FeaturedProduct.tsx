import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Minus, Plus } from "lucide-react";
import { useState } from "react";

import { WhatsAppIcon } from "@/components/site/icons";
import { ImageSlot } from "@/components/site/ImageSlot";
import { whatsappLink } from "@/config/site";
import {
  MAX_QUANTITY,
  clampQuantity,
  formatPrice,
  hasDiscount,
  orderMessage,
  salePrice,
  type Product,
  type Size,
} from "@/data/products";
import { storeProductsQuery } from "@/lib/store-products";
import { cn } from "@/lib/utils";

const arrow =
  "inline-flex size-11 items-center justify-center border border-hairline text-maroon transition-colors duration-300 hover:bg-maroon hover:text-cream";
const stepper =
  "inline-flex size-12 items-center justify-center text-maroon transition-colors duration-300 hover:bg-blush-soft disabled:opacity-35 disabled:hover:bg-transparent";

function ProductPanel({ product }: { product: Product }) {
  const [photo, setPhoto] = useState(0);
  const [size, setSize] = useState<Size | null>(null);
  const [quantity, setQuantity] = useState(1);
  const images = product.images.length > 0 ? product.images : [""];

  return (
    <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
      {/* Photos */}
      <div className="flex flex-col-reverse gap-3 lg:flex-row lg:gap-4">
        {images.length > 1 ? (
          <ul className="flex gap-2 lg:w-16 lg:shrink-0 lg:flex-col">
            {images.map((image, index) => (
              <li key={index} className="w-14 lg:w-full">
                <button
                  type="button"
                  aria-label={`Photo ${index + 1} of ${product.name}`}
                  aria-pressed={photo === index}
                  onClick={() => setPhoto(index)}
                  className={cn(
                    "block w-full border transition-colors duration-300",
                    photo === index ? "border-maroon" : "border-transparent hover:border-hairline",
                  )}
                >
                  <ImageSlot aspect="4/5" label={String(index + 1)} src={image} alt="" compact />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="min-w-0 flex-1">
          <ImageSlot
            aspect="4/5"
            label={`${product.name} · ${photo + 1}`}
            src={images[photo]}
            alt={product.name}
          />
        </div>
      </div>

      {/* Details */}
      <div className="lg:py-6" aria-live="polite">
        <h2 id="new-in-title" className="font-serif text-[36px] leading-[1.08] font-medium lg:text-[48px]">
          {product.name}
        </h2>
        <p className="mt-3 text-[18px] tracking-[0.03em]">
          {formatPrice(salePrice(product))}
          {hasDiscount(product) ? (
            <s className="ml-3 text-[15px] text-muted-foreground">
              <span className="sr-only">Regular price </span>
              {formatPrice(product.price)}
            </s>
          ) : null}
        </p>
        <p className="mt-2 text-muted-foreground">{product.tagline}</p>

        <div className="mt-8 border-t border-hairline pt-7">
          <p className="ui-label text-[11px]">
            Size{size ? <span className="text-muted-foreground"> · {size}</span> : null}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((option) => (
              <button
                key={option}
                type="button"
                aria-label={`Size ${option}`}
                aria-pressed={size === option}
                onClick={() => setSize(option)}
                className={cn(
                  "inline-flex h-12 min-w-12 items-center justify-center border px-3 text-[13px] font-medium tracking-[0.08em] transition-colors duration-300",
                  size === option
                    ? "border-maroon bg-maroon text-cream"
                    : "border-hairline text-ink hover:border-maroon",
                )}
              >
                {option}
              </button>
            ))}
          </div>

          <p className="ui-label mt-7 text-[11px]">Quantity</p>
          <div className="mt-3 inline-flex items-center border border-hairline">
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={quantity <= 1}
              onClick={() => setQuantity((value) => clampQuantity(value - 1))}
              className={stepper}
            >
              <Minus size={16} strokeWidth={1.4} aria-hidden="true" />
            </button>
            <output aria-label="Quantity" className="w-10 text-center text-[15px]">
              {quantity}
            </output>
            <button
              type="button"
              aria-label="Increase quantity"
              disabled={quantity >= MAX_QUANTITY}
              onClick={() => setQuantity((value) => clampQuantity(value + 1))}
              className={stepper}
            >
              <Plus size={16} strokeWidth={1.4} aria-hidden="true" />
            </button>
          </div>

          {product.available ? (
            <a
              href={whatsappLink(orderMessage(product, size, quantity))}
              target="_blank"
              rel="noreferrer"
              className="btn btn-solid mt-8 w-full"
            >
              <WhatsAppIcon />
              Order on WhatsApp
            </a>
          ) : null}
          {product.available ? (
            <Link
              to="/checkout"
              search={{ product: product.slug, ...(size ? { size } : {}), qty: quantity }}
              className="btn btn-outline mt-3 w-full"
            >
              Order online
            </Link>
          ) : (
            <p className="ui-label mt-8 flex min-h-12 items-center text-muted-foreground">Sold out</p>
          )}
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="ui-label mt-2 inline-flex min-h-11 items-center text-burgundy underline underline-offset-[6px]"
          >
            View full details
          </Link>
        </div>
      </div>
    </div>
  );
}

/** One piece at a time, laid out like its own page; arrows and dots move between pieces. */
export function FeaturedProduct() {
  const { data: products } = useSuspenseQuery(storeProductsQuery);
  const [index, setIndex] = useState(0);
  const count = products.length;
  const product = products[index] ?? products[0];
  if (!product) return null;

  const go = (step: number) => setIndex((current) => (current + step + count) % count);

  return (
    <section id="new-in" aria-labelledby="new-in-title" className="border-t border-hairline">
      <div className="container-site section-y">
        <div className="flex items-center justify-center gap-5">
          {count > 1 ? (
            <button type="button" aria-label="Previous piece" onClick={() => go(-1)} className={arrow}>
              <ArrowLeft size={18} strokeWidth={1.4} aria-hidden="true" />
            </button>
          ) : null}
          <p className="eyebrow min-w-[9em] text-center">
            New in{count > 1 ? ` · ${index + 1} / ${count}` : ""}
          </p>
          {count > 1 ? (
            <button type="button" aria-label="Next piece" onClick={() => go(1)} className={arrow}>
              <ArrowRight size={18} strokeWidth={1.4} aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <ProductPanel key={product.id} product={product} />

        {count > 1 ? (
          <div className="mt-8 flex justify-center lg:mt-12">
            {products.map((item, dot) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show ${item.name}`}
                aria-current={dot === index ? "true" : undefined}
                onClick={() => setIndex(dot)}
                className="inline-flex size-11 items-center justify-center"
              >
                <span
                  className={cn(
                    "size-2.5 rounded-full border border-maroon transition-colors duration-300",
                    dot === index ? "bg-maroon" : "bg-transparent",
                  )}
                />
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
