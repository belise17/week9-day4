
import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";

import ProductGrid, {
  ProductSkeletons,
} from "../components/ProductGrid";

import Pagination from "../components/Pagination";
import StatusBar from "../components/StatusBar";

import { fetchProducts } from "../api/products";
import {
  PAGE_SIZE,
  productKeys,
  useProducts,
} from "../hooks/useProducts";

export default function NumberedPage() {
  const [params, setParams] = useSearchParams();
  const queryClient = useQueryClient();

  const page = Math.max(1, Number(params.get("page")) || 1);

  const {
    data,
    isLoading,
    isError,
    error,
    isPlaceholderData,
  } = useProducts(page);

  const totalPages = Math.ceil((data?.total || 194) / PAGE_SIZE);

  useEffect(() => {
    if (data && page > totalPages) {
      setParams({ page: String(totalPages) }, { replace: true });
    }
  }, [data, page, totalPages, setParams]);

  useEffect(() => {
    if (data && page < totalPages) {
      queryClient.prefetchQuery({
        queryKey: productKeys.page(page + 1),

        queryFn: ({ signal }) =>
          fetchProducts({
            limit: PAGE_SIZE,
            skip: page * PAGE_SIZE,
            signal,
          }),
      });
    }
  }, [data, page, totalPages, queryClient]);

  function changePage(nextPage) {
    setParams({ page: String(nextPage) });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  if (isLoading) return <ProductSkeletons />;

  if (isError) {
    return <StatusBar>{error.message}</StatusBar>;
  }

  return (
    <>
      <div className="section-heading">
        <div>
          <span className="eyebrow">METHOD 01</span>
          <h2>Numbered Pagination</h2>
          <p>Browse products one page at a time.</p>
        </div>

        <span className="count">
          {data.total} products
        </span>
      </div>

      {isPlaceholderData && (
        <StatusBar>Loading the next page...</StatusBar>
      )}

      <ProductGrid products={data.products} />

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={changePage}
        disabled={isPlaceholderData}
      />

      <p className="page-caption">
        Page {page} of {totalPages}
      </p>
    </>
  );
}
