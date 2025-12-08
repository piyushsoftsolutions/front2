import { useNavigate } from 'react-router-dom';
import { useGetSuppliersQuery, useDeleteSupplierMutation } from '../../features/suppliers/api/suppliersApi';
import { SuppliersTable } from '../../features/suppliers/components/SuppliersTable';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../../components/ui/alert-dialog';
import { Plus, Users, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { useState } from 'react';
import type { Supplier } from '../../features/suppliers/types/supplierTypes';
import { useTerminology } from '../../hooks/useIndustryConfig';
import { useModuleShortcuts } from '../../hooks/useModuleShortcuts';
import { ShortcutHint } from '../../components/ShortcutIndicator';

export function SuppliersPage() {
  const navigate = useNavigate();
  const { supplierLabel } = useTerminology();
  const { data: suppliers = [], isLoading, refetch } = useGetSuppliersQuery();
  const [deleteSupplier] = useDeleteSupplierMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [supplierToDelete, setSupplierToDelete] = useState<Supplier | null>(null);

  const handleEdit = (supplier: Supplier) => {
    navigate(`/masters/suppliers/${supplier.id}/edit`);
  };

  const handleDeleteClick = (supplierId: string) => {
    const supplier = suppliers.find((s: Supplier) => s.id === supplierId);
    if (supplier) {
      setSupplierToDelete(supplier);
      setDeleteDialogOpen(true);
    }
  };

  const handleDelete = async () => {
    if (!supplierToDelete) return;

    try {
      await deleteSupplier(supplierToDelete.id).unwrap();
      toast.success(`${supplierLabel} deleted successfully`);
      setDeleteDialogOpen(false);
      setSupplierToDelete(null);
      refetch();
    } catch (error) {
      toast.error(`Failed to delete ${supplierLabel.toLowerCase()}`);
      console.error(`Error deleting ${supplierLabel.toLowerCase()}:`, error);
    }
  };

  // Calculate stats
  const activeSuppliers = suppliers.filter((s: Supplier) => s.isActive !== false).length;
  const inactiveSuppliers = suppliers.length - activeSuppliers;

  // Setup keyboard shortcuts
  useModuleShortcuts({
    handlers: {
      onAdd: () => navigate('/masters/suppliers/new'),
      onRefresh: () => {
        refetch();
        toast.success(`${supplierLabel} data refreshed`);
      },
      onExport: () => toast.info('Export functionality coming soon...'),
      onEscape: () => navigate('/'),
    },
    enableAutoNavigation: true,
    modulePath: '/masters/suppliers',
  });

  return (
    <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1>{supplierLabel}s</h1>
            <p className="text-muted-foreground">Manage your {supplierLabel.toLowerCase()} database</p>
          </div>
          <Button onClick={() => navigate('/masters/suppliers/new')}>
            <Plus className="h-4 w-4 mr-2" />
            Add {supplierLabel}
            <ShortcutHint keys={['F2']} />
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total {supplierLabel}s</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{suppliers.length}</div>
              <p className="text-xs text-muted-foreground">
                All {supplierLabel.toLowerCase()}s
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active {supplierLabel}s</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {activeSuppliers}
              </div>
              <p className="text-xs text-muted-foreground">
                Currently active
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Inactive {supplierLabel}s</CardTitle>
              <XCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {inactiveSuppliers}
              </div>
              <p className="text-xs text-muted-foreground">
                Not active
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Suppliers Table */}
        <Card>
          <CardHeader>
            <CardTitle>{supplierLabel} List</CardTitle>
            <CardDescription>
              View and manage all {supplierLabel.toLowerCase()}s
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SuppliersTable
              suppliers={suppliers}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
              isLoading={isLoading}
            />
          </CardContent>
        </Card>

        {/* Delete Supplier Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the {supplierLabel.toLowerCase()} from the database.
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