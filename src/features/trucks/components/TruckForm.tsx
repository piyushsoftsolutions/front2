import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Switch } from '../../../components/ui/switch';
import { DatePicker } from '../../../components/ui/date-picker';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { toast } from 'sonner@2.0.3';
import { Save, X } from 'lucide-react';
import { useCreateTruckMutation, useUpdateTruckMutation, useGetTruckByIdQuery } from '../api/trucksApi';
import { useGetTransportQuery } from '../../transport/api/transportApi';
import { parseLocalDate, formatLocalDate } from '../../../utils/dateHelpers';
import type { TruckFormData } from '../types/truckTypes';

interface TruckFormProps {
  truckId?: string; // Changed from truck?: Truck to truckId?: string
  onSubmit?: (data: any) => void;
  onCancel?: () => void;
}

export function TruckForm({ truckId, onSubmit, onCancel }: TruckFormProps) {
  const isEdit = !!truckId;
  
  // Fetch truck data if editing
  const { data: truck, isLoading: isTruckLoading } = useGetTruckByIdQuery(truckId!, {
    skip: !truckId,
  });
  
  const { data: transports = [], isLoading: transportsLoading } = useGetTransportQuery();
  const [createTruck, { isLoading: isCreating }] = useCreateTruckMutation();
  const [updateTruck, { isLoading: isUpdating }] = useUpdateTruckMutation();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TruckFormData>({
    defaultValues: {
      code: '',
      registrationNumber: '',
      vehicleType: '',
      capacity: 0,
      capacityUnit: 'Ton',
      transportId: '',
      ownerName: '',
      ownerPhone: '',
      insuranceNumber: '',
      insuranceExpiry: '',
      pucNumber: '',
      pucExpiry: '',
      permitNumber: '',
      fitnessExpiry: '',
      lastServiceDate: '',
      isActive: true,
    },
  });

  useEffect(() => {
    if (truck) {
      reset(truck);
    }
  }, [truck, reset]);

  const onSubmitForm = async (data: TruckFormData) => {
    try {
      if (isEdit && truck) {
        await updateTruck({ id: truck.id, data }).unwrap();
        toast.success('Truck updated successfully');
      } else {
        await createTruck(data).unwrap();
        toast.success('Truck created successfully');
        reset();
      }
      onSubmit?.(data);
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to save truck');
    }
  };

  const capacityUnitOptions = [
    { value: 'Ton', label: 'Ton' },
    { value: 'KG', label: 'KG' },
    { value: 'Cubic Meter', label: 'Cubic Meter' },
  ];

  const transportOptions = transports
    .filter(t => t.isActive)
    .map(t => ({
      value: t.id,
      label: t.name,
      description: t.code,
    }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isEdit ? 'Edit Truck' : 'Create New Truck'}</CardTitle>
      </CardHeader>
      <CardContent>
        {isTruckLoading ? (
          <div className="flex justify-center items-center py-8">
            <p className="text-muted-foreground">Loading truck data...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="code">Truck Code *</Label>
                <Input
                  id="code"
                  {...register('code', { required: 'Truck code is required' })}
                  placeholder="e.g., T001"
                />
                {errors.code && (
                  <p className="text-sm text-destructive">{errors.code.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="registrationNumber">Registration Number *</Label>
                <Input
                  id="registrationNumber"
                  {...register('registrationNumber', { required: 'Registration number is required' })}
                  placeholder="e.g., MH12AB1234"
                />
                {errors.registrationNumber && (
                  <p className="text-sm text-destructive">{errors.registrationNumber.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="vehicleType">Vehicle Type *</Label>
                <Input
                  id="vehicleType"
                  {...register('vehicleType', { required: 'Vehicle type is required' })}
                  placeholder="e.g., 20 Ft Container"
                />
                {errors.vehicleType && (
                  <p className="text-sm text-destructive">{errors.vehicleType.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="capacity">Capacity *</Label>
                <Input
                  id="capacity"
                  type="number"
                  step="0.01"
                  {...register('capacity', { 
                    required: 'Capacity is required',
                    valueAsNumber: true,
                  })}
                  placeholder="0.00"
                />
                {errors.capacity && (
                  <p className="text-sm text-destructive">{errors.capacity.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="capacityUnit">Capacity Unit *</Label>
                <Controller
                  name="capacityUnit"
                  control={control}
                  rules={{ required: 'Capacity unit is required' }}
                  render={({ field }) => (
                    <Autocomplete
                      options={capacityUnitOptions}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Select unit"
                    />
                  )}
                />
                {errors.capacityUnit && (
                  <p className="text-sm text-destructive">{errors.capacityUnit.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="transportId">Transport Vendor</Label>
                <Controller
                  name="transportId"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      options={transportOptions}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Select transport (optional)"
                      loading={transportsLoading}
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ownerName">Owner Name</Label>
                <Input
                  id="ownerName"
                  {...register('ownerName')}
                  placeholder="Vehicle owner name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ownerPhone">Owner Phone</Label>
                <Input
                  id="ownerPhone"
                  type="tel"
                  {...register('ownerPhone')}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="insuranceNumber">Insurance Number</Label>
                <Input
                  id="insuranceNumber"
                  {...register('insuranceNumber')}
                  placeholder="Insurance policy number"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="insuranceExpiry">Insurance Expiry</Label>
                <Controller
                  name="insuranceExpiry"
                  control={control}
                  render={({ field }) => (
                    <DatePicker 
                      restrictToFinancialYear={false}
                      date={parseLocalDate(field.value)} 
                      onDateChange={(date) => {
                        const formatted = formatLocalDate(date);
                        field.onChange(formatted);
                      }} 
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pucNumber">PUC Number</Label>
                <Input
                  id="pucNumber"
                  {...register('pucNumber')}
                  placeholder="Pollution certificate number"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pucExpiry">PUC Expiry</Label>
                <Controller
                  name="pucExpiry"
                  control={control}
                  render={({ field }) => (
                    <DatePicker 
                      restrictToFinancialYear={false}
                      date={parseLocalDate(field.value)} 
                      onDateChange={(date) => {
                        const formatted = formatLocalDate(date);
                        field.onChange(formatted);
                      }} 
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="permitNumber">Permit Number</Label>
                <Input
                  id="permitNumber"
                  {...register('permitNumber')}
                  placeholder="Permit number"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fitnessExpiry">Fitness Expiry</Label>
                <Controller
                  name="fitnessExpiry"
                  control={control}
                  render={({ field }) => (
                    <DatePicker 
                      restrictToFinancialYear={false}
                      date={parseLocalDate(field.value)} 
                      onDateChange={(date) => {
                        const formatted = formatLocalDate(date);
                        field.onChange(formatted);
                      }} 
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastServiceDate">Last Service Date</Label>
                <Controller
                  name="lastServiceDate"
                  control={control}
                  render={({ field }) => (
                    <DatePicker 
                      restrictToFinancialYear={false}
                      date={parseLocalDate(field.value)} 
                      onDateChange={(date) => {
                        const formatted = formatLocalDate(date);
                        field.onChange(formatted);
                      }} 
                    />
                  )}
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
                {isCreating || isUpdating ? 'Saving...' : isEdit ? 'Update Truck' : 'Create Truck'}
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}