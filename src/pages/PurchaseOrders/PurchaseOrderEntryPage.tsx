import { useParams, useNavigate } from 'react-router-dom';
import { PurchaseOrderFormEnhanced } from '../../features/purchase-orders/components/PurchaseOrderFormEnhanced';
import { useGetPurchaseOrderByIdQuery } from '../../features/purchase-orders/api/purchaseOrdersApi';
import { Skeleton } from '../../components/ui/skeleton';

export function PurchaseOrderEntryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id && id !== 'new';

  const { data: purchaseOrder, isLoading } = useGetPurchaseOrderByIdQuery(id!, {
    skip: !isEditMode,
  });

  const handleSave = (data: any) => {
    console.log('PO saved:', data);
    navigate('/purchase-orders');
  };

  const handleCancel = () => {
    navigate('/purchase-orders');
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
      <PurchaseOrderFormEnhanced
        purchaseOrderId={isEditMode ? id : undefined}
        initialData={isEditMode ? purchaseOrder : undefined}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
