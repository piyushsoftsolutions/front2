import { useNavigate, useParams } from 'react-router';
import { CuttingPlanForm } from '../components/CuttingPlanForm';
import { 
  useCreateCuttingPlanMutation, 
  useUpdateCuttingPlanMutation,
  useGetCuttingPlansQuery 
} from '../api/garmentProductionApi';
import { CuttingPlan } from '../types/garmentTypes';
import { toast } from 'sonner@2.0.3';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../../components/ui/button';

export default function CuttingPlanEntry() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);
  
  const { data: cuttingPlans = [] } = useGetCuttingPlansQuery();
  const [createCuttingPlan, { isLoading: isCreating }] = useCreateCuttingPlanMutation();
  const [updateCuttingPlan, { isLoading: isUpdating }] = useUpdateCuttingPlanMutation();
  
  const existingPlan = isEditMode ? cuttingPlans.find(p => p.id === id) : undefined;
  const isLoading = isCreating || isUpdating;

  const handleSubmit = async (data: CuttingPlan) => {
    try {
      if (isEditMode) {
        await updateCuttingPlan({ ...data, id }).unwrap();
        toast.success('Cutting plan updated successfully');
      } else {
        await createCuttingPlan(data).unwrap();
        toast.success('Cutting plan created successfully');
      }
      navigate('/garment-production');
    } catch (error) {
      toast.error(`Failed to ${isEditMode ? 'update' : 'create'} cutting plan`);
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
            {isEditMode ? 'Edit Cutting Plan' : 'New Cutting Plan'}
          </h1>
          <p className="text-muted-foreground">
            {isEditMode 
              ? 'Update existing cutting plan for trouser production' 
              : 'Create a new cutting plan for trouser production'}
          </p>
        </div>
      </div>

      <CuttingPlanForm
        initialData={existingPlan}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/garment-production')}
        isLoading={isLoading}
      />
    </div>
  );
}