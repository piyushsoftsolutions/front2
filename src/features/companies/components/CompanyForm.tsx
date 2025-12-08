import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { DatePicker } from '../../../components/ui/date-picker';
import { Textarea } from '../../../components/ui/textarea';
import { Switch } from '../../../components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { toast } from 'sonner@2.0.3';
import { Save, X, Building2, MapPin, Phone, Mail, FileText, Calendar, IndianRupee, Factory } from 'lucide-react';
import { useCreateCompanyMutation, useUpdateCompanyMutation } from '../api/companiesApi';
import { useGetCitiesQuery } from '../../cities/api/citiesApi';
import { CityForm } from '../../cities/components/CityForm';
import type { Company } from '../types/companyTypes';
import { INDIAN_STATES } from '../../../utils/constants';
import { parseLocalDate, formatLocalDate } from '../../../utils/dateHelpers';
import { getAvailableIndustries, type IndustryType } from '../../../config/industry-templates';

interface CompanyFormData {
  code: string;
  name: string;
  displayName: string;
  type: 'Manufacturing' | 'Trading' | 'Service' | 'Retail' | 'Other';
  industryType?: IndustryType;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email: string;
  gstNumber?: string;
  panNumber?: string;
  incorporationDate: string;
  financialYear: string;
  baseCurrency: string;
  isActive: boolean;
  employeeCount?: number;
  description?: string;
}

interface CompanyFormProps {
  company?: Company;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function CompanyForm({ company, onSuccess, onCancel }: CompanyFormProps) {
  const isEdit = !!company;
  const [createCompany, { isLoading: isCreating }] = useCreateCompanyMutation();
  const [updateCompany, { isLoading: isUpdating }] = useUpdateCompanyMutation();
  const { data: cities = [], isLoading: citiesLoading, refetch: refetchCities } = useGetCitiesQuery();

  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CompanyFormData>({
    defaultValues: {
      code: '',
      name: '',
      displayName: '',
      type: 'Trading',
      address: '',
      city: '',
      state: '',
      pincode: '',
      phone: '',
      email: '',
      gstNumber: '',
      panNumber: '',
      incorporationDate: new Date().toISOString().split('T')[0],
      financialYear: '2024-25',
      baseCurrency: 'INR',
      isActive: true,
      employeeCount: 0,
      description: '',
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
    if (company) {
      reset({
        code: company.code,
        name: company.name,
        displayName: company.displayName,
        type: company.type,
        address: company.address || '',
        city: company.city || '',
        state: company.state || '',
        pincode: company.pincode || '',
        phone: company.phone || '',
        email: company.email || '',
        gstNumber: company.gstNumber || '',
        panNumber: company.panNumber || '',
        incorporationDate: company.incorporationDate || new Date().toISOString().split('T')[0],
        financialYear: company.financialYear || '2024-25',
        baseCurrency: company.baseCurrency || 'INR',
        isActive: company.isActive !== false,
        employeeCount: company.employeeCount || 0,
        description: company.description || '',
      });
    }
  }, [company, reset]);

  const onSubmit = async (data: CompanyFormData) => {
    try {
      if (isEdit && company) {
        await updateCompany({
          id: company.id,
          data,
        }).unwrap();
        toast.success('Company updated successfully');
      } else {
        await createCompany(data).unwrap();
        toast.success('Company created successfully');
      }
      onSuccess?.();
    } catch (error) {
      toast.error(isEdit ? 'Failed to update company' : 'Failed to create company');
      console.error('Company form error:', error);
    }
  };

  const companyTypes = [
    { value: 'Manufacturing', label: 'Manufacturing' },
    { value: 'Trading', label: 'Trading' },
    { value: 'Service', label: 'Service' },
    { value: 'Retail', label: 'Retail' },
    { value: 'Other', label: 'Other' },
  ];

  const currencies = [
    { value: 'INR', label: 'Indian Rupee (₹)' },
    { value: 'USD', label: 'US Dollar ($)' },
    { value: 'EUR', label: 'Euro (€)' },
    { value: 'GBP', label: 'British Pound (£)' },
  ];

  const financialYears = [
    { value: '2023-24', label: '2023-24' },
    { value: '2024-25', label: '2024-25' },
    { value: '2025-26', label: '2025-26' },
  ];

  const cityOptions = cities
    .filter(c => c.isActive)
    .map(c => ({
      value: c.id,
      label: c.name,
      description: `${c.state} - ${c.pincode || 'N/A'}`,
    }));

  const isLoading = isCreating || isUpdating;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" />
            Basic Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="code">Company Code *</Label>
              <Input
                id="code"
                {...register('code', { required: 'Company code is required' })}
                placeholder="e.g., COMP001"
                className={errors.code ? 'border-destructive' : ''}
              />
              {errors.code && (
                <p className="text-sm text-destructive">{errors.code.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Company Name *</Label>
              <Input
                id="name"
                {...register('name', { required: 'Company name is required' })}
                placeholder="Enter company name"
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
              <Label htmlFor="type">Company Type *</Label>
              <Controller
                name="type"
                control={control}
                rules={{ required: 'Company type is required' }}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className={errors.type ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Select company type" />
                    </SelectTrigger>
                    <SelectContent>
                      {companyTypes.map((type) => (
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

            <div className="space-y-2">
              <Label htmlFor="employeeCount">Employee Count</Label>
              <Input
                id="employeeCount"
                type="number"
                {...register('employeeCount', { valueAsNumber: true })}
                placeholder="Number of employees"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Industry Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Factory className="h-5 w-5 text-primary" />
            Industry Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="industryType">Industry Type</Label>
            <Controller
              name="industryType"
              control={control}
              render={({ field }) => (
                <Select value={field.value || 'trading'} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select industry type" />
                  </SelectTrigger>
                  <SelectContent>
                    {getAvailableIndustries().map((industry) => (
                      <SelectItem key={industry.value} value={industry.value}>
                        <div className="flex flex-col">
                          <span>{industry.label}</span>
                          <span className="text-xs text-muted-foreground">{industry.description}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            <p className="text-xs text-muted-foreground">
              Select the industry type to customize terminology, features, and reports specific to your business
            </p>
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
                    value={field.value}
                    onChange={field.onChange}
                    options={cityOptions}
                    placeholder="Select city"
                    loading={citiesLoading}
                    allowCreate={true}
                    createLabel="+ Create New City"
                    onCreateRender={() => (
                      <CityForm
                        onSuccess={() => {
                          refetchCities();
                          toast.success("City created successfully! Please select it from the dropdown.");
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
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                {...register('email', {
                  required: 'Email is required',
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

      {/* Statutory Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Statutory Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="gstNumber">GST Number</Label>
              <Input
                id="gstNumber"
                {...register('gstNumber', {
                  pattern: {
                    value: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
                    message: 'Please enter a valid GST number',
                  },
                })}
                placeholder="15-digit GST number"
                maxLength={15}
                className={errors.gstNumber ? 'border-destructive' : ''}
              />
              {errors.gstNumber && (
                <p className="text-sm text-destructive">{errors.gstNumber.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="panNumber">PAN Number</Label>
              <Input
                id="panNumber"
                {...register('panNumber', {
                  pattern: {
                    value: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
                    message: 'Please enter a valid PAN number',
                  },
                })}
                placeholder="10-character PAN"
                maxLength={10}
                className={errors.panNumber ? 'border-destructive' : ''}
              />
              {errors.panNumber && (
                <p className="text-sm text-destructive">{errors.panNumber.message}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Financial Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IndianRupee className="h-5 w-5 text-primary" />
            Financial Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="incorporationDate">Incorporation Date *</Label>
              <Controller
                name="incorporationDate"
                control={control}
                rules={{ required: 'Incorporation date is required' }}
                render={({ field }) => (
                  <DatePicker 
                    restrictToFinancialYear={false}
                    date={parseLocalDate(field.value)} 
                    onDateChange={(date) => field.onChange(formatLocalDate(date))} 
                  />
                )}
              />
              {errors.incorporationDate && (
                <p className="text-sm text-destructive">{errors.incorporationDate.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="financialYear">Financial Year *</Label>
              <Controller
                name="financialYear"
                control={control}
                rules={{ required: 'Financial year is required' }}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className={errors.financialYear ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Select financial year" />
                    </SelectTrigger>
                    <SelectContent>
                      {financialYears.map((year) => (
                        <SelectItem key={year.value} value={year.value}>
                          {year.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.financialYear && (
                <p className="text-sm text-destructive">{errors.financialYear.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="baseCurrency">Base Currency *</Label>
              <Controller
                name="baseCurrency"
                control={control}
                rules={{ required: 'Base currency is required' }}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className={errors.baseCurrency ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent>
                      {currencies.map((currency) => (
                        <SelectItem key={currency.value} value={currency.value}>
                          {currency.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.baseCurrency && (
                <p className="text-sm text-destructive">{errors.baseCurrency.message}</p>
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
              placeholder="Enter company description (optional)"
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
          {isLoading ? 'Saving...' : isEdit ? 'Update Company' : 'Create Company'}
        </Button>
      </div>
    </form>
  );
}