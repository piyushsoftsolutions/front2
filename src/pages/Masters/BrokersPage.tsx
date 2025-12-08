import { useNavigate } from 'react-router-dom';
import { useGetBrokersQuery, useDeleteBrokerMutation } from '../../features/brokers/api/brokersApi';
import { BrokersTable } from '../../features/brokers/components/BrokersTable';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../../components/ui/alert-dialog';
import { Plus, Briefcase, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { useState } from 'react';
import type { Broker } from '../../features/brokers/types/brokerTypes';

export function BrokersPage() {
  const navigate = useNavigate();
  const { data: brokers = [], isLoading, refetch } = useGetBrokersQuery();
  const [deleteBroker] = useDeleteBrokerMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [brokerToDelete, setBrokerToDelete] = useState<Broker | null>(null);

  const handleEdit = (broker: Broker) => {
    navigate(`/masters/brokers/${broker.id}/edit`);
  };

  const handleDeleteClick = (brokerId: string) => {
    const broker = brokers.find((b: Broker) => b.id === brokerId);
    if (broker) {
      setBrokerToDelete(broker);
      setDeleteDialogOpen(true);
    }
  };

  const handleDelete = async () => {
    if (!brokerToDelete) return;

    try {
      await deleteBroker(brokerToDelete.id).unwrap();
      toast.success('Broker deleted successfully');
      setDeleteDialogOpen(false);
      setBrokerToDelete(null);
      refetch();
    } catch (error) {
      toast.error('Failed to delete broker');
      console.error('Error deleting broker:', error);
    }
  };

  // Calculate stats
  const activeBrokers = brokers.filter((b: Broker) => b.isActive !== false).length;
  const inactiveBrokers = brokers.length - activeBrokers;

  return (
    <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1>Brokers</h1>
            <p className="text-muted-foreground">Manage your broker network</p>
          </div>
          <Button onClick={() => navigate('/masters/brokers/new')}>
            <Plus className="h-4 w-4 mr-2" />
            Add Broker
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Brokers</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{brokers.length}</div>
              <p className="text-xs text-muted-foreground">
                All brokers
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Brokers</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {activeBrokers}
              </div>
              <p className="text-xs text-muted-foreground">
                Currently active
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Inactive Brokers</CardTitle>
              <XCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {inactiveBrokers}
              </div>
              <p className="text-xs text-muted-foreground">
                Not active
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Brokers Table */}
        <Card>
          <CardHeader>
            <CardTitle>Broker List</CardTitle>
            <CardDescription>
              View and manage all brokers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <BrokersTable
              brokers={brokers}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
              isLoading={isLoading}
            />
          </CardContent>
        </Card>

        {/* Delete Broker Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the broker from the system.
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