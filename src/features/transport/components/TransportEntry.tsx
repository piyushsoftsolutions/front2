import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { TransportForm } from './TransportForm';
import { toast } from 'sonner@2.0.3';
import { useGetTransportByIdQuery } from '../api/transportApi';

interface TransportEntryProps {
  onSave?: (data: any) => void;
  onCancel?: () => void;
}

export function TransportEntry({ onSave, onCancel }: TransportEntryProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const { data: transport, isLoading } = useGetTransportByIdQuery(id!, {
    skip: !isEdit,
  });

  const handleSuccess = () => {
    toast.success(isEdit ? 'Transport updated successfully' : 'Transport created successfully');
    navigate('/masters/transport');
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate('/masters/transport');
    }
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading transport...</p>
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
          <h1>{isEdit ? 'Edit Transport' : 'New Transport'}</h1>
          <p className="text-sm text-muted-foreground">
            {isEdit ? 'Update transport details' : 'Create a new transport company'}
          </p>
        </div>
      </div>

      <TransportForm
        transport={transport}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
    </div>
  );
}