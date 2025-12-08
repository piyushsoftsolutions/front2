import { useNavigate, useParams } from 'react-router';
import { ProductionOperationForm } from '../components/ProductionOperationForm';
import {
  useCreateProductionOperationMutation,
  useUpdateProductionOperationMutation,
  useGetProductionOperationsQuery,
} from '../api/garmentProductionApi';
import { ProductionOperation } from '../types/garmentTypes';
import { toast } from 'sonner@2.0.3';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../../components/ui/button';

export default function ProductionOperationEntry() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const { data: operations = [] } = useGetProductionOperationsQuery();
  const [createOperation, { isLoading: isCreating }] = useCreateProductionOperationMutation();
  const [updateOperation, { isLoading: isUpdating }] = useUpdateProductionOperationMutation();

  const existingOperation = isEditMode ? operations.find((o) => o.id === id) : undefined;
  const isLoading = isCreating || isUpdating;

  const handleSubmit = async (data: ProductionOperation) => {
    try {
      // Generate operation number if creating new
      if (!isEditMode && !data.operationNo) {
        const existingOps = operations;
        const nextNumber = existingOps.length + 1;
        data.operationNo = `PO-${String(nextNumber).padStart(4, '0')}`;
      }

      if (isEditMode) {
        await updateOperation({ ...data, id }).unwrap();
        toast.success('Production operation updated successfully');
      } else {
        await createOperation(data).unwrap();
        toast.success('Production operation created successfully');
      }
      navigate('/garment-production');
    } catch (error) {
      toast.error(`Failed to ${isEditMode ? 'update' : 'create'} production operation`);
      console.error(error);
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate('/garment-production')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-3xl font-bold">
            {isEditMode ? 'Edit Production Operation' : 'New Production Operation'}
          </h1>
          <p className="text-muted-foreground">
            {isEditMode
              ? 'Update worker-wise production operations and track progress'
              : 'Record worker-wise production operations for each step'}
          </p>
        </div>
      </div>

      <ProductionOperationForm
        initialData={existingOperation}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/garment-production')}
        isLoading={isLoading}
      />
    </div>
  );
}
