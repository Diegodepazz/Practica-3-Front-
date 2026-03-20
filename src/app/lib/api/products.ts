import api from "./axios";
import { Product } from "../../types";

interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export const getProducts = async (): Promise<Product[]> => {
  const response = await api.get<ProductsResponse>("/products");
  return response.data.products;
};

export const getProductById = async (id: string): Promise<Product> => {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
};