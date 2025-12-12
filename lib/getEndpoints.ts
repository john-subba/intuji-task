import { API_BASE } from "./constants";

const apiEndpoints = {
  getProducts: {
    method: "GET",
    url: "/products/search",
  },
  getSingleProduct: {
    method: "GET",
    url: "/products/",
  },
  getCategoriesList: {
    method: "GET",
    url: "/products/category-list",
  },
  getProductsByCategory: {
    method: "GET",
    url: "/products/category",
  },
} as const;

export const getEndpoint = (endpointKey: keyof typeof apiEndpoints) => {
  const { method, url } = apiEndpoints[endpointKey];
  return {
    url: `${API_BASE}${url}`,
    method,
  };
};
