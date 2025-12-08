import { useParams, useNavigate } from 'react-router-dom';
import { VoucherForm } from './VoucherForm';
import { toast } from 'sonner@2.0.3';

interface VoucherEntryProps {
  onSave?: (data: any) => void;
  onCancel?: () => void;
}

export function VoucherEntry({ onSave, onCancel }: VoucherEntryProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const handleSave = (data: any) => {
    if (onSave) {
      onSave(data);
    } else {
      // Handle save via API
      console.log('Saving voucher:', data);
      toast.success(isEdit ? 'Voucher updated successfully' : 'Voucher created successfully');
      navigate('/vouchers');
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate('/vouchers');
    }
  };

  return (
    <div className="p-6 space-y-6">
      <VoucherForm
        voucherId={id}
        onSubmit={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
