"use client";
import { Pagination } from "@/components/Pagination";
import { Select } from "@/components/Select";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import ProductCard from "@/containers/Products/ProductCard";
import { useDebounce } from "@/lib/debounce";
import { QUERY_KEYS } from "@/lib/queryKeys";
import { formatCategoryFilterValue } from "@/lib/utils";
import { getCategoriesList } from "@/services/categories";
import { getProducts, getProductsByCategory } from "@/services/products";
import { useQuery } from "@tanstack/react-query";
import { XIcon } from "lucide-react";
import React, { useMemo, useState } from "react";

const LIMIT = 30;

export default function ProductsPage() {
  const [page, setPage] = useState(1);
  const [searchTxt, setSearchTxt] = useState("");
  const [categoryName, setCategoryName] = useState("");

  const debouncedSearchTxt = useDebounce(searchTxt, 300);

  const { data, isLoading } = useQuery({
    queryKey: [QUERY_KEYS.getProducts, page, debouncedSearchTxt, categoryName],
    queryFn: async () => {
      if (!categoryName) {
        return getProducts({
          skip: (page === 0 ? 0 : LIMIT * (page - 1)).toString(),
          limit: LIMIT.toString(),
          searchTxt: debouncedSearchTxt,
        });
      } else {
        return getProductsByCategory({
          skip: (page === 0 ? 0 : LIMIT * (page - 1)).toString(),
          limit: LIMIT.toString(),
          categoryName,
        });
      }
    },
  });

  const { data: categoriesList, isLoading: isCategoriesListLoading } = useQuery(
    {
      queryKey: [QUERY_KEYS.getCategoriesList],
      queryFn: async () => getCategoriesList(),
      refetchOnWindowFocus: false,
      gcTime: 10000,
    }
  );

  const categoriesOptions = useMemo(() => {
    if (categoriesList && categoriesList.length > 0) {
      return categoriesList.map((x) => ({
        label: formatCategoryFilterValue(x),
        value: x,
      }));
    }
    return [];
  }, [categoriesList]);

  const handleSearchTxtChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTxt(value);
  };

  const handleNextPage = () => {
    setPage((prev) => prev + 1);
  };

  const handlePrevPage = () => {
    setPage((prev) => prev - 1);
  };

  const isProductAvailable = !!(data?.products && data.products.length > 0);

  return (
    <div>
      <div className="flex justify-between w-full my-2">
        <div></div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <Select
              value={categoryName}
              isOpenDisabled={isCategoriesListLoading}
              trigger={{
                placeholder: "Filter by category",
              }}
              options={categoriesOptions}
              onValueChange={(value) => {
                setPage(1);
                setCategoryName(value);
              }}
            />
            {categoryName && (
              <button
                className="hover:text-amber-600 cursor-pointer"
                onClick={() => setCategoryName("")}
              >
                <XIcon className="size-3" />
              </button>
            )}
          </div>
          <div className="relative">
            <Input
              placeholder="Search for products..."
              className="w-64"
              value={searchTxt}
              name="search products"
              onChange={handleSearchTxtChange}
            />
            {searchTxt && (
              <XIcon
                className="absolute top-2.25 right-3 size-4 cursor-pointer hover:text-amber-600"
                onClick={() => setSearchTxt("")}
              />
            )}
          </div>
          <Pagination
            onNextPage={handleNextPage}
            isPrevDisabled={page === 1 || isLoading}
            onPreviousPage={handlePrevPage}
            isNextDisabled={
              (data?.total ? data.total - (page - 1) * LIMIT < LIMIT : true) ||
              isLoading
            }
          />
        </div>
      </div>
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {Array.from({ length: LIMIT }).map((_, index) => (
            <Skeleton key={index} className="w-full h-92.5" />
          ))}
        </div>
      ) : (
        <>
          {isProductAvailable ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {data.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="h-screen bg-gray-100 flex justify-center items-center rounded-md text-lg font-medium">
              No products available for your search.
            </div>
          )}
        </>
      )}
    </div>
  );
}
