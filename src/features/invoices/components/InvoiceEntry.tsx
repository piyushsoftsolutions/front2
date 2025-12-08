import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { ArrowLeft, Save } from 'lucide-react';
import { InvoiceForm } from './InvoiceForm';
import { toast } from 'sonner@2.0.3';

interface InvoiceEntryProps {
  onSave?: (data: any) => void;
  onCancel?: () => void;
}

export function InvoiceEntry({ onSave, onCancel }: InvoiceEntryProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const handleSave = (data: any) => {
    if (onSave) {
      onSave(data);
    } else {
      // Handle save via API
      console.log('Saving invoice:', data);
      toast.success(isEdit ? 'Invoice updated successfully' : 'Invoice created successfully');
      navigate('/invoices');
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate('/invoices');
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Form */}
      <InvoiceForm
        invoiceId={id}
        onSubmit={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
