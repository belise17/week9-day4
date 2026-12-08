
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

export default function LoadMorePage() {
  const query = useInfiniteQuery({
    queryKey: [...productKeys.infinite, "load-more"],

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
          <span className="eyebrow">METHOD 02</span>
          <h2>Load More</h2>
          <p>Click the button to load another group of products.</p>
        </div>

        <span className="count">
          {products.length} loaded
        </span>
      </div>

      <ProductGrid products={products} />

      <div className="load-more-area">
        {query.hasNextPage ? (
          <button
            className="primary-button"
            onClick={() => query.fetchNextPage()}
            disabled={query.isFetchingNextPage}
          >
            {query.isFetchingNextPage
              ? "Loading..."
              : "Load More Products"}
          </button>
        ) : (
          <StatusBar>
            You have reached the end of the products.
          </StatusBar>
        )}
      </div>
    </>
  );
}
