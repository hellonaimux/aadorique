export const ORDER_STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export function isOrderStatus(value: unknown): value is OrderStatus {
  return typeof value === "string" && (ORDER_STATUSES as readonly string[]).includes(value);
}

/** One line of an order, copied from the product at the time of ordering. */
export type OrderItem = {
  product_id: string;
  name: string;
  code: string;
  size: string;
  quantity: number;
  unit_price: number;
};

export type Order = {
  id: string;
  order_number: number;
  customer_name: string;
  phone: string;
  address: string;
  area: string;
  note: string;
  status: OrderStatus;
  items: OrderItem[];
  delivery_charge: number;
  total: number;
  created_at: string;
};

/** Reads the items column, dropping anything that is not a complete line. */
export function parseItems(value: unknown): OrderItem[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => {
    if (typeof entry !== "object" || entry === null) return [];
    const item = entry as Record<string, unknown>;
    const quantity = Number(item["quantity"]);
    const unitPrice = Number(item["unit_price"]);
    if (!Number.isFinite(quantity) || !Number.isFinite(unitPrice)) return [];
    return [
      {
        product_id: String(item["product_id"] ?? ""),
        name: String(item["name"] ?? ""),
        code: String(item["code"] ?? ""),
        size: String(item["size"] ?? ""),
        quantity,
        unit_price: unitPrice,
      },
    ];
  });
}

/** Items at their unit price, plus the delivery charge. */
export function orderTotal(
  items: Pick<OrderItem, "quantity" | "unit_price">[],
  deliveryCharge: number,
): number {
  return items.reduce((sum, item) => sum + item.quantity * item.unit_price, 0) + deliveryCharge;
}

export function itemsSummary(items: OrderItem[]): string {
  return items
    .map((item) => `${item.name} (${item.code}) · ${item.size} × ${item.quantity}`)
    .join("; ");
}

export type OrderFilters = {
  status: OrderStatus | "all";
  /** Matches order number, customer name or phone. */
  search: string;
  /** yyyy-mm-dd, inclusive; empty for no limit. */
  from: string;
  to: string;
};

/** The search box: order number, customer name or phone, ignoring case. */
export function matchesSearch(order: Order, search: string): boolean {
  const needle = search.trim().toLowerCase();
  if (!needle) return true;
  return (
    String(order.order_number).includes(needle.replace(/^#/, "")) ||
    order.customer_name.toLowerCase().includes(needle) ||
    order.phone.toLowerCase().includes(needle)
  );
}

export const EXPORT_HEADERS = [
  "Order no.",
  "Date",
  "Status",
  "Customer",
  "Phone",
  "Address",
  "Area",
  "Items",
  "Pieces",
  "Delivery charge",
  "Total",
  "Note",
] as const;

/** One spreadsheet row per order, in EXPORT_HEADERS order. */
export function orderExportRow(order: Order): (string | number)[] {
  return [
    order.order_number,
    order.created_at.slice(0, 10),
    STATUS_LABELS[order.status],
    order.customer_name,
    order.phone,
    order.address,
    order.area,
    itemsSummary(order.items),
    order.items.reduce((sum, item) => sum + item.quantity, 0),
    order.delivery_charge,
    order.total,
    order.note,
  ];
}

/** The day an order was placed, in the viewer's own time zone, as yyyy-mm-dd. */
export function orderDay(order: Pick<Order, "created_at">): string {
  const date = new Date(order.created_at);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Status, search text and the date range together. */
export function matchesFilters(order: Order, filters: OrderFilters): boolean {
  if (filters.status !== "all" && order.status !== filters.status) return false;
  if (!matchesSearch(order, filters.search)) return false;
  const day = orderDay(order);
  if (filters.from && day < filters.from) return false;
  if (filters.to && day > filters.to) return false;
  return true;
}
