import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { BrokerForm } from './BrokerForm';
import { toast } from 'sonner@2.0.3';
import { useGetBrokerByIdQuery } from '../api/brokersApi';

interface BrokerEntryProps {
  onSave?: (data: any) => void;
  onCancel?: () => void;
}

export function BrokerEntry({ onSave, onCancel }: BrokerEntryProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const { data: broker, isLoading } = useGetBrokerByIdQuery(id!, {
    skip: !isEdit,
  });

  const handleSuccess = () => {
    toast.success(isEdit ? 'Broker updated successfully' : 'Broker created successfully');
    navigate('/masters/brokers');
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate('/masters/brokers');
    }
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading broker...</p>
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
          <h1>{isEdit ? 'Edit Broker' : 'New Broker'}</h1>
          <p className="text-sm text-muted-foreground">
            {isEdit ? 'Update broker details' : 'Create a new broker'}
          </p>
        </div>
      </div>

      <BrokerForm
        broker={broker}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
    </div>
  );
}