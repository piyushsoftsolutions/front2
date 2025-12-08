import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useGetTrucksQuery, useDeleteTruckMutation } from '../../features/trucks/api/trucksApi';
import { TrucksTable } from '../../features/trucks/components/TrucksTable';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Plus, TruckIcon, CheckCircle, XCircle, Database } from 'lucide-react';
import type { Truck } from '../../features/trucks/types/truckTypes';
import { toast } from 'sonner@2.0.3';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../../components/ui/alert-dialog';
import { API_URL } from '../../services/apiUtils';

export function TrucksPage() {
  const navigate = useNavigate();
  const { data: trucks = [], isLoading, refetch } = useGetTrucksQuery();
  const [deleteTruck] = useDeleteTruckMutation();
  const [truckToDelete, setTruckToDelete] = useState<Truck | null>(null);
  const [isSeeding, setIsSeeding] = useState(false);

  const handleEdit = (truck: Truck) => {
    navigate(`/masters/trucks/${truck.id}/edit`);
  };

  const handleDeleteClick = (truckId: string) => {
    const truck = trucks.find((t: Truck) => t.id === truckId);
    if (truck) {
      setTruckToDelete(truck);
    }
  };

  const confirmDelete = async () => {
    if (!truckToDelete) return;

    try {
      await deleteTruck(truckToDelete.id).unwrap();
      toast.success('Truck deleted successfully');
      setTruckToDelete(null);
      refetch();
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to delete truck');
    }
  };

  const handleSeedDatabase = async () => {
    setIsSeeding(true);
    try {
      const token = localStorage.getItem('erpToken');
      
      // First test health endpoint
      console.log('Testing server connection...');
      const healthUrl = `${API_URL}/health`.replace('/api', '');
      console.log('Health URL:', healthUrl);
      
      try {
        const healthResponse = await fetch(healthUrl, {
          method: 'GET',
          headers: {
            'Authorization': token ? `Bearer ${token}` : '',
            'Content-Type': 'application/json',
          },
        });
        console.log('Health check status:', healthResponse.status);
        
        // Check if health endpoint returns HTML
        const contentType = healthResponse.headers.get('content-type');
        if (contentType && contentType.includes('text/html')) {
          throw new Error('Backend API not available. Health endpoint returned HTML instead of JSON.');
        }
        
        const healthData = await healthResponse.json();
        console.log('Health check response:', healthData);
      } catch (healthError: any) {
        console.error('Health check failed:', healthError);
        throw new Error('Server is not responding. Please check if the backend is running. ' + healthError.message);
      }
      
      // Now try seed endpoint
      const url = `${API_URL}/seed`;
      console.log('Seeding database at:', url);
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': token ? `Bearer ${token}` : '',
          'Content-Type': 'application/json',
        },
      });

      console.log('Response status:', response.status);

      // Check content-type BEFORE parsing JSON (regardless of status code)
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Seed API endpoint not available. Backend returned HTML instead of JSON. Please check if the server is running.');
      }

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        throw new Error(`Failed to seed database: ${response.status} - ${errorText}`);
      }

      const result = await response.json();
      console.log('Seed result:', result);
      toast.success(`Database seeded successfully! Created ${result.counts?.trucks || 0} trucks`);
      
      // Refresh the page to show new data
      refetch();
    } catch (error: any) {
      console.error('Seed error:', error);
      console.error('[TrucksPage.tsx v1.1] Error caught and handled properly');
      toast.error(error?.message || 'Failed to seed database');
    } finally {
      setIsSeeding(false);
    }
  };

  // Calculate stats
  const activeTrucks = trucks.filter((t: Truck) => t.isActive !== false).length;
  const inactiveTrucks = trucks.length - activeTrucks;

  return (
    <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1>Fleet Management</h1>
            <p className="text-muted-foreground">Manage your vehicle fleet</p>
          </div>
          <div className="flex gap-2">
            {trucks.length === 0 && (
              <Button
                onClick={handleSeedDatabase}
                disabled={isSeeding}
                variant="outline"
              >
                <Database className="h-4 w-4 mr-2" />
                {isSeeding ? 'Seeding...' : 'Load Sample Data'}
              </Button>
            )}
            <Button onClick={() => navigate('/masters/trucks/new')}>
              <Plus className="h-4 w-4 mr-2" />
              Add Truck
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Vehicles</CardTitle>
              <TruckIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{trucks.length}</div>
              <p className="text-xs text-muted-foreground">
                All fleet vehicles
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Vehicles</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {activeTrucks}
              </div>
              <p className="text-xs text-muted-foreground">
                Currently active
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Inactive Vehicles</CardTitle>
              <XCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {inactiveTrucks}
              </div>
              <p className="text-xs text-muted-foreground">
                Not active
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Trucks Table */}
        <Card>
          <CardHeader>
            <CardTitle>Vehicle List</CardTitle>
            <CardDescription>
              View and manage all fleet vehicles
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TrucksTable
              trucks={trucks}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
              isLoading={isLoading}
            />
          </CardContent>
        </Card>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={truckToDelete !== null} onOpenChange={(open) => !open && setTruckToDelete(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm Deletion</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete truck <strong>{truckToDelete?.registrationNumber}</strong>?
                <br />
                This action will mark the truck as inactive.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setTruckToDelete(null)}>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDelete} className="bg-destructive hover:bg-destructive/90">
                Delete Truck
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
    </div>
  );
}