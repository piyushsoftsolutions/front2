import { useNavigate, useParams } from 'react-router-dom';
import { BankReconciliationForm } from './BankReconciliationForm';
import { useGetBankReconciliationByIdQuery } from '../api/bankReconciliationApi';
import { Skeleton } from '../../../components/ui/skeleton';

export function BankReconciliationEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = id && id !== 'new';

  const { data: reconciliation, isLoading } = useGetBankReconciliationByIdQuery(id!, {
    skip: !isEditMode,
  });

  const handleSave = (data: any) => {
    console.log('Saving reconciliation:', data);
    navigate('/bank-reconciliation');
  };

  const handleCancel = () => {
    navigate('/bank-reconciliation');
  };

  if (isEditMode && isLoading) {
    return (
      <div className="p-6 space-y-6">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="p-6">
      <BankReconciliationForm
        reconciliationId={isEditMode ? id : undefined}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
