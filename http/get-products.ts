import { api } from "@/lib/api";

export interface Product {
  codigo: string;
  nome: string;
  referencia: string;
  codigo_categoria: string;
  imagem: string;
  preco: string;
  descricao: string;
}

interface GetProductsParams {
  nome_produto?: string;
}

export const getProducts = async (
  params?: GetProductsParams,
): Promise<Product[]> => {
  const { data } = await api.post<Product[]>("/produtos/listar", {
    nome_produto: params?.nome_produto ?? "",
  });

  return Array.isArray(data) ? data : [];
};
