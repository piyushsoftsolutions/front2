import { useGetProductsQuery } from '../api/productsApi';

export function useProducts() {
  const { data: products = [], isLoading, error, refetch } = useGetProductsQuery();

  return {
    products,
    isLoading,
    error,
    refetch,
  };
}
