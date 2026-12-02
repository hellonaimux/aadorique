import { createServerFn } from "@tanstack/react-start";

import { fetchStoreProducts } from "./products.server";

export const getStoreProducts = createServerFn({ method: "GET" }).handler(async () =>
  fetchStoreProducts(),
);
