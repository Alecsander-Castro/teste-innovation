import { getProducts } from "@/http/get-products";
import { useQuery } from "@tanstack/react-query";

export const useProducts = (search?: string) => {
  return useQuery({
    queryKey: ["products", search],
    queryFn: () =>
      getProducts({
        nome_produto: search,
      }),
  });
};
