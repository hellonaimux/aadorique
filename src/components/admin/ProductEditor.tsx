import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Trash2 } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { z } from "zod";

import { ImageSlot } from "@/components/site/ImageSlot";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { SIZE_OPTIONS, productImageUrl, slugify, type ProductRow } from "@/data/products";
import { supabase } from "@/integrations/supabase/client";
import { adminProductsKey } from "@/lib/admin-data";
import { cn } from "@/lib/utils";

import { area, errorText, field, label, smallButton } from "./styles";

const MAX_PHOTO_BYTES = 8 * 1024 * 1024;
const PHOTO_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

const money = z.coerce.number().int("Use whole taka").min(0).max(10_000_000);

const schema = z
  .object({
    name: z.string().trim().min(2, "Give the product a name").max(80),
    code: z.string().trim().min(1, "Give the product a code").max(30),
    tagline: z.string().trim().max(120),
    badge: z.string().trim().max(20),
    price: money,
    discountPrice: z.union([z.literal(""), money]),
    sizes: z.array(z.string()).min(1, "Pick at least one size"),
    sortOrder: z.coerce.number().int().min(0).max(9999),
  })
  .refine((value) => value.discountPrice === "" || value.discountPrice < value.price, {
    message: "The discount price must be lower than the price",
  });

type Props = {
  /** The product to edit, or null to add a new one. */
  product: ProductRow | null;
  nextSortOrder: number;
  onClose: () => void;
};

export function ProductEditor({ product, nextSortOrder, onClose }: Props) {
  const queryClient = useQueryClient();
  const [name, setName] = useState(product?.name ?? "");
  const [code, setCode] = useState(product?.code ?? "");
  const [tagline, setTagline] = useState(product?.tagline ?? "");
  const [badge, setBadge] = useState(product?.badge ?? "");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [discountPrice, setDiscountPrice] = useState(
    product?.discount_price != null ? String(product.discount_price) : "",
  );
  const [sizes, setSizes] = useState<string[]>(product?.sizes ?? ["S", "M", "L", "XL"]);
  const [images, setImages] = useState<string[]>(product?.images ?? []);
  const [showOnStore, setShowOnStore] = useState(product?.show_on_store ?? false);
  const [available, setAvailable] = useState(product?.available ?? true);
  const [sortOrder, setSortOrder] = useState(String(product?.sort_order ?? nextSortOrder));
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const toggleSize = (size: string) =>
    setSizes((current) =>
      current.includes(size) ? current.filter((item) => item !== size) : [...current, size],
    );

  const addPhotos = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length === 0) return;
    setError("");
    setUploading(true);
    try {
      for (const file of files) {
        const extension = PHOTO_TYPES[file.type];
        if (!extension) {
          setError(`${file.name}: use a JPG, PNG or WebP photo.`);
          continue;
        }
        if (file.size > MAX_PHOTO_BYTES) {
          setError(`${file.name}: the photo is larger than 8 MB.`);
          continue;
        }
        const fileName = `${crypto.randomUUID()}.${extension}`;
        const { error: failure } = await supabase.storage
          .from("product-images")
          .upload(fileName, file, { contentType: file.type, cacheControl: "31536000" });
        if (failure) {
          setError(`${file.name}: the photo could not be uploaded.`);
          continue;
        }
        setImages((current) => [...current, fileName]);
      }
    } finally {
      setUploading(false);
    }
  };

  const moveEarlier = (index: number) =>
    setImages((current) => {
      const next = [...current];
      const [moved] = next.splice(index, 1);
      if (moved) next.splice(index - 1, 0, moved);
      return next;
    });

  const save = useMutation({
    mutationFn: async () => {
      const parsed = schema.safeParse({ name, code, tagline, badge, price, discountPrice, sizes, sortOrder });
      if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Check the details.");
      const value = parsed.data;
      const row = {
        name: value.name,
        code: value.code,
        tagline: value.tagline,
        badge: value.badge || null,
        price: value.price,
        discount_price: value.discountPrice === "" ? null : value.discountPrice,
        // Keep the sizes in the usual order, whatever order they were ticked in.
        sizes: SIZE_OPTIONS.filter((size) => value.sizes.includes(size)),
        images,
        show_on_store: showOnStore,
        available,
        sort_order: value.sortOrder,
      };
      const { error: failure } = product
        ? await supabase.from("products").update(row).eq("id", product.id)
        : await supabase.from("products").insert({ ...row, slug: slugify(value.name) || crypto.randomUUID() });
      if (failure) {
        throw new Error(
          failure.code === "23505"
            ? "Another product already uses this name or code."
            : "The product could not be saved.",
        );
      }
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminProductsKey }),
        queryClient.invalidateQueries({ queryKey: ["store-products"] }),
      ]);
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
          <DialogTitle className="font-serif text-[28px] font-medium">
            {product ? "Edit product" : "Add product"}
          </DialogTitle>
          <DialogDescription>Photos, price, sizes and whether the store shows it.</DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <p className={label}>Photos</p>
            <ul className="flex flex-wrap gap-3">
              {images.map((fileName, index) => (
                <li key={fileName} className="w-24">
                  <ImageSlot
                    aspect="4/5"
                    label={String(index + 1)}
                    src={productImageUrl(fileName)}
                    alt={`Photo ${index + 1}`}
                    compact
                  />
                  <div className="mt-1 flex justify-between">
                    <button
                      type="button"
                      aria-label={`Move photo ${index + 1} earlier`}
                      disabled={index === 0}
                      onClick={() => moveEarlier(index)}
                      className="inline-flex size-9 items-center justify-center text-maroon disabled:opacity-30"
                    >
                      <ArrowLeft size={16} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove photo ${index + 1}`}
                      onClick={() => setImages((current) => current.filter((item) => item !== fileName))}
                      className="inline-flex size-9 items-center justify-center text-maroon"
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <label className={cn(smallButton, "mt-3 cursor-pointer", uploading && "opacity-50")}>
              {uploading ? "Uploading…" : "Add photos"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                disabled={uploading}
                onChange={(event) => void addPhotos(event)}
                className="sr-only"
              />
            </label>
            <p className="mt-2 text-[13px] text-muted-foreground">
              The first photo is the main one; the second shows when a customer hovers the card.
            </p>
          </div>

          <div>
            <label htmlFor="product-name" className={label}>
              Product name
            </label>
            <input id="product-name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
          </div>
          <div>
            <label htmlFor="product-code" className={label}>
              Product code
            </label>
            <input id="product-code" value={code} onChange={(e) => setCode(e.target.value)} className={field} />
          </div>
          <div>
            <label htmlFor="product-price" className={label}>
              Price (৳)
            </label>
            <input
              id="product-price"
              inputMode="numeric"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className={field}
            />
          </div>
          <div>
            <label htmlFor="product-discount" className={label}>
              Discount price (৳)
            </label>
            <input
              id="product-discount"
              inputMode="numeric"
              placeholder="Leave empty for no discount"
              value={discountPrice}
              onChange={(e) => setDiscountPrice(e.target.value)}
              className={field}
            />
          </div>

          <fieldset className="sm:col-span-2">
            <legend className={label}>Sizes</legend>
            <div className="flex flex-wrap gap-2">
              {SIZE_OPTIONS.map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-pressed={sizes.includes(size)}
                  onClick={() => toggleSize(size)}
                  className={cn(
                    "inline-flex h-11 min-w-11 items-center justify-center border px-3 text-[13px] font-medium transition-colors",
                    sizes.includes(size)
                      ? "border-maroon bg-maroon text-cream"
                      : "border-hairline text-ink hover:border-maroon",
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="sm:col-span-2">
            <label htmlFor="product-tagline" className={label}>
              Short line under the name
            </label>
            <textarea
              id="product-tagline"
              rows={2}
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className={area}
            />
          </div>
          <div>
            <label htmlFor="product-badge" className={label}>
              Badge on the photo
            </label>
            <input
              id="product-badge"
              placeholder="e.g. New"
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              className={field}
            />
          </div>
          <div>
            <label htmlFor="product-order" className={label}>
              Position in the list
            </label>
            <input
              id="product-order"
              inputMode="numeric"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className={field}
            />
          </div>

          <label className="flex min-h-11 items-center gap-3 text-[15px]">
            <Switch checked={showOnStore} onCheckedChange={setShowOnStore} aria-label="Show on store" />
            Show on store
          </label>
          <label className="flex min-h-11 items-center gap-3 text-[15px]">
            <Switch checked={available} onCheckedChange={setAvailable} aria-label="In stock" />
            In stock
          </label>

          {error ? (
            <p role="alert" className={cn(errorText, "mt-0 sm:col-span-2")}>
              {error}
            </p>
          ) : null}

          <div className="flex justify-end gap-3 sm:col-span-2">
            <button type="button" onClick={onClose} className="btn btn-outline">
              Cancel
            </button>
            <button type="submit" disabled={save.isPending || uploading} className="btn btn-solid disabled:opacity-60">
              {save.isPending ? "Saving…" : "Save product"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
