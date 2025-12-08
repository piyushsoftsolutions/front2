import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Switch } from '../../../components/ui/switch';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { toast } from 'sonner@2.0.3';
import { Save, X } from 'lucide-react';
import { useCreateSupplierMutation, useUpdateSupplierMutation } from '../api/suppliersApi';
import { useGetAccountsQuery } from '../../accounts/api/accountsApi';
import type { Supplier, SupplierFormData } from '../types/supplierTypes';
import { useTerminology } from '../../../hooks/useIndustryConfig';

interface SupplierFormProps {
  supplier?: Supplier;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function SupplierForm({ supplier, onSuccess, onCancel }: SupplierFormProps) {
  const isEdit = !!supplier;
  const { supplierLabel } = useTerminology();
  const { data: accounts = [], isLoading: accountsLoading } = useGetAccountsQuery();
  const [createSupplier, { isLoading: isCreating }] = useCreateSupplierMutation();
  const [updateSupplier, { isLoading: isUpdating }] = useUpdateSupplierMutation();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SupplierFormData>({
    defaultValues: {
      code: '',
      name: '',
      displayName: '',
      address1: '',
      address2: '',
      city: '',
      state: '',
      pincode: '',
      country: 'India',
      phone: '',
      email: '',
      gstin: '',
      pan: '',
      category: 'General',
      creditLimit: 0,
      creditDays: 0,
      accountId: '',
      isActive: true,
    },
  });

  useEffect(() => {
    if (supplier) {
      reset(supplier);
    }
  }, [supplier, reset]);

  const onSubmit = async (data: SupplierFormData) => {
    try {
      if (isEdit && supplier) {
        await updateSupplier({ id: supplier.id, ...data }).unwrap();
        toast.success('Supplier updated successfully');
      } else {
        await createSupplier(data).unwrap();
        toast.success('Supplier created successfully');
        reset();
      }
      onSuccess?.();
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to save supplier');
    }
  };

  const accountOptions = accounts
    .filter(a => a.isActive)
    .map(a => ({
      value: a.id,
      label: a.name,
      description: a.code,
    }));

  const categoryOptions = [
    { value: 'General', label: 'General' },
    { value: 'Wholesale', label: 'Wholesale' },
    { value: 'Manufacturer', label: 'Manufacturer' },
    { value: 'Distributor', label: 'Distributor' },
    { value: 'Import', label: 'Import' },
  ];

  const stateOptions = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  ].map(state => ({ value: state, label: state }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isEdit ? `Edit ${supplierLabel}` : `Create New ${supplierLabel}`}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="code">{supplierLabel} Code *</Label>
              <Input
                id="code"
                {...register('code', { required: `${supplierLabel} code is required` })}
                placeholder="e.g., S001"
              />
              {errors.code && (
                <p className="text-sm text-destructive">{errors.code.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">{supplierLabel} Name *</Label>
              <Input
                id="name"
                {...register('name', { required: `${supplierLabel} name is required` })}
                placeholder="e.g., ABC Traders"
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="displayName">Display Name *</Label>
              <Input
                id="displayName"
                {...register('displayName', { required: 'Display name is required' })}
                placeholder="e.g., ABC Traders"
              />
              {errors.displayName && (
                <p className="text-sm text-destructive">{errors.displayName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    options={categoryOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select category"
                  />
                )}
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="address1">Address Line 1 *</Label>
              <Input
                id="address1"
                {...register('address1', { required: 'Address is required' })}
                placeholder="Street address"
              />
              {errors.address1 && (
                <p className="text-sm text-destructive">{errors.address1.message}</p>
              )}
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="address2">Address Line 2</Label>
              <Input
                id="address2"
                {...register('address2')}
                placeholder="Apartment, suite, etc. (optional)"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="city">City *</Label>
              <Input
                id="city"
                {...register('city', { required: 'City is required' })}
                placeholder="City"
              />
              {errors.city && (
                <p className="text-sm text-destructive">{errors.city.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="state">State *</Label>
              <Controller
                name="state"
                control={control}
                rules={{ required: 'State is required' }}
                render={({ field }) => (
                  <Autocomplete
                    options={stateOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select state"
                  />
                )}
              />
              {errors.state && (
                <p className="text-sm text-destructive">{errors.state.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="pincode">PIN Code *</Label>
              <Input
                id="pincode"
                {...register('pincode', { required: 'PIN code is required' })}
                placeholder="6-digit PIN code"
                maxLength={6}
              />
              {errors.pincode && (
                <p className="text-sm text-destructive">{errors.pincode.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                {...register('country')}
                placeholder="Country"
              />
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
              <Label htmlFor="gstin">GSTIN</Label>
              <Input
                id="gstin"
                {...register('gstin')}
                placeholder="15-character GSTIN"
                maxLength={15}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pan">PAN</Label>
              <Input
                id="pan"
                {...register('pan')}
                placeholder="10-character PAN"
                maxLength={10}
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

            <div className="space-y-2">
              <Label htmlFor="creditLimit">Credit Limit</Label>
              <Input
                id="creditLimit"
                type="number"
                step="0.01"
                {...register('creditLimit', { valueAsNumber: true })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="creditDays">Credit Days</Label>
              <Input
                id="creditDays"
                type="number"
                {...register('creditDays', { valueAsNumber: true })}
                placeholder="0"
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
              {isCreating || isUpdating ? 'Saving...' : isEdit ? `Update ${supplierLabel}` : `Create ${supplierLabel}`}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}