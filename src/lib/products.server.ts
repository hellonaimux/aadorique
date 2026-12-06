import { createClient } from "@supabase/supabase-js";

import { PRODUCT_COLUMNS, toProduct, type Product } from "@/data/products";
import type { Database } from "@/integrations/supabase/types";

/** Products switched on for the store, read as an anonymous visitor would. */
export async function fetchStoreProducts(): Promise<Product[]> {
  // The VITE_ copies are baked in at build time, so the store also loads on a host
  // (such as Vercel) where the server-side variables were never set.
  const url = process.env["SUPABASE_URL"] || import.meta.env["VITE_SUPABASE_URL"];
  const key =
    process.env["SUPABASE_PUBLISHABLE_KEY"] || import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("The store's backend is not configured.");

  const supabasePublic = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    // Opaque sb_ keys aren't JWTs; send only apikey, not the default Authorization bearer.
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });

  const { data, error } = await supabasePublic
    .from("products")
    .select(PRODUCT_COLUMNS)
    .eq("show_on_store", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true })
    .limit(200);
  if (error) {
    console.error("Could not load store products:", error.message);
    throw new Error("The products could not be loaded.");
  }
  return data.map(toProduct);
}
