import { isOrderStatus, parseItems, type Order } from "@/data/orders";
import { PRODUCT_COLUMNS, type ProductRow } from "@/data/products";
import { supabase } from "@/integrations/supabase/client";

// Reads for the admin panel. They run in the browser as the signed-in admin;
// the database only answers them for an account with the admin role.
export const adminProductsKey = ["admin", "products"] as const;
export const adminOrdersKey = ["admin", "orders"] as const;

export async function fetchAdminProducts(): Promise<ProductRow[]> {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_COLUMNS)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true })
    .limit(500);
  if (error) throw new Error("The products could not be loaded.");
  return data;
}

const PAGE = 1000;

/** Every order, newest first, read a page at a time. */
export async function fetchAdminOrders(): Promise<Order[]> {
  const orders: Order[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from("orders")
      .select(
        "id, order_number, customer_name, phone, address, area, note, status, items, delivery_charge, total, created_at",
      )
      .order("created_at", { ascending: false })
      .range(from, from + PAGE - 1);
    if (error) throw new Error("The orders could not be loaded.");
    for (const row of data) {
      orders.push({
        ...row,
        status: isOrderStatus(row.status) ? row.status : "pending",
        items: parseItems(row.items),
      });
    }
    if (data.length < PAGE) return orders;
  }
}
