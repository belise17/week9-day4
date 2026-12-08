
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/products";

export const PAGE_SIZE = 12;

export const productKeys = {
  all: ["products"],
  page: (page) => ["products", "page", page],
  infinite: ["products", "infinite"],
};

export function useProducts(page) {
  return useQuery({
    queryKey: productKeys.page(page),

    queryFn: ({ signal }) =>
      fetchProducts({
        limit: PAGE_SIZE,
        skip: (page - 1) * PAGE_SIZE,
        signal,
      }),

    placeholderData: (previousData) => previousData,
  });
}
