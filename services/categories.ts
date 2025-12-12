import apiClient from "@/lib/apiClient";
import { getEndpoint } from "@/lib/getEndpoints";

export const getCategoriesList = async () => {
  const { method, url } = getEndpoint("getCategoriesList");
  const response = await apiClient<string[]>({
    method,
    url,
  });
  return response?.data;
};
