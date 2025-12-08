import { useNavigate, useParams } from 'react-router';
import { GarmentProductionForm } from '../components/GarmentProductionForm';
import { 
  useCreateGarmentProductionMutation,
  useUpdateGarmentProductionMutation,
  useGetGarmentProductionsQuery
} from '../api/garmentProductionApi';
import { GarmentProductionEntry as GarmentProductionEntryType } from '../types/garmentTypes';
import { toast } from 'sonner@2.0.3';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../../components/ui/button';

export default function GarmentProductionEntry() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);
  
  const { data: productions = [] } = useGetGarmentProductionsQuery();
  const [createProduction, { isLoading: isCreating }] = useCreateGarmentProductionMutation();
  const [updateProduction, { isLoading: isUpdating }] = useUpdateGarmentProductionMutation();
  
  const existingProduction = isEditMode ? productions.find(p => p.id === id) : undefined;
  const isLoading = isCreating || isUpdating;

  const handleSubmit = async (data: GarmentProductionEntryType) => {
    try {
      if (isEditMode) {
        await updateProduction({ ...data, id }).unwrap();
        toast.success('Production entry updated successfully');
      } else {
        await createProduction(data).unwrap();
        toast.success('Production entry created successfully');
      }
      navigate('/garment-production');
    } catch (error) {
      toast.error(`Failed to ${isEditMode ? 'update' : 'create'} production entry`);
      console.error(error);
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/garment-production')}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-3xl font-bold">
            {isEditMode ? 'Edit Production Entry' : 'New Production Entry'}
          </h1>
          <p className="text-muted-foreground">
            {isEditMode 
              ? 'Update garment production with size and worker-wise details'
              : 'Record garment production with size and worker-wise details'}
          </p>
        </div>
      </div>

      <GarmentProductionForm
        initialData={existingProduction}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/garment-production')}
        isLoading={isLoading}
      />
    </div>
  );
}