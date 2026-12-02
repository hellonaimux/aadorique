import { queryOptions } from "@tanstack/react-query";

import { getStoreProducts } from "./products.functions";

/** The products shown on the store. Every store page reads them through this. */
export const storeProductsQuery = queryOptions({
  queryKey: ["store-products"],
  queryFn: () => getStoreProducts(),
  staleTime: 30_000,
});
