import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, type ErrorComponentProps } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";

import { area, errorText, field, label } from "@/components/admin/styles";
import { MAX_QUANTITY, clampQuantity, formatPrice, salePrice } from "@/data/products";
import { supabase } from "@/integrations/supabase/client";
import { storeProductsQuery } from "@/lib/store-products";

const title = "Checkout — Aadorique";
const description = "Place your Aadorique order.";

type CheckoutSearch = { product?: string; size?: string; qty?: number };

export const Route = createFileRoute("/checkout")({
  validateSearch: (search: Record<string, unknown>): CheckoutSearch => {
    const product = search["product"];
    const size = search["size"];
    const qty = Number(search["qty"]);
    return {
      ...(typeof product === "string" && product ? { product: product.slice(0, 100) } : {}),
      ...(typeof size === "string" && size ? { size: size.slice(0, 20) } : {}),
      ...(Number.isFinite(qty) && qty > 0 ? { qty: clampQuantity(qty) } : {}),
    };
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(storeProductsQuery),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CheckoutPage,
  errorComponent: CheckoutError,
  notFoundComponent: CheckoutError,
});

const details = z.object({
  name: z.string().trim().min(2, "Please add your name").max(100),
  phone: z.string().trim().regex(/^\+?[0-9][0-9 -]{7,17}$/, "Please add a valid phone number"),
  address: z.string().trim().min(5, "Please add your full address").max(300),
  area: z.string().trim().min(2, "Please add your area or city").max(100),
  note: z.string().trim().max(500, "Please keep the note under 500 characters"),
});

function CheckoutError(_props: Partial<ErrorComponentProps>) {
  return (
    <section className="container-site section-y flex min-h-[60svh] flex-col items-center justify-center text-center">
      <h1 className="h-section">This page didn't load.</h1>
      <Link to="/" className="btn btn-solid mt-8">
        Go home
      </Link>
    </section>
  );
}

function CheckoutPage() {
  const search = Route.useSearch();
  const { data: products } = useSuspenseQuery(storeProductsQuery);
  const buyable = products.filter((product) => product.available);

  const [slug, setSlug] = useState(
    buyable.find((product) => product.slug === search.product)?.slug ?? buyable[0]?.slug ?? "",
  );
  const product = buyable.find((item) => item.slug === slug);
  const [size, setSize] = useState(search.size ?? "");
  const [quantity, setQuantity] = useState(search.qty ?? 1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [place, setPlace] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [orderNumber, setOrderNumber] = useState<number | null>(null);

  const chosenSize = product?.sizes.includes(size) ? size : "";

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (!product) return setError("Please choose a piece.");
    if (!chosenSize) return setError("Please choose a size.");
    const parsed = details.safeParse({ name, phone, address, area: place, note });
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Please check your details.");

    setBusy(true);
    const { data, error: failure } = await supabase.rpc("place_order", {
      p_customer_name: parsed.data.name,
      p_phone: parsed.data.phone,
      p_address: parsed.data.address,
      p_area: parsed.data.area,
      p_note: parsed.data.note,
      p_product_id: product.id,
      p_size: chosenSize,
      p_quantity: clampQuantity(quantity),
    });
    setBusy(false);
    if (failure || typeof data !== "number") {
      setError(
        failure?.message.includes("product_unavailable")
          ? "Sorry, this piece is no longer available."
          : "We couldn't place your order. Please check your details and try again.",
      );
      return;
    }
    setOrderNumber(data);
  };

  if (orderNumber !== null) {
    return (
      <section className="container-site section-y flex min-h-[60svh] flex-col items-center justify-center text-center">
        <p className="eyebrow">Thank you</p>
        <h1 className="h-section mt-5">
          Your order <em>is in.</em>
        </h1>
        <p className="mt-5 max-w-[40ch] text-muted-foreground">
          Your order number is <strong className="font-medium text-ink">#{orderNumber}</strong>. We
          will call or message you to confirm it.
        </p>
        <Link to="/" className="btn btn-solid mt-8">
          Back to home
        </Link>
      </section>
    );
  }

  if (buyable.length === 0) {
    return (
      <section className="container-site section-y flex min-h-[60svh] flex-col items-center justify-center text-center">
        <p className="eyebrow">Your order</p>
        <h1 className="h-section mt-5">Nothing to order yet.</h1>
        <Link to="/" className="btn btn-solid mt-8">
          Back to home
        </Link>
      </section>
    );
  }

  return (
    <section className="container-site section-y">
      <div className="mx-auto max-w-[640px]">
        <p className="eyebrow text-center">Your order</p>
        <h1 className="h-section mt-4 text-center">Checkout</h1>

        <form onSubmit={(event) => void submit(event)} className="mt-10 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="checkout-product" className={label}>
              Piece
            </label>
            <select
              id="checkout-product"
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setSize("");
              }}
              className={field}
            >
              {buyable.map((item) => (
                <option key={item.id} value={item.slug}>
                  {item.name} · {formatPrice(salePrice(item))}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="checkout-size" className={label}>
              Size
            </label>
            <select id="checkout-size" value={chosenSize} onChange={(e) => setSize(e.target.value)} className={field}>
              <option value="">Choose a size</option>
              {(product?.sizes ?? []).map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="checkout-quantity" className={label}>
              Quantity
            </label>
            <select
              id="checkout-quantity"
              value={quantity}
              onChange={(e) => setQuantity(clampQuantity(Number(e.target.value)))}
              className={field}
            >
              {Array.from({ length: MAX_QUANTITY }, (_, index) => index + 1).map((count) => (
                <option key={count} value={count}>
                  {count}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="checkout-name" className={label}>
              Your name
            </label>
            <input
              id="checkout-name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={field}
            />
          </div>
          <div>
            <label htmlFor="checkout-phone" className={label}>
              Phone
            </label>
            <input
              id="checkout-phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={field}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="checkout-address" className={label}>
              Full address
            </label>
            <textarea
              id="checkout-address"
              rows={2}
              autoComplete="street-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className={area}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="checkout-area" className={label}>
              Area or city
            </label>
            <input id="checkout-area" value={place} onChange={(e) => setPlace(e.target.value)} className={field} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="checkout-note" className={label}>
              Note (optional)
            </label>
            <textarea id="checkout-note" rows={2} value={note} onChange={(e) => setNote(e.target.value)} className={area} />
          </div>

          <div className="flex items-baseline justify-between border-t border-hairline pt-5 text-[18px] sm:col-span-2">
            <span>Total</span>
            <strong className="font-medium">
              {formatPrice(product ? salePrice(product) * clampQuantity(quantity) : 0)}
            </strong>
          </div>

          {error ? (
            <p role="alert" className={`${errorText} mt-0 sm:col-span-2`}>
              {error}
            </p>
          ) : null}

          <button type="submit" disabled={busy} className="btn btn-solid w-full disabled:opacity-60 sm:col-span-2">
            {busy ? "Placing order…" : "Place order"}
          </button>
        </form>
      </div>
    </section>
  );
}
