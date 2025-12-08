import { useNavigate } from 'react-router-dom';
import { CustomersTable, useGetCustomersQuery, useDeleteCustomerMutation } from '../../features/customers';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../../components/ui/alert-dialog';
import { Plus, Users, TrendingUp, DollarSign } from 'lucide-react';
import { useModuleShortcuts } from '../../hooks/useModuleShortcuts';
import { ShortcutHint } from '../../components/ShortcutIndicator';
import { toast } from 'sonner@2.0.3';
import { useState } from 'react';

export function CustomersPage() {
  const navigate = useNavigate();
  const { data: customers = [], isLoading, refetch } = useGetCustomersQuery();
  const [deleteCustomer] = useDeleteCustomerMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState<any>(null);

  const handleEdit = (customer: any) => {
    navigate(`/customers/${customer.id}/edit`);
  };

  const handleDeleteClick = (customerId: string) => {
    const customer = customers.find((c: any) => c.id === customerId);
    setCustomerToDelete(customer);
    setDeleteDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!customerToDelete) return;

    try {
      await deleteCustomer(customerToDelete.id).unwrap();
      toast.success('Customer deleted successfully');
      setDeleteDialogOpen(false);
      setCustomerToDelete(null);
      refetch();
    } catch (error) {
      toast.error('Failed to delete customer');
      console.error('Error deleting customer:', error);
    }
  };

  // Calculate stats
  const activeCustomers = customers.filter((c: any) => c.isActive !== false).length;
  const totalOutstanding = customers.reduce((sum: number, c: any) => sum + (c.outstandingBalance || 0), 0);
  const totalInvoiced = customers.reduce((sum: number, c: any) => sum + (c.totalInvoiced || 0), 0);

  // Setup keyboard shortcuts
  useModuleShortcuts({
    handlers: {
      onAdd: () => navigate('/customers/new'),
      onRefresh: () => {
        refetch();
        toast.success('Customer data refreshed');
      },
      onExport: () => toast.info('Export functionality coming soon...'),
      onEscape: () => navigate('/'),
    },
    enableAutoNavigation: true,
    modulePath: '/customers',
  });

  return (
    <div className="p-6 space-y-6">
        {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1>Customers</h1>
          <p className="text-muted-foreground">Manage your customer database</p>
        </div>
        <Button onClick={() => navigate('/customers/new')}>
          <Plus className="h-4 w-4 mr-2" />
          Add Customer
          <ShortcutHint keys={['F2']} />
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{customers.length}</div>
            <p className="text-xs text-muted-foreground">
              {activeCustomers} active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invoiced</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₹{totalInvoiced.toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-muted-foreground">
              All time revenue
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outstanding</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">
              ₹{totalOutstanding.toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-muted-foreground">
              Pending payments
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Customers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Customer List</CardTitle>
          <CardDescription>
            View and manage all customers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CustomersTable
            customers={customers}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
            isLoading={isLoading}
          />
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the customer from the database.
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