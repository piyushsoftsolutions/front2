import { useGetPurchasesQuery, useDeletePurchaseMutation } from '../api/purchasesApi';
import { toast } from 'sonner@2.0.3';

export function usePurchases() {
  const { data: purchases = [], isLoading, error, refetch } = useGetPurchasesQuery();
  const [deletePurchase, { isLoading: isDeleting }] = useDeletePurchaseMutation();

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this purchase?')) {
      return;
    }

    try {
      await deletePurchase(id).unwrap();
      toast.success('Purchase deleted successfully');
      refetch();
    } catch (error) {
      toast.error('Failed to delete purchase');
      console.error('Delete purchase error:', error);
    }
  };

  return {
    purchases,
    isLoading,
    error,
    refetch,
    handleDelete,
    isDeleting,
  };
}
