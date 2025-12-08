import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { CustomerForm } from './CustomerForm';
import { toast } from 'sonner@2.0.3';
import { useGetCustomerByIdQuery } from '../api/customersApi';

interface CustomerEntryProps {
  onSave?: (data: any) => void;
  onCancel?: () => void;
}

export function CustomerEntry({ onSave, onCancel }: CustomerEntryProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const { data: customer, isLoading } = useGetCustomerByIdQuery(id!, {
    skip: !isEdit,
  });

  const handleSuccess = () => {
    toast.success(isEdit ? 'Customer updated successfully' : 'Customer created successfully');
    navigate('/customers');
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate('/customers');
    }
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading customer...</p>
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
          <h1>{isEdit ? 'Edit Customer' : 'New Customer'}</h1>
          <p className="text-sm text-muted-foreground">
            {isEdit ? 'Update customer details' : 'Create a new customer account'}
          </p>
        </div>
      </div>

      <CustomerForm
        customer={customer}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
    </div>
  );
}