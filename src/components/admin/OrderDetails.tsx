import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { STATUS_LABELS, orderDay, orderTotal, type Order } from "@/data/orders";
import { formatPrice } from "@/data/products";
import { supabase } from "@/integrations/supabase/client";
import { adminOrdersKey } from "@/lib/admin-data";

import { field, label, smallButton } from "./styles";

export function OrderDetails({ order, onClose }: { order: Order; onClose: () => void }) {
  const queryClient = useQueryClient();
  const [delivery, setDelivery] = useState(String(order.delivery_charge));
  const [confirmDelete, setConfirmDelete] = useState(false);

  const done = async (message: string) => {
    toast.success(message);
    await queryClient.invalidateQueries({ queryKey: adminOrdersKey });
    onClose();
  };

  const saveDelivery = useMutation({
    mutationFn: async () => {
      const charge = Number(delivery);
      if (!Number.isInteger(charge) || charge < 0) throw new Error("Use a whole amount in taka.");
      const { error } = await supabase
        .from("orders")
        .update({ delivery_charge: charge, total: orderTotal(order.items, charge) })
        .eq("id", order.id);
      if (error) throw new Error("The delivery charge could not be saved.");
    },
    onSuccess: () => done("Delivery charge saved"),
    onError: (error) => toast.error(error.message),
  });

  const remove = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("orders").delete().eq("id", order.id);
      if (error) throw new Error("The order could not be deleted.");
    },
    onSuccess: () => done("Order deleted"),
    onError: (error) => toast.error(error.message),
  });

  return (
    <Dialog open onOpenChange={(open) => (open ? undefined : onClose())}>
      <DialogContent className="max-h-[92dvh] max-w-[560px] overflow-y-auto rounded-none bg-cream sm:rounded-none">
        <DialogHeader>
          <DialogTitle className="font-serif text-[28px] font-medium">Order #{order.order_number}</DialogTitle>
          <DialogDescription>
            {orderDay(order)} · {STATUS_LABELS[order.status]}
          </DialogDescription>
        </DialogHeader>

        <dl className="grid grid-cols-[110px_minmax(0,1fr)] gap-x-4 gap-y-2 text-[15px]">
          <dt className="text-muted-foreground">Customer</dt>
          <dd>{order.customer_name}</dd>
          <dt className="text-muted-foreground">Phone</dt>
          <dd>{order.phone}</dd>
          <dt className="text-muted-foreground">Address</dt>
          <dd className="break-words">{order.address || "—"}</dd>
          <dt className="text-muted-foreground">Area</dt>
          <dd>{order.area || "—"}</dd>
          <dt className="text-muted-foreground">Note</dt>
          <dd className="break-words">{order.note || "—"}</dd>
        </dl>

        <ul className="border-y border-hairline py-3 text-[15px]">
          {order.items.map((item, index) => (
            <li key={index} className="flex justify-between gap-4 py-1">
              <span>
                {item.name} ({item.code}) · {item.size} × {item.quantity}
              </span>
              <span>{formatPrice(item.unit_price * item.quantity)}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-end gap-3">
          <div className="flex-1">
            <label htmlFor="details-delivery" className={label}>
              Delivery charge (৳)
            </label>
            <input
              id="details-delivery"
              inputMode="numeric"
              value={delivery}
              onChange={(e) => setDelivery(e.target.value)}
              className={field}
            />
          </div>
          <button
            type="button"
            disabled={saveDelivery.isPending}
            onClick={() => saveDelivery.mutate()}
            className={`${smallButton} min-h-11`}
          >
            Save charge
          </button>
        </div>

        <p className="text-[18px]">
          Total: <strong className="font-medium">{formatPrice(order.total)}</strong>
        </p>

        <div className="flex justify-between gap-3">
          {confirmDelete ? (
            <button
              type="button"
              disabled={remove.isPending}
              onClick={() => remove.mutate()}
              className={`${smallButton} min-h-11 border-destructive text-destructive`}
            >
              Confirm delete
            </button>
          ) : (
            <button type="button" onClick={() => setConfirmDelete(true)} className={`${smallButton} min-h-11`}>
              Delete order
            </button>
          )}
          <button type="button" onClick={onClose} className="btn btn-outline">
            Close
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
