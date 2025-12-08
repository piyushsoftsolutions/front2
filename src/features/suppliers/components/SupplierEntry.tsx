import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { SupplierFormComprehensive } from './SupplierFormComprehensive';
import { toast } from 'sonner@2.0.3';
import { useGetSupplierByIdQuery } from '../api/suppliersApi';

interface SupplierEntryProps {
  onSave?: (data: any) => void;
  onCancel?: () => void;
}

export function SupplierEntry({ onSave, onCancel }: SupplierEntryProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  
  const { data: supplier, isLoading } = useGetSupplierByIdQuery(id!, {
    skip: !id,
  });

  const handleSuccess = () => {
    if (onSave) {
      onSave({});
    }
    navigate('/masters/suppliers');
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate('/masters/suppliers');
    }
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <SupplierFormComprehensive
        supplier={supplier}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
        mode={isEdit ? 'edit' : 'create'}
        isModal={false}
      />
    </div>
  );
}