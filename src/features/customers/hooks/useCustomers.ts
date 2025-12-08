import { useGetCustomersQuery } from '../api/customersApi';

export function useCustomers() {
  const { data: customers = [], isLoading, error, refetch } = useGetCustomersQuery();

  return {
    customers,
    isLoading,
    error,
    refetch,
  };
}
