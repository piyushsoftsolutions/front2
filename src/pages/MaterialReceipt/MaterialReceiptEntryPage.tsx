import { useParams, useNavigate } from 'react-router-dom';
import { MaterialReceiptFormEnhanced } from '../../features/material-receipt/components/MaterialReceiptFormEnhanced';
import { useGetMaterialReceiptByIdQuery } from '../../features/material-receipt/api/materialReceiptApi';
import { Skeleton } from '../../components/ui/skeleton';

export function MaterialReceiptEntryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id && id !== 'new';

  const { data: materialReceipt, isLoading } = useGetMaterialReceiptByIdQuery(id!, {
    skip: !isEditMode,
  });

  const handleSuccess = () => {
    navigate('/material-receipt');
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
      <MaterialReceiptFormEnhanced 
        materialReceipt={isEditMode ? materialReceipt : undefined} 
        onSuccess={handleSuccess}
      />
    </div>
  );
}
