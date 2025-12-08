import { useNavigate } from 'react-router-dom';
import { DollarSign, Plus, TrendingDown, Calendar, CreditCard } from 'lucide-react';
import { TraditionalCard } from '../../components/TraditionalCard';
import { Button } from '../../components/ui/button';
import { ExpensesTable } from '../../features/expenses';
import { useGetExpensesQuery, useDeleteExpenseMutation } from '../../features/expenses/api/expensesApi';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../../components/ui/alert-dialog';
import { Card } from '../../components/ui/card';
import { toast } from 'sonner@2.0.3';
import { useState } from 'react';

export function ExpensesPage() {
  const navigate = useNavigate();
  const { data: expenses = [], isLoading, refetch } = useGetExpensesQuery();
  const [deleteExpense] = useDeleteExpenseMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [expenseToDelete, setExpenseToDelete] = useState<any>(null);

  const handleEdit = (expense: any) => {
    navigate(`/expenses/${expense.id}/edit`);
  };

  const handleDeleteClick = (expenseId: string) => {
    const expense = expenses.find((e: any) => e.id === expenseId);
    setExpenseToDelete(expense);
    setDeleteDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!expenseToDelete) return;

    try {
      await deleteExpense(expenseToDelete.id).unwrap();
      toast.success('Expense deleted successfully');
      setDeleteDialogOpen(false);
      setExpenseToDelete(null);
      refetch();
    } catch (error) {
      toast.error('Failed to delete expense');
      console.error('Error deleting expense:', error);
    }
  };

  // Calculate stats
  const totalExpenses = expenses.reduce((sum, exp) => sum + (exp.totalAmount || 0), 0);
  const thisMonthExpenses = expenses.filter(
    exp => new Date(exp.expenseDate).getMonth() === new Date().getMonth()
  ).reduce((sum, exp) => sum + (exp.totalAmount || 0), 0);

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-primary/10">
              <DollarSign className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Expenses</p>
              <p className="font-medium">
                ₹{totalExpenses.toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-orange-100">
              <TrendingDown className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">This Month</p>
              <p className="font-medium">
                ₹{thisMonthExpenses.toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-blue-100">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Count</p>
              <p className="font-medium">{expenses.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-green-100">
              <CreditCard className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg Expense</p>
              <p className="font-medium">
                ₹{expenses.length > 0
                  ? (totalExpenses / expenses.length).toLocaleString('en-IN', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })
                  : '0.00'}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content */}
      <TraditionalCard>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="flex items-center gap-2">
              <DollarSign className="h-8 w-8 text-primary" />
              Expense Management
            </h1>
            <p className="text-muted-foreground mt-1">
              Track and manage all your business expenses
            </p>
          </div>
          <Button onClick={() => navigate('/expenses/new')}>
            <Plus className="h-4 w-4 mr-2" />
            Add Expense
          </Button>
        </div>

        <ExpensesTable
          expenses={expenses}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
          isLoading={isLoading}
        />
      </TraditionalCard>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the expense.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}