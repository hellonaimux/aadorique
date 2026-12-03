import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import { ProductEditor } from "@/components/admin/ProductEditor";
import { smallButton, td, th } from "@/components/admin/styles";
import { ImageSlot } from "@/components/site/ImageSlot";
import { Switch } from "@/components/ui/switch";
import {
  formatPrice,
  hasDiscount,
  productImageUrl,
  type ProductRow,
} from "@/data/products";
import { supabase } from "@/integrations/supabase/client";
import { adminProductsKey, fetchAdminProducts } from "@/lib/admin-data";

export const Route = createFileRoute("/_authenticated/admin/")({
  component: AdminProducts,
});

function AdminProducts() {
  const queryClient = useQueryClient();
  const { data: products = [], isPending, isError } = useQuery({
    queryKey: adminProductsKey,
    queryFn: fetchAdminProducts,
  });
  const [editing, setEditing] = useState<ProductRow | "new" | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const refresh = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: adminProductsKey }),
      queryClient.invalidateQueries({ queryKey: ["store-products"] }),
    ]);

  const setShown = useMutation({
    mutationFn: async ({ id, shown }: { id: string; shown: boolean }) => {
      const { error } = await supabase.from("products").update({ show_on_store: shown }).eq("id", id);
      if (error) throw new Error("The change could not be saved.");
    },
    onSuccess: refresh,
    onError: (error) => toast.error(error.message),
  });

  const remove = useMutation({
    mutationFn: async (product: ProductRow) => {
      const { error } = await supabase.from("products").delete().eq("id", product.id);
      if (error) throw new Error("The product could not be deleted.");
      if (product.images.length > 0) {
        await supabase.storage.from("product-images").remove(product.images);
      }
    },
    onSuccess: async () => {
      setConfirmDelete(null);
      toast.success("Product deleted");
      await refresh();
    },
    onError: (error) => toast.error(error.message),
  });

  const nextSortOrder = products.reduce((max, product) => Math.max(max, product.sort_order), 0) + 1;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-[36px] leading-tight font-medium">Products</h1>
          <p className="mt-1 text-muted-foreground">
            {products.length} in the list, {products.filter((p) => p.show_on_store).length} shown on the
            store
          </p>
        </div>
        <button type="button" onClick={() => setEditing("new")} className="btn btn-solid">
          Add product
        </button>
      </div>

      <div className="mt-8 overflow-x-auto border border-hairline bg-ivory">
        <table className="w-full min-w-[820px] border-collapse">
          <thead className="border-b border-hairline">
            <tr>
              <th className={th}>Photo</th>
              <th className={th}>Name</th>
              <th className={th}>Code</th>
              <th className={th}>Sizes</th>
              <th className={th}>Price</th>
              <th className={th}>Discount price</th>
              <th className={th}>Show on store</th>
              <th className={th}>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-hairline last:border-b-0">
                <td className={td}>
                  <div className="w-12">
                    <ImageSlot
                      aspect="4/5"
                      label="None"
                      src={product.images[0] ? productImageUrl(product.images[0]) : undefined}
                      alt=""
                      compact
                    />
                  </div>
                </td>
                <td className={td}>
                  <span className="font-medium">{product.name}</span>
                  <span className="block text-[12px] text-muted-foreground">
                    {product.images.length} {product.images.length === 1 ? "photo" : "photos"}
                    {product.available ? "" : " · Sold out"}
                  </span>
                </td>
                <td className={td}>{product.code}</td>
                <td className={td}>{product.sizes.join(", ")}</td>
                <td className={td}>{formatPrice(product.price)}</td>
                <td className={td}>
                  {hasDiscount({ price: product.price, discountPrice: product.discount_price })
                    ? formatPrice(product.discount_price ?? 0)
                    : "—"}
                </td>
                <td className={td}>
                  <Switch
                    checked={product.show_on_store}
                    disabled={setShown.isPending}
                    onCheckedChange={(shown) => setShown.mutate({ id: product.id, shown })}
                    aria-label={`Show ${product.name} on store`}
                  />
                </td>
                <td className={`${td} whitespace-nowrap text-right`}>
                  <button type="button" onClick={() => setEditing(product)} className={smallButton}>
                    Edit
                  </button>{" "}
                  {confirmDelete === product.id ? (
                    <button
                      type="button"
                      disabled={remove.isPending}
                      onClick={() => remove.mutate(product)}
                      className={`${smallButton} border-destructive text-destructive`}
                    >
                      Confirm delete
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(product.id)}
                      aria-label={`Delete ${product.name}`}
                      className={smallButton}
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {isPending ? <p className="p-6 text-muted-foreground">Loading products…</p> : null}
        {isError ? <p className="p-6 text-destructive">The products could not be loaded.</p> : null}
        {!isPending && !isError && products.length === 0 ? (
          <p className="p-6 text-muted-foreground">No products yet. Add your first one.</p>
        ) : null}
      </div>

      {editing ? (
        <ProductEditor
          product={editing === "new" ? null : editing}
          nextSortOrder={nextSortOrder}
          onClose={() => setEditing(null)}
        />
      ) : null}
    </>
  );
}
