import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { TruckForm } from './TruckForm';
import { toast } from 'sonner@2.0.3';
import { useGetTruckByIdQuery } from '../api/trucksApi';

interface TruckEntryProps {
  onSave?: (data: any) => void;
  onCancel?: () => void;
}

export function TruckEntry({ onSave, onCancel }: TruckEntryProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const { data: truck, isLoading } = useGetTruckByIdQuery(id!, {
    skip: !isEdit,
  });

  const handleSuccess = () => {
    console.log("handleSuccess called");
    toast.success(isEdit ? 'Truck updated successfully' : 'Truck created successfully');
    navigate('/masters/trucks');
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate('/masters/trucks');
    }
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading truck...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={handleCancel}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1>{isEdit ? 'Edit Truck' : 'New Truck'}</h1>
          <p className="text-sm text-muted-foreground">
            {isEdit ? 'Update truck details' : 'Register a new truck'}
          </p>
        </div>
      </div>

      <TruckForm
        truck={truck}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
    </div>
  );
}