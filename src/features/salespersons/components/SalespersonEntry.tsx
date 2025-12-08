import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { SalespersonForm } from './SalespersonForm';
import { toast } from 'sonner@2.0.3';
import { useGetSalespersonByIdQuery } from '../api/salespersonsApi';

interface SalespersonEntryProps {
  onSave?: (data: any) => void;
  onCancel?: () => void;
}

export function SalespersonEntry({ onSave, onCancel }: SalespersonEntryProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const { data: salesperson, isLoading } = useGetSalespersonByIdQuery(id!, {
    skip: !isEdit,
  });

  const handleSuccess = () => {
    toast.success(isEdit ? 'Salesperson updated successfully' : 'Salesperson created successfully');
    navigate('/masters/salespersons');
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate('/masters/salespersons');
    }
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading salesperson...</p>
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
          <h1>{isEdit ? 'Edit Salesperson' : 'New Salesperson'}</h1>
          <p className="text-sm text-muted-foreground">
            {isEdit ? 'Update salesperson details' : 'Create a new salesperson'}
          </p>
        </div>
      </div>

      <SalespersonForm
        salesperson={salesperson}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
    </div>
  );
}