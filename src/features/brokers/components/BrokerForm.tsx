import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Switch } from '../../../components/ui/switch';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { Card } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { toast } from 'sonner@2.0.3';
import { Save, ArrowLeft } from 'lucide-react';
import { useCreateBrokerMutation, useUpdateBrokerMutation } from '../api/brokersApi';
import { useGetAccountsQuery } from '../../accounts/api/accountsApi';
import { useGetCitiesQuery } from '../../cities/api/citiesApi';
import { CityForm } from '../../cities/components/CityForm';
import type { Broker, BrokerFormData } from '../types/brokerTypes';

interface BrokerFormProps {
  broker?: Broker;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function BrokerForm({ broker, onSuccess, onCancel }: BrokerFormProps) {
  const isEdit = !!broker;
  const { data: accounts = [], isLoading: accountsLoading } = useGetAccountsQuery();
  const { data: cities = [], isLoading: citiesLoading, refetch: refetchCities } = useGetCitiesQuery();
  const [createBroker, { isLoading: isCreating }] = useCreateBrokerMutation();
  const [updateBroker, { isLoading: isUpdating }] = useUpdateBrokerMutation();

  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<BrokerFormData>({
    defaultValues: {
      code: '',
      name: '',
      phone: '',
      email: '',
      address: '',
      city: '',
      state: '',
      commission: 0,
      accountId: '',
      isActive: true,
    },
  });

  // Watch city field to auto-populate state
  const selectedCityId = watch('city');
  useEffect(() => {
    if (selectedCityId) {
      const selectedCity = cities.find(c => c.id === selectedCityId);
      if (selectedCity && selectedCity.state) {
        setValue('state', selectedCity.state);
      }
    }
  }, [selectedCityId, cities, setValue]);

  useEffect(() => {
    if (broker) {
      reset(broker);
    }
  }, [broker, reset]);

  const onSubmit = async (data: BrokerFormData) => {
    try {
      if (isEdit && broker) {
        await updateBroker({ id: broker.id, ...data }).unwrap();
        toast.success('Broker updated successfully');
      } else {
        await createBroker(data).unwrap();
        toast.success('Broker created successfully');
        reset();
      }
      onSuccess?.();
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to save broker');
    }
  };

  const accountOptions = accounts
    .filter(a => a.isActive)
    .map(a => ({
      value: a.id,
      label: a.name,
      description: a.code,
    }));

  const cityOptions = cities
    .filter(c => c.isActive)
    .map(c => ({
      value: c.id,
      label: c.name,
      description: c.code,
    }));

  const isActive = watch('isActive');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Header with Back Navigation and Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onCancel}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1>{isEdit ? 'Edit Broker' : 'Create New Broker'}</h1>
            <p className="text-sm text-muted-foreground">
              {isEdit ? 'Update broker details' : 'Add a new broker to the system'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isActive ? (
            <Badge variant="default" className="bg-green-600">
              Active
            </Badge>
          ) : (
            <Badge variant="secondary" className="bg-gray-500 text-white">
              Inactive
            </Badge>
          )}
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isCreating || isUpdating}>
            <Save className="mr-2 h-4 w-4" />
            {isCreating || isUpdating ? 'Saving...' : isEdit ? 'Update Broker' : 'Create Broker'}
          </Button>
        </div>
      </div>

      <Card className="p-6">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="code">Broker Code *</Label>
              <Input
                id="code"
                {...register('code', { required: 'Broker code is required' })}
                placeholder="e.g., B001"
              />
              {errors.code && (
                <p className="text-sm text-destructive">{errors.code.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Broker Name *</Label>
              <Input
                id="name"
                {...register('name', { required: 'Broker name is required' })}
                placeholder="e.g., Rajesh Kumar"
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
              <Label htmlFor="city">City</Label>
              <Controller
                name="city"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    options={cityOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select or create city"
                    loading={citiesLoading}
                    allowCreate={true}
                    createLabel="Create New City"
                    onCreateRender={() => (
                      <CityForm
                        onSuccess={() => {
                          refetchCities();
                          toast.success("City created successfully! Select from dropdown.");
                        }}
                        onCancel={() => {}}
                        isModal={true}
                      />
                    )}
                  />
                )}
              />
              {errors.city && (
                <p className="text-sm text-destructive">{errors.city.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Input
                id="state"
                {...register('state')}
                placeholder="State"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                {...register('address')}
                placeholder="Full address"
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

            <div className="space-y-2">
              <Label htmlFor="accountId">Linked Account *</Label>
              <Controller
                name="accountId"
                control={control}
                rules={{ required: 'Account is required' }}
                render={({ field }) => (
                  <Autocomplete
                    options={accountOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select account"
                    loading={accountsLoading}
                  />
                )}
              />
              {errors.accountId && (
                <p className="text-sm text-destructive">{errors.accountId.message}</p>
              )}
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
        </div>
      </Card>
    </form>
  );
}