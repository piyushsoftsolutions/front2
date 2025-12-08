import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Switch } from '../../../components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { toast } from 'sonner@2.0.3';
import { Save, X, Building, MapPin, Phone, Mail, User, Calendar } from 'lucide-react';
import { useCreateDivisionMutation, useUpdateDivisionMutation } from '../api/divisionsApi';
import { useGetCompaniesOptionsQuery } from '../../companies/api/companiesApi';
import { useGetCitiesQuery } from '../../cities/api/citiesApi';
import type { Division } from '../types/divisionTypes';
import { INDIAN_STATES } from '../../../utils/constants';

interface DivisionFormData {
  code: string;
  name: string;
  displayName: string;
  companyId: string;
  type: 'Head Office' | 'Branch Office' | 'Warehouse' | 'Sales Office' | 'Factory' | 'Other';
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email?: string;
  headOfDivision: string;
  isActive: boolean;
  employeeCount?: number;
  establishedDate: string;
  description?: string;
}

interface DivisionFormProps {
  division?: Division;
  onSuccess?: () => void;
  onCancel?: () => void;
  companyId?: string;
}

export function DivisionForm({ division, onSuccess, onCancel, companyId }: DivisionFormProps) {
  const isEdit = !!division;
  const { data: companiesOptions = [], isLoading: companiesLoading } = useGetCompaniesOptionsQuery();
  const { data: cities = [], isLoading: citiesLoading } = useGetCitiesQuery();
  const [createDivision, { isLoading: isCreating }] = useCreateDivisionMutation();
  const [updateDivision, { isLoading: isUpdating }] = useUpdateDivisionMutation();

  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<DivisionFormData>({
    defaultValues: {
      code: '',
      name: '',
      displayName: '',
      companyId: companyId || '',
      type: 'Branch Office',
      address: '',
      city: '',
      state: '',
      pincode: '',
      phone: '',
      email: '',
      headOfDivision: '',
      isActive: true,
      employeeCount: 0,
      establishedDate: new Date().toISOString().split('T')[0],
      description: '',
    },
  });

  // Format cities for Autocomplete
  const citiesOptions = cities.map(city => ({
    value: city.name,
    label: city.name,
    description: `${city.state}${city.pincode ? ` - ${city.pincode}` : ''}`,
    group: city.state,
    state: city.state, // Include state in the option object for easy access
  }));

  useEffect(() => {
    if (division) {
      reset({
        code: division.code,
        name: division.name,
        displayName: division.displayName,
        companyId: division.companyId,
        type: division.type,
        address: division.address || '',
        city: division.city || '',
        state: division.state || '',
        pincode: division.pincode || '',
        phone: division.phone || '',
        email: division.email || '',
        headOfDivision: division.headOfDivision || '',
        isActive: division.isActive !== false,
        employeeCount: division.employeeCount || 0,
        establishedDate: division.establishedDate || new Date().toISOString().split('T')[0],
        description: division.description || '',
      });
    }
  }, [division, reset]);

  const onSubmit = async (data: DivisionFormData) => {
    try {
      if (isEdit && division) {
        await updateDivision({
          id: division.id,
          data,
        }).unwrap();
        toast.success('Division updated successfully');
      } else {
        await createDivision(data).unwrap();
        toast.success('Division created successfully');
      }
      onSuccess?.();
    } catch (error) {
      toast.error(isEdit ? 'Failed to update division' : 'Failed to create division');
      console.error('Division form error:', error);
    }
  };

  const divisionTypes = [
    { value: 'Head Office', label: 'Head Office' },
    { value: 'Branch Office', label: 'Branch Office' },
    { value: 'Warehouse', label: 'Warehouse' },
    { value: 'Sales Office', label: 'Sales Office' },
    { value: 'Factory', label: 'Factory' },
    { value: 'Other', label: 'Other' },
  ];

  const isLoading = isCreating || isUpdating;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-5 w-5 text-primary" />
            Basic Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="code">Division Code *</Label>
              <Input
                id="code"
                {...register('code', { required: 'Division code is required' })}
                placeholder="e.g., DIV001"
                className={errors.code ? 'border-destructive' : ''}
              />
              {errors.code && (
                <p className="text-sm text-destructive">{errors.code.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Division Name *</Label>
              <Input
                id="name"
                {...register('name', { required: 'Division name is required' })}
                placeholder="Enter division name"
                className={errors.name ? 'border-destructive' : ''}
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
                placeholder="Display name"
                className={errors.displayName ? 'border-destructive' : ''}
              />
              {errors.displayName && (
                <p className="text-sm text-destructive">{errors.displayName.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="companyId">Company *</Label>
              <Controller
                name="companyId"
                control={control}
                rules={{ required: 'Company is required' }}
                render={({ field }) => (
                  <Autocomplete
                    options={companiesOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select company"
                    noOptionsText="No companies found"
                    loading={companiesLoading}
                    className={errors.companyId ? 'border-destructive' : ''}
                    disabled={!!companyId}
                  />
                )}
              />
              {errors.companyId && (
                <p className="text-sm text-destructive">{errors.companyId.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Division Type *</Label>
              <Controller
                name="type"
                control={control}
                rules={{ required: 'Division type is required' }}
                render={({ field }) => (
                  <Select 
                    value={field.value || 'Branch Office'} 
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger className={errors.type ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Select division type" />
                    </SelectTrigger>
                    <SelectContent>
                      {divisionTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.type && (
                <p className="text-sm text-destructive">{errors.type.message}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Address Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            Address Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="address">Address *</Label>
            <Textarea
              id="address"
              {...register('address', { required: 'Address is required' })}
              placeholder="Enter complete address"
              rows={3}
              className={errors.address ? 'border-destructive' : ''}
            />
            {errors.address && (
              <p className="text-sm text-destructive">{errors.address.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">City *</Label>
              <Controller
                name="city"
                control={control}
                rules={{ required: 'City is required' }}
                render={({ field }) => (
                  <Autocomplete
                    options={citiesOptions}
                    value={field.value}
                    searchable={true}
                    onChange={(value, option) => {
                      console.log('=== CITY CHANGED ===');
                      console.log('Selected city value:', value);
                      console.log('Option object:', option);
                      
                      // Update city field
                      field.onChange(value);
                      
                      // Use the state from the option object directly
                      if (option && option.state) {
                        console.log('Setting state to:', option.state);
                        setValue('state', option.state, {
                          shouldValidate: true,
                          shouldDirty: true,
                          shouldTouch: true
                        });
                      } else {
                        console.error('ERROR: No state in option:', option);
                      }
                    }}
                    placeholder="Select city"
                    noOptionsText="No cities found"
                    loading={citiesLoading}
                    className={errors.city ? 'border-destructive' : ''}
                  />
                )}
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
                  <Select 
                    value={field.value || undefined} 
                    onValueChange={(value) => {
                      field.onChange(value);
                    }}
                  >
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
              <Label htmlFor="pincode">Pincode *</Label>
              <Input
                id="pincode"
                {...register('pincode', {
                  required: 'Pincode is required',
                  pattern: {
                    value: /^\d{6}$/,
                    message: 'Pincode must be 6 digits',
                  },
                })}
                placeholder="6-digit pincode"
                maxLength={6}
                className={errors.pincode ? 'border-destructive' : ''}
              />
              {errors.pincode && (
                <p className="text-sm text-destructive">{errors.pincode.message}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5 text-primary" />
            Contact Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone *</Label>
              <Input
                id="phone"
                {...register('phone', { required: 'Phone number is required' })}
                placeholder="Enter phone number"
                className={errors.phone ? 'border-destructive' : ''}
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
                {...register('email', {
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Please enter a valid email address',
                  },
                })}
                placeholder="Enter email address"
                className={errors.email ? 'border-destructive' : ''}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email.message}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Management Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Management Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="headOfDivision">Head of Division *</Label>
              <Input
                id="headOfDivision"
                {...register('headOfDivision', { required: 'Head of division is required' })}
                placeholder="Incharge person name"
                className={errors.headOfDivision ? 'border-destructive' : ''}
              />
              {errors.headOfDivision && (
                <p className="text-sm text-destructive">{errors.headOfDivision.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="employeeCount">Employee Count</Label>
              <Input
                id="employeeCount"
                type="number"
                {...register('employeeCount', { valueAsNumber: true })}
                placeholder="Number of employees"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="establishedDate">Established Date *</Label>
              <Input
                id="establishedDate"
                type="date"
                {...register('establishedDate', { required: 'Established date is required' })}
                className={errors.establishedDate ? 'border-destructive' : ''}
              />
              {errors.establishedDate && (
                <p className="text-sm text-destructive">{errors.establishedDate.message}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Information */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              {...register('description')}
              placeholder="Enter division description (optional)"
              rows={3}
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
            <Label htmlFor="isActive" className="cursor-pointer">
              Active
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Form Actions */}
      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
        >
          <X className="h-4 w-4 mr-2" />
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          <Save className="h-4 w-4 mr-2" />
          {isLoading ? 'Saving...' : isEdit ? 'Update Division' : 'Create Division'}
        </Button>
      </div>
    </form>
  );
}