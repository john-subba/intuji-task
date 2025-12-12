import { Product } from "@/containers/Products/types";
import apiClient from "@/lib/apiClient";
import { getEndpoint } from "@/lib/getEndpoints";

export const getProducts = async ({
  skip,
  limit,
  searchTxt = "",
}: {
  skip: string;
  limit: string;
  searchTxt?: string;
}) => {
  const { method, url } = getEndpoint("getProducts");
  const response = await apiClient<{
    products: Product[];
    limit: number;
    skip: number;
    total: number;
  }>({
    method,
    url: `${url}?skip=${skip}&limit=${limit}&q=${searchTxt}`,
  });
  return response?.data;
};

export const getSingleProduct = async ({ id }: { id: string }) => {
  const { method, url } = getEndpoint("getSingleProduct");
  const response = await apiClient<Product>({
    method,
    url: `${url}${id}`,
  });
  return response?.data;
};

export const getProductsByCategory = async ({
  skip,
  limit,
  categoryName,
}: {
  skip: string;
  limit: string;
  categoryName: string;
}) => {
  const { method, url } = getEndpoint("getProductsByCategory");
  const response = await apiClient<{
    products: Product[];
    limit: number;
    skip: number;
    total: number;
  }>({
    method,
    url: `${url}/${categoryName}?skip=${skip}&limit=${limit}`,
  });
  return response?.data;
};
