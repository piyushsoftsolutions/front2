import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Switch } from '../../../components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { toast } from 'sonner@2.0.3';
import { Save, X } from 'lucide-react';
import { useCreateSalespersonMutation, useUpdateSalespersonMutation } from '../api/salespersonsApi';
import type { Salesperson, SalespersonFormData } from '../types/salespersonTypes';

interface SalespersonFormProps {
  salesperson?: Salesperson;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function SalespersonForm({ salesperson, onSuccess, onCancel }: SalespersonFormProps) {
  const isEdit = !!salesperson;
  const [createSalesperson, { isLoading: isCreating }] = useCreateSalespersonMutation();
  const [updateSalesperson, { isLoading: isUpdating }] = useUpdateSalespersonMutation();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SalespersonFormData>({
    defaultValues: {
      code: '',
      name: '',
      phone: '',
      email: '',
      designation: '',
      department: '',
      targetAmount: 0,
      commission: 0,
      isActive: true,
    },
  });

  useEffect(() => {
    if (salesperson) {
      reset(salesperson);
    }
  }, [salesperson, reset]);

  const onSubmit = async (data: SalespersonFormData) => {
    try {
      if (isEdit && salesperson) {
        await updateSalesperson({ id: salesperson.id, ...data }).unwrap();
        toast.success('Salesperson updated successfully');
      } else {
        await createSalesperson(data).unwrap();
        toast.success('Salesperson created successfully');
        reset();
      }
      onSuccess?.();
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to save salesperson');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isEdit ? 'Edit Salesperson' : 'Create New Salesperson'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="code">Salesperson Code *</Label>
              <Input
                id="code"
                {...register('code', { required: 'Salesperson code is required' })}
                placeholder="e.g., SP001"
              />
              {errors.code && (
                <p className="text-sm text-destructive">{errors.code.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Salesperson Name *</Label>
              <Input
                id="name"
                {...register('name', { required: 'Salesperson name is required' })}
                placeholder="e.g., Amit Sharma"
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone *</Label>
              <Input
                id="phone"
                type="tel"
                {...register('phone', { required: 'Phone number is required' })}
                placeholder="10-digit mobile number"
                maxLength={10}
              />
              {errors.phone && (
                <p className="text-sm text-destructive">{errors.phone.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                placeholder="email@example.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="designation">Designation</Label>
              <Input
                id="designation"
                {...register('designation')}
                placeholder="e.g., Sales Executive"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="department">Department</Label>
              <Input
                id="department"
                {...register('department')}
                placeholder="e.g., Sales & Marketing"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetAmount">Target Amount (₹)</Label>
              <Input
                id="targetAmount"
                type="number"
                step="0.01"
                {...register('targetAmount', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="commission">Commission (%)</Label>
              <Input
                id="commission"
                type="number"
                step="0.01"
                {...register('commission', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Controller
              name="isActive"
              control={control}
              render={({ field }) => (
                <Switch
                  id="isActive"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              )}
            />
            <Label htmlFor="isActive">Active</Label>
          </div>

          <div className="flex gap-2 justify-end">
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
            )}
            <Button type="submit" disabled={isCreating || isUpdating}>
              <Save className="mr-2 h-4 w-4" />
              {isCreating || isUpdating ? 'Saving...' : isEdit ? 'Update Salesperson' : 'Create Salesperson'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
