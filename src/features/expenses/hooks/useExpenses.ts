import { useGetExpensesQuery, useDeleteExpenseMutation } from '../api/expensesApi';
import { toast } from 'sonner@2.0.3';

export function useExpenses() {
  const { data: expenses = [], isLoading, error, refetch } = useGetExpensesQuery();
  const [deleteExpense, { isLoading: isDeleting }] = useDeleteExpenseMutation();

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this expense?')) {
      return;
    }

    try {
      await deleteExpense(id).unwrap();
      toast.success('Expense deleted successfully');
      refetch();
    } catch (error) {
      toast.error('Failed to delete expense');
      console.error('Delete expense error:', error);
    }
  };

  return {
    expenses,
    isLoading,
    error,
    refetch,
    handleDelete,
    isDeleting,
  };
}
