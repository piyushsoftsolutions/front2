import { useNavigate } from 'react-router-dom';
import { useGetTransportQuery, useDeleteTransportMutation } from '../../features/transport/api/transportApi';
import { TransportTable } from '../../features/transport/components/TransportTable';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../../components/ui/alert-dialog';
import { Plus, Truck, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { useState } from 'react';
import type { Transport } from '../../features/transport/types/transportTypes';

export function TransportPage() {
  const navigate = useNavigate();
  const { data: transports = [], isLoading, refetch } = useGetTransportQuery();
  const [deleteTransport] = useDeleteTransportMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [transportToDelete, setTransportToDelete] = useState<Transport | null>(null);

  const handleEdit = (transport: Transport) => {
    navigate(`/masters/transport/${transport.id}/edit`);
  };

  const handleDeleteClick = (transportId: string) => {
    const transport = transports.find((t: Transport) => t.id === transportId);
    if (transport) {
      setTransportToDelete(transport);
      setDeleteDialogOpen(true);
    }
  };

  const handleDelete = async () => {
    if (!transportToDelete) return;

    try {
      await deleteTransport(transportToDelete.id).unwrap();
      toast.success('Transport vendor deleted successfully');
      setDeleteDialogOpen(false);
      setTransportToDelete(null);
      refetch();
    } catch (error) {
      toast.error('Failed to delete transport vendor');
      console.error('Error deleting transport vendor:', error);
    }
  };

  // Calculate stats
  const activeTransports = transports.filter((t: Transport) => t.isActive !== false).length;
  const inactiveTransports = transports.length - activeTransports;

  return (
    <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1>Transport Vendors</h1>
            <p className="text-muted-foreground">Manage your transport vendors</p>
          </div>
          <Button onClick={() => navigate('/masters/transport/new')}>
            <Plus className="h-4 w-4 mr-2" />
            Add Transport
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Transports</CardTitle>
              <Truck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{transports.length}</div>
              <p className="text-xs text-muted-foreground">
                All transport vendors
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Transports</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {activeTransports}
              </div>
              <p className="text-xs text-muted-foreground">
                Currently active
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Inactive Transports</CardTitle>
              <XCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {inactiveTransports}
              </div>
              <p className="text-xs text-muted-foreground">
                Not active
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Transports Table */}
        <Card>
          <CardHeader>
            <CardTitle>Transport Vendor List</CardTitle>
            <CardDescription>
              View and manage all transport vendors
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TransportTable
              transports={transports}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
              isLoading={isLoading}
            />
          </CardContent>
        </Card>

        {/* Delete Transport Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the transport vendor.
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