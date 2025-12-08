import { useParams, useNavigate } from 'react-router-dom';
import { PurchaseFormEnhanced } from '../../features/purchases/components/PurchaseFormEnhanced';
import { useGetPurchaseByIdQuery } from '../../features/purchases/api/purchasesApi';
import { Skeleton } from '../../components/ui/skeleton';

export function PurchaseEntryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id && id !== 'new';

  const { data: purchase, isLoading } = useGetPurchaseByIdQuery(id!, {
    skip: !isEditMode,
  });

  const handleSuccess = () => {
    navigate('/purchases');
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
      <PurchaseFormEnhanced 
        purchase={isEditMode ? purchase : undefined} 
        onSuccess={handleSuccess}
      />
    </div>
  );
}
