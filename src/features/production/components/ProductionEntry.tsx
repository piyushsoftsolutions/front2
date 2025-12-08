import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Printer } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { ProductionForm } from './ProductionForm';
import { useGetProductionByIdQuery, useCreateProductionMutation, useUpdateProductionMutation } from '../api/productionApi';
import { ProductionFormData } from '../types/productionTypes';
import { toast } from 'sonner@2.0.3';
import { Skeleton } from '../../../components/ui/skeleton';

export function ProductionEntry() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditMode = Boolean(id);

  const { data: production, isLoading: isLoadingProduction } = useGetProductionByIdQuery(id!, {
    skip: !isEditMode,
  });

  const [createProduction, { isLoading: isCreating }] = useCreateProductionMutation();
  const [updateProduction, { isLoading: isUpdating }] = useUpdateProductionMutation();

  const handleSubmit = async (data: ProductionFormData) => {
    try {
      if (isEditMode && id) {
        await updateProduction({ id, data }).unwrap();
        toast.success('Production updated successfully');
      } else {
        await createProduction(data).unwrap();
        toast.success('Production created successfully');
      }
      navigate('/production');
    } catch (error: any) {
      toast.error(error?.message || 'Failed to save production');
    }
  };

  const handleCancel = () => {
    navigate('/production');
  };

  const handlePrint = () => {
    window.print();
  };

  if (isEditMode && isLoadingProduction) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Standardized Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/production')}
            className="h-8 w-8"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">
              {isEditMode ? 'Edit Production Entry' : 'New Production Entry'}
            </h1>
            <p className="text-sm text-muted-foreground">
              {isEditMode 
                ? `Update production entry #${production?.productionNo}` 
                : 'Record production with automatic BOM-based raw material deduction'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isEditMode && (
            <Button variant="outline" onClick={handlePrint}>
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
          )}
        </div>
      </div>

      {/* Form */}
      <ProductionForm
        initialData={production}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={isCreating || isUpdating}
      />
    </div>
  );
}
