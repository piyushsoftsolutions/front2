import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Switch } from '../../../components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { toast } from 'sonner@2.0.3';
import { Save, X } from 'lucide-react';
import { useCreateCityMutation, useUpdateCityMutation } from '../api/citiesApi';
import type { City, CityFormData } from '../types/cityTypes';

interface CityFormProps {
  city?: City;
  onSuccess?: () => void;
  onCancel?: () => void;
  isModal?: boolean;
}

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Puducherry', 'Jammu and Kashmir', 'Ladakh',
];

export function CityForm({ city, onSuccess, onCancel, isModal = false }: CityFormProps) {
  const isEdit = !!city;
  console.log('city', city);
  const [createCity, { isLoading: isCreating }] = useCreateCityMutation();
  const [updateCity, { isLoading: isUpdating }] = useUpdateCityMutation();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CityFormData>({
    defaultValues: {
      code: '',
      name: '',
      state: '',
      country: 'India',
      pinCode: '',
      isActive: true,
    },
  });

  useEffect(() => {
    if (city) {
      reset(city);
    }
  }, [city, reset]);

  const onSubmit = async (data: CityFormData) => {
    try {
      if (isEdit && city) {
        await updateCity({ id: city._id, data }).unwrap();
        toast.success('City updated successfully');
      } else {
        await createCity(data).unwrap();
        toast.success('City created successfully');
        reset();
      }
      onSuccess?.();
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to save city');
    }
  };

  const FormWrapper = isModal ? 'div' : Card;
  const ContentWrapper = isModal ? 'div' : CardContent;

  return (
    <FormWrapper>
      {!isModal && (
        <CardHeader>
          <CardTitle>{isEdit ? 'Edit City' : 'Create New City'}</CardTitle>
        </CardHeader>
      )}
      <ContentWrapper>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="code">City Code *</Label>
              <Input
                id="code"
                {...register('code', { required: 'City code is required' })}
                placeholder="e.g., MUM"
                className={errors.code ? 'border-destructive' : ''}
              />
              {errors.code && (
                <p className="text-sm text-destructive">{errors.code.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">City Name *</Label>
              <Input
                id="name"
                {...register('name', { required: 'City name is required' })}
                placeholder="e.g., Mumbai"
                className={errors.name ? 'border-destructive' : ''}
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="state">State *</Label>
              <Controller
                name="state"
                control={control}
                rules={{ required: 'State is required' }}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className={errors.state ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {INDIAN_STATES.map((state) => (
                        <SelectItem key={state} value={state}>
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.state && (
                <p className="text-sm text-destructive">{errors.state.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                {...register('country')}
                placeholder="India"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pinCode">PIN Code</Label>
              <Input
                id="pinCode"
                {...register('pinCode')}
                placeholder="e.g., 400001"
                maxLength={6}
              />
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
          </div>

          <div className="flex gap-2 justify-end pt-4">
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
            )}
            <Button type="submit" disabled={isCreating || isUpdating} className="saffron-gradient">
              <Save className="mr-2 h-4 w-4" />
              {isCreating || isUpdating ? 'Saving...' : isEdit ? 'Update City' : 'Create City'}
            </Button>
          </div>
        </form>
      </ContentWrapper>
    </FormWrapper>
  );
}
