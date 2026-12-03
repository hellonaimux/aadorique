import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ORDER_STATUSES, STATUS_LABELS, orderTotal, type OrderItem, type OrderStatus } from "@/data/orders";
import { MAX_QUANTITY, formatPrice, salePrice } from "@/data/products";
import { supabase } from "@/integrations/supabase/client";
import { adminOrdersKey, adminProductsKey, fetchAdminProducts } from "@/lib/admin-data";
import { cn } from "@/lib/utils";

import { area, errorText, field, label, smallButton } from "./styles";

type Line = { key: number; productId: string; size: string; quantity: string; unitPrice: string };

const customer = z.object({
  customer_name: z.string().trim().min(2, "Add the customer's name").max(100),
  phone: z.string().trim().regex(/^\+?[0-9][0-9 -]{7,17}$/, "Add a valid phone number"),
  address: z.string().trim().max(300),
  area: z.string().trim().max(100),
  note: z.string().trim().max(500),
  delivery_charge: z.coerce.number().int().min(0).max(100_000),
});

/** Adds an order by hand, for orders taken on WhatsApp or by phone. */
export function OrderForm({ onClose }: { onClose: () => void }) {
  const queryClient = useQueryClient();
  const { data: products = [] } = useQuery({ queryKey: adminProductsKey, queryFn: fetchAdminProducts });
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [place, setPlace] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<OrderStatus>("confirmed");
  const [delivery, setDelivery] = useState("0");
  const [lines, setLines] = useState<Line[]>([
    { key: 0, productId: "", size: "", quantity: "1", unitPrice: "" },
  ]);
  const [error, setError] = useState("");

  const patchLine = (key: number, patch: Partial<Line>) =>
    setLines((current) => current.map((line) => (line.key === key ? { ...line, ...patch } : line)));

  const pickProduct = (key: number, productId: string) => {
    const product = products.find((item) => item.id === productId);
    patchLine(key, {
      productId,
      size: product?.sizes[0] ?? "",
      unitPrice: product
        ? String(salePrice({ price: product.price, discountPrice: product.discount_price }))
        : "",
    });
  };

  const items: OrderItem[] = lines.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId);
    const quantity = Number(line.quantity);
    const unitPrice = Number(line.unitPrice);
    if (!product || !line.size) return [];
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) return [];
    if (!Number.isInteger(unitPrice) || unitPrice < 0) return [];
    return [
      { product_id: product.id, name: product.name, code: product.code, size: line.size, quantity, unit_price: unitPrice },
    ];
  });
  const deliveryCharge = Number.isInteger(Number(delivery)) && Number(delivery) >= 0 ? Number(delivery) : 0;
  const total = orderTotal(items, deliveryCharge);

  const save = useMutation({
    mutationFn: async () => {
      const parsed = customer.safeParse({
        customer_name: name,
        phone,
        address,
        area: place,
        note,
        delivery_charge: delivery,
      });
      if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Check the details.");
      if (items.length !== lines.length) {
        throw new Error(`Each line needs a product, a size, a quantity from 1 to ${MAX_QUANTITY} and a price.`);
      }
      const { error: failure } = await supabase.from("orders").insert({
        ...parsed.data,
        status,
        items,
        total: orderTotal(items, parsed.data.delivery_charge),
      });
      if (failure) throw new Error("The order could not be saved.");
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: adminOrdersKey });
      onClose();
    },
    onError: (failure) => setError(failure.message),
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setError("");
    save.mutate();
  };

  return (
    <Dialog open onOpenChange={(open) => (open ? undefined : onClose())}>
      <DialogContent className="max-h-[92dvh] max-w-[720px] overflow-y-auto rounded-none bg-cream sm:rounded-none">
        <DialogHeader>
          <DialogTitle className="font-serif text-[28px] font-medium">Add order</DialogTitle>
          <DialogDescription>For an order taken on WhatsApp, Messenger or by phone.</DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="order-name" className={label}>
              Customer name
            </label>
            <input id="order-name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
          </div>
          <div>
            <label htmlFor="order-phone" className={label}>
              Phone
            </label>
            <input
              id="order-phone"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={field}
            />
          </div>
          <div>
            <label htmlFor="order-address" className={label}>
              Address
            </label>
            <input id="order-address" value={address} onChange={(e) => setAddress(e.target.value)} className={field} />
          </div>
          <div>
            <label htmlFor="order-area" className={label}>
              Area
            </label>
            <input id="order-area" value={place} onChange={(e) => setPlace(e.target.value)} className={field} />
          </div>

          <fieldset className="sm:col-span-2">
            <legend className={label}>Items</legend>
            <ul className="grid gap-3">
              {lines.map((line, index) => {
                const product = products.find((item) => item.id === line.productId);
                return (
                  <li
                    key={line.key}
                    className="grid grid-cols-2 gap-2 border border-hairline p-3 sm:grid-cols-[minmax(0,2fr)_1fr_80px_110px_44px]"
                  >
                    <select
                      aria-label={`Product, line ${index + 1}`}
                      value={line.productId}
                      onChange={(e) => pickProduct(line.key, e.target.value)}
                      className={cn(field, "col-span-2 sm:col-span-1")}
                    >
                      <option value="">Choose a product</option>
                      {products.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name} ({item.code})
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label={`Size, line ${index + 1}`}
                      value={line.size}
                      disabled={!product}
                      onChange={(e) => patchLine(line.key, { size: e.target.value })}
                      className={field}
                    >
                      {(product?.sizes ?? []).map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                    <input
                      aria-label={`Quantity, line ${index + 1}`}
                      inputMode="numeric"
                      value={line.quantity}
                      onChange={(e) => patchLine(line.key, { quantity: e.target.value })}
                      className={field}
                    />
                    <input
                      aria-label={`Price each, line ${index + 1}`}
                      inputMode="numeric"
                      placeholder="Price each"
                      value={line.unitPrice}
                      onChange={(e) => patchLine(line.key, { unitPrice: e.target.value })}
                      className={field}
                    />
                    <button
                      type="button"
                      aria-label={`Remove line ${index + 1}`}
                      disabled={lines.length === 1}
                      onClick={() => setLines((current) => current.filter((item) => item.key !== line.key))}
                      className="inline-flex size-11 items-center justify-center text-maroon disabled:opacity-30"
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={() =>
                setLines((current) => [
                  ...current,
                  {
                    key: Math.max(...current.map((line) => line.key)) + 1,
                    productId: "",
                    size: "",
                    quantity: "1",
                    unitPrice: "",
                  },
                ])
              }
              className={cn(smallButton, "mt-3")}
            >
              Add another item
            </button>
          </fieldset>

          <div>
            <label htmlFor="order-delivery" className={label}>
              Delivery charge (৳)
            </label>
            <input
              id="order-delivery"
              inputMode="numeric"
              value={delivery}
              onChange={(e) => setDelivery(e.target.value)}
              className={field}
            />
          </div>
          <div>
            <label htmlFor="order-status" className={label}>
              Status
            </label>
            <select
              id="order-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as OrderStatus)}
              className={field}
            >
              {ORDER_STATUSES.map((value) => (
                <option key={value} value={value}>
                  {STATUS_LABELS[value]}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="order-note" className={label}>
              Note
            </label>
            <textarea id="order-note" rows={2} value={note} onChange={(e) => setNote(e.target.value)} className={area} />
          </div>

          <p className="text-[18px] sm:col-span-2">
            Total: <strong className="font-medium">{formatPrice(total)}</strong>
          </p>

          {error ? (
            <p role="alert" className={cn(errorText, "mt-0 sm:col-span-2")}>
              {error}
            </p>
          ) : null}

          <div className="flex justify-end gap-3 sm:col-span-2">
            <button type="button" onClick={onClose} className="btn btn-outline">
              Cancel
            </button>
            <button type="submit" disabled={save.isPending} className="btn btn-solid disabled:opacity-60">
              {save.isPending ? "Saving…" : "Save order"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
