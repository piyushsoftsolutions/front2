import { useNavigate } from 'react-router-dom';
import { useGetSalespersonsQuery, useDeleteSalespersonMutation } from '../../features/salespersons/api/salespersonsApi';
import { SalespersonsTable } from '../../features/salespersons/components/SalespersonsTable';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../../components/ui/alert-dialog';
import { Plus, UserCheck, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { useState } from 'react';
import type { Salesperson } from '../../features/salespersons/types/salespersonTypes';

export function SalespersonsPage() {
  const navigate = useNavigate();
  const { data: salespersons = [], isLoading, refetch } = useGetSalespersonsQuery();
  const [deleteSalesperson] = useDeleteSalespersonMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [salespersonToDelete, setSalespersonToDelete] = useState<Salesperson | null>(null);

  const handleEdit = (salesperson: Salesperson) => {
    navigate(`/masters/salespersons/${salesperson.id}/edit`);
  };

  const handleDeleteClick = (salespersonId: string) => {
    const salesperson = salespersons.find((s: Salesperson) => s.id === salespersonId);
    if (salesperson) {
      setSalespersonToDelete(salesperson);
      setDeleteDialogOpen(true);
    }
  };

  const handleDelete = async () => {
    if (!salespersonToDelete) return;

    try {
      await deleteSalesperson(salespersonToDelete.id).unwrap();
      toast.success('Salesperson deleted successfully');
      setDeleteDialogOpen(false);
      setSalespersonToDelete(null);
      refetch();
    } catch (error) {
      toast.error('Failed to delete salesperson');
      console.error('Error deleting salesperson:', error);
    }
  };

  // Calculate stats
  const activeSalespersons = salespersons.filter((s: Salesperson) => s.isActive !== false).length;
  const inactiveSalespersons = salespersons.length - activeSalespersons;

  return (
    <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1>Salespersons</h1>
            <p className="text-muted-foreground">Manage your sales team</p>
          </div>
          <Button onClick={() => navigate('/masters/salespersons/new')}>
            <Plus className="h-4 w-4 mr-2" />
            Add Salesperson
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Salespersons</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{salespersons.length}</div>
              <p className="text-xs text-muted-foreground">
                All sales team members
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Salespersons</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {activeSalespersons}
              </div>
              <p className="text-xs text-muted-foreground">
                Currently active
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Inactive Salespersons</CardTitle>
              <XCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {inactiveSalespersons}
              </div>
              <p className="text-xs text-muted-foreground">
                Not active
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Salespersons Table */}
        <Card>
          <CardHeader>
            <CardTitle>Salesperson List</CardTitle>
            <CardDescription>
              View and manage all sales team members
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SalespersonsTable
              salespersons={salespersons}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
              isLoading={isLoading}
            />
          </CardContent>
        </Card>

        {/* Delete Salesperson Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the salesperson.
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