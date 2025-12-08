import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { ArrowLeft, Save } from 'lucide-react';
import { PurchaseForm } from './PurchaseForm';
import { toast } from 'sonner@2.0.3';

interface PurchaseEntryProps {
  onSave?: (data: any) => void;
  onCancel?: () => void;
}

export function PurchaseEntry({ onSave, onCancel }: PurchaseEntryProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const handleSave = (data: any) => {
    if (onSave) {
      onSave(data);
    } else {
      // Handle save via API
      console.log('Saving purchase:', data);
      toast.success(isEdit ? 'Purchase updated successfully' : 'Purchase created successfully');
      navigate('/purchases');
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate('/purchases');
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={handleCancel}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1>{isEdit ? 'Edit Purchase' : 'New Purchase'}</h1>
          <p className="text-sm text-muted-foreground">
            {isEdit ? 'Update purchase details' : 'Create a new purchase entry'}
          </p>
        </div>
      </div>

      {/* Form */}
      <PurchaseForm
        purchaseId={id}
        onSubmit={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
