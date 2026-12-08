
import { useEffect } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";

import ProductGrid, {
  ProductSkeletons,
} from "../components/ProductGrid";

import StatusBar from "../components/StatusBar";

import { fetchProducts } from "../api/products";
import {
  PAGE_SIZE,
  productKeys,
} from "../hooks/useProducts";

import { useInView } from "../hooks/useInView";

export default function InfinitePage() {
  const { ref, isVisible } = useInView();

  const query = useInfiniteQuery({
    queryKey: [...productKeys.infinite, "infinite-scroll"],

    queryFn: ({ pageParam, signal }) =>
      fetchProducts({
        limit: PAGE_SIZE,
        skip: pageParam,
        signal,
      }),

    initialPageParam: 0,

    getNextPageParam: (lastPage) => {
      const next = lastPage.skip + lastPage.limit;

      return next < lastPage.total ? next : undefined;
    },
  });

  useEffect(() => {
    if (
      isVisible &&
      query.hasNextPage &&
      !query.isFetchingNextPage
    ) {
      query.fetchNextPage();
    }
  }, [
    isVisible,
    query.hasNextPage,
    query.isFetchingNextPage,
    query.fetchNextPage,
  ]);

  if (query.isLoading) return <ProductSkeletons />;

  if (query.isError) {
    return <StatusBar>{query.error.message}</StatusBar>;
  }

  const products = query.data.pages.flatMap(
    (page) => page.products
  );

  return (
    <>
      <div className="section-heading">
        <div>
          <span className="eyebrow">METHOD 03</span>
          <h2>Infinite Scroll</h2>
          <p>Scroll down and more products load automatically.</p>
        </div>

        <span className="count">
          {products.length} loaded
        </span>
      </div>

      <ProductGrid products={products} />

      <div ref={ref} className="scroll-sentinel">
        {query.isFetchingNextPage && (
          <StatusBar>Loading more products...</StatusBar>
        )}

        {!query.hasNextPage && (
          <StatusBar>You have reached the end!</StatusBar>
        )}
      </div>

      <div className="load-more-area">
        {query.hasNextPage && (
          <button
            className="secondary-button"
            onClick={() => query.fetchNextPage()}
            disabled={query.isFetchingNextPage}
          >
            {query.isFetchingNextPage
              ? "Loading..."
              : "Load More"}
          </button>
        )}
      </div>

      <div className="sr-only" aria-live="polite">
        {query.isFetchingNextPage
          ? "Loading more products"
          : `${products.length} products loaded`}
      </div>
    </>
  );
}
