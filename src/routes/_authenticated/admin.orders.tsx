import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import { OrderDetails } from "@/components/admin/OrderDetails";
import { OrderForm } from "@/components/admin/OrderForm";
import { field, label, smallButton, td, th } from "@/components/admin/styles";
import {
  EXPORT_HEADERS,
  ORDER_STATUSES,
  STATUS_LABELS,
  isOrderStatus,
  itemsSummary,
  matchesFilters,
  orderDay,
  orderExportRow,
  type Order,
  type OrderFilters,
  type OrderStatus,
} from "@/data/orders";
import { formatPrice } from "@/data/products";
import { supabase } from "@/integrations/supabase/client";
import { adminOrdersKey, fetchAdminOrders } from "@/lib/admin-data";
import { downloadBlob } from "@/lib/download";

type OrdersSearch = { status?: OrderStatus; q?: string; from?: string; to?: string };

const DAY = /^\d{4}-\d{2}-\d{2}$/;

// The filters live in the address, so a filtered list survives a reload and can be bookmarked.
function toSearch(filters: OrderFilters): OrdersSearch {
  return {
    ...(filters.status !== "all" ? { status: filters.status } : {}),
    ...(filters.search ? { q: filters.search } : {}),
    ...(filters.from ? { from: filters.from } : {}),
    ...(filters.to ? { to: filters.to } : {}),
  };
}

export const Route = createFileRoute("/_authenticated/admin/orders")({
  validateSearch: (search: Record<string, unknown>): OrdersSearch => {
    const status = search["status"];
    const q = search["q"];
    const from = search["from"];
    const to = search["to"];
    return {
      ...(isOrderStatus(status) ? { status } : {}),
      ...(typeof q === "string" && q ? { q: q.slice(0, 80) } : {}),
      ...(typeof from === "string" && DAY.test(from) ? { from } : {}),
      ...(typeof to === "string" && DAY.test(to) ? { to } : {}),
    };
  },
  component: AdminOrders,
});

function AdminOrders() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const queryClient = useQueryClient();
  const { data: orders = [], isPending, isError } = useQuery({
    queryKey: adminOrdersKey,
    queryFn: fetchAdminOrders,
  });
  const [adding, setAdding] = useState(false);
  const [viewing, setViewing] = useState<Order | null>(null);
  const [exporting, setExporting] = useState(false);

  const filters: OrderFilters = {
    status: search.status ?? "all",
    search: search.q ?? "",
    from: search.from ?? "",
    to: search.to ?? "",
  };
  const setFilters = (patch: Partial<OrderFilters>) =>
    void navigate({ to: "/admin/orders", search: toSearch({ ...filters, ...patch }), replace: true });
  const filtered = orders.filter((order) => matchesFilters(order, filters));
  const isFiltered = Object.keys(toSearch(filters)).length > 0;

  const setStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: OrderStatus }) => {
      const { error } = await supabase.from("orders").update({ status }).eq("id", id);
      if (error) throw new Error("The status could not be saved.");
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: adminOrdersKey }),
    onError: (error) => toast.error(error.message),
  });

  const downloadExcel = async () => {
    setExporting(true);
    try {
      const { default: writeExcelFile } = await import("write-excel-file/browser");
      const header = EXPORT_HEADERS.map((value) => ({ value, fontWeight: "bold" as const }));
      const widths = [10, 12, 12, 22, 16, 34, 16, 44, 8, 14, 12, 30];
      const blob = await writeExcelFile([header, ...filtered.map(orderExportRow)], {
        columns: widths.map((width) => ({ width })),
      }).toBlob();
      downloadBlob(blob, `aadorique-orders-${new Date().toISOString().slice(0, 10)}.xlsx`);
    } catch (error) {
      console.error(error);
      toast.error("The Excel file could not be made.");
    } finally {
      setExporting(false);
    }
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-[36px] leading-tight font-medium">Orders</h1>
          <p className="mt-1 text-muted-foreground" aria-live="polite">
            Showing {filtered.length} of {orders.length}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={exporting || filtered.length === 0}
            onClick={() => void downloadExcel()}
            className="btn btn-outline disabled:opacity-50"
          >
            {exporting ? "Preparing…" : "Download Excel"}
          </button>
          <button type="button" onClick={() => setAdding(true)} className="btn btn-solid">
            Add order
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 border border-hairline bg-ivory p-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_auto]">
        <div>
          <label htmlFor="filter-search" className={label}>
            Search
          </label>
          <input
            id="filter-search"
            type="search"
            placeholder="Order no., name or phone"
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="filter-status" className={label}>
            Status
          </label>
          <select
            id="filter-status"
            value={filters.status}
            onChange={(e) => setFilters({ status: isOrderStatus(e.target.value) ? e.target.value : "all" })}
            className={field}
          >
            <option value="all">All statuses</option>
            {ORDER_STATUSES.map((status) => (
              <option key={status} value={status}>
                {STATUS_LABELS[status]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filter-from" className={label}>
            From
          </label>
          <input
            id="filter-from"
            type="date"
            value={filters.from}
            onChange={(e) => setFilters({ from: e.target.value })}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="filter-to" className={label}>
            To
          </label>
          <input
            id="filter-to"
            type="date"
            value={filters.to}
            onChange={(e) => setFilters({ to: e.target.value })}
            className={field}
          />
        </div>
        <button
          type="button"
          disabled={!isFiltered}
          onClick={() => setFilters({ status: "all", search: "", from: "", to: "" })}
          className={`${smallButton} min-h-11 self-end`}
        >
          Clear
        </button>
      </div>

      <div className="mt-5 overflow-x-auto border border-hairline bg-ivory">
        <table className="w-full min-w-[900px] border-collapse">
          <thead className="border-b border-hairline">
            <tr>
              <th className={th}>Order</th>
              <th className={th}>Date</th>
              <th className={th}>Customer</th>
              <th className={th}>Items</th>
              <th className={th}>Total</th>
              <th className={th}>Status</th>
              <th className={th}>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((order) => (
              <tr key={order.id} className="border-b border-hairline last:border-b-0">
                <td className={`${td} font-medium`}>#{order.order_number}</td>
                <td className={`${td} whitespace-nowrap`}>{orderDay(order)}</td>
                <td className={td}>
                  {order.customer_name}
                  <span className="block text-[12px] text-muted-foreground">{order.phone}</span>
                </td>
                <td className={`${td} max-w-[320px]`}>{itemsSummary(order.items)}</td>
                <td className={`${td} whitespace-nowrap`}>{formatPrice(order.total)}</td>
                <td className={td}>
                  <select
                    aria-label={`Status of order ${order.order_number}`}
                    value={order.status}
                    disabled={setStatus.isPending}
                    onChange={(e) => {
                      if (isOrderStatus(e.target.value)) setStatus.mutate({ id: order.id, status: e.target.value });
                    }}
                    className={`${field} h-10 w-[140px]`}
                  >
                    {ORDER_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {STATUS_LABELS[status]}
                      </option>
                    ))}
                  </select>
                </td>
                <td className={`${td} text-right`}>
                  <button
                    type="button"
                    onClick={() => setViewing(order)}
                    aria-label={`View order ${order.order_number}`}
                    className={smallButton}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {isPending ? <p className="p-6 text-muted-foreground">Loading orders…</p> : null}
        {isError ? <p className="p-6 text-destructive">The orders could not be loaded.</p> : null}
        {!isPending && !isError && filtered.length === 0 ? (
          <p className="p-6 text-muted-foreground">
            {orders.length === 0 ? "No orders yet." : "No orders match these filters."}
          </p>
        ) : null}
      </div>

      {adding ? <OrderForm onClose={() => setAdding(false)} /> : null}
      {viewing ? <OrderDetails order={viewing} onClose={() => setViewing(null)} /> : null}
    </>
  );
}
