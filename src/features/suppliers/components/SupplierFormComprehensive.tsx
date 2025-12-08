import { useState, useEffect } from 'react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Switch } from '../../../components/ui/switch';
import { Badge } from '../../../components/ui/badge';
import { Textarea } from '../../../components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { TraditionalCard } from '../../../components/TraditionalCard';
import { TraditionalHeader } from '../../../components/TraditionalHeader';
import { toast } from 'sonner@2.0.3';
import { Save, ArrowLeft, Package, Building, Mail, CreditCard, Landmark, FileText, AlertCircle } from 'lucide-react';
import { useCreateSupplierMutation, useUpdateSupplierMutation } from '../api/suppliersApi';
import { useGetCitiesQuery } from '../../cities/api/citiesApi';
import { CityForm } from '../../cities/components/CityForm';
import { useTerminology } from '../../../hooks/useIndustryConfig';
import { useGetNextAccountCodeQuery } from "../../accounts/api/accountsApi";

interface SupplierData {
  id?: string;
  code: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  companyType: string;
  gstNumber: string;
  panNumber: string;
  paymentTerms: number;
  creditLimit: number;
  creditDays: number;
  currency: string;
  isActive: boolean;
  tdsApplicable: boolean;
  tdsSection: string;
  notes: string;
  contactPerson: string;
  website: string;
  category: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
}

interface SupplierFormComprehensiveProps {
  supplier?: SupplierData | null;
  onSave?: (data: SupplierData) => void;
  onSuccess?: () => void;
  onCancel?: () => void;
  mode?: 'create' | 'edit';
  isModal?: boolean;
}

const SUPPLIER_CATEGORIES = [
  'Raw Material',
  'Finished Goods',
  'Services',
  'Machinery',
  'Consumables',
  'Packaging',
  'Transportation',
  'Others',
];

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];

const TDS_SECTIONS = [
  { value: '194C', label: '194C - Payments to Contractors' },
  { value: '194H', label: '194H - Commission or Brokerage' },
  { value: '194I', label: '194I - Rent' },
  { value: '194J', label: '194J - Professional/Technical Services' },
  { value: '194Q', label: '194Q - Purchase of Goods' },
];

export function SupplierFormComprehensive({ supplier, onSave, onSuccess, onCancel, mode = 'create', isModal = false }: SupplierFormComprehensiveProps) {
  const isEditMode = !!supplier;
  const [createSupplier, { isLoading: isCreating }] = useCreateSupplierMutation();
  const [updateSupplier, { isLoading: isUpdating }] = useUpdateSupplierMutation();
  const { supplierLabel } = useTerminology();
  const { data: nextCode } = useGetNextAccountCodeQuery("Supplier", {
    // skip: isEditMode,
    refetchOnMountOrArgChange: true,
  });
  console.log("nextCode for Supplier:", nextCode);
  
  // Fetch cities for autocomplete
  const { data: citiesData, isLoading: citiesLoading, refetch: refetchCities } = useGetCitiesQuery();
  const cities = citiesData?.cities || [];
  
  const cityOptions = cities
    .filter(c => c.isActive)
    .map(c => ({
      value: c._id,
      label: c.name,
      description: `${c.state} - ${c.pinCode || 'N/A'}`,
    })); 

  const [formData, setFormData] = useState<SupplierData>({
    ...supplier,
    code: supplier?.code || "",
    name: supplier?.name || "",
    email: supplier?.email || "",
    phone: supplier?.phone || "",
    address: supplier?.address || "",
    city: supplier?.city?._id || null,
    state: supplier?.state || "",
    zipCode: supplier?.zipCode || "",
    country: supplier?.country || "India",
    companyType: supplier?.companyType || "Private Limited",
    gstNumber: supplier?.gstNumber || "",
    panNumber: supplier?.panNumber || "",
    paymentTerms: supplier?.paymentTerms || 30,
    creditLimit: supplier?.creditLimit || 100000,
    creditDays: supplier?.creditDays || 30,
    currency: supplier?.currency || "INR",
    isActive: supplier?.isActive ?? true,
    tdsApplicable: supplier?.tdsApplicable || false,
    tdsSection: supplier?.tdsSection || "",
    notes: supplier?.notes || "",
    contactPerson: supplier?.contactPerson || "",
    website: supplier?.website || "",
    category: supplier?.category || "",
    bankName: supplier?.bankName || "",
    accountNumber: supplier?.accountNumber || "",
    ifscCode: supplier?.ifscCode || "",
    
  });

  console.log('mode :', mode);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});


  useEffect(() => {
    // Sirf create mode mein aur jab nextCode aaye aur code abhi tak empty ho
    if (mode === 'create' && nextCode && !supplier && !formData.code) {
      setFormData(prev => ({
        ...prev,
        code: nextCode
      }));
    }
  }, [nextCode, mode, supplier]);

  useEffect(() => {
    if (supplier) {
      setFormData({
        ...supplier,
        code: supplier.code || "",
        name: supplier.name || "",
        email: supplier.email || "",
        phone: supplier.phone || "",
        address: supplier.address || "",
        city: supplier.city?._id || null,
        state: supplier.state || "",
        zipCode: supplier.zipCode || "",
        country: supplier.country || "India",
        companyType: supplier.companyType || "Private Limited",
        gstNumber: supplier.gstNumber || "",
        panNumber: supplier.panNumber || "",
        paymentTerms: supplier.paymentTerms || 30,
        creditLimit: supplier.creditLimit || 100000,
        creditDays: supplier.creditDays || 30,
        currency: supplier.currency || "INR",
        isActive: supplier.isActive ?? true,
        tdsApplicable: supplier.tdsApplicable || false,
        tdsSection: supplier.tdsSection || "",
        notes: supplier.notes || "",
        contactPerson: supplier.contactPerson || "",
        website: supplier.website || "",
        category: supplier.category || "",
        bankName: supplier.bankName || "",
        accountNumber: supplier.accountNumber || "",
        ifscCode: supplier.ifscCode || "",
      });
    }
  }, [supplier]);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.code) {
      newErrors.code = "Supplier code is required";
    }

    if (!formData.name.trim()) {
      newErrors.name = "Supplier name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (formData.gstNumber && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(formData.gstNumber)) {
      newErrors.gstNumber = "Invalid GST number format";
    }

    if (formData.panNumber && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.panNumber)) {
      newErrors.panNumber = "Invalid PAN number format (e.g., ABCDE1234F)";
    }

    if (formData.tdsApplicable && !formData.tdsSection) {
      newErrors.tdsSection = "Please select TDS section if TDS is applicable";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = { 
      ...formData,
      bookCode: `SUPP-${formData?.code}`,
      main_bk: "Supplier",
     };

    if (validateForm()) {
      try {
        if (mode === 'edit' && supplier?._id) {
          await updateSupplier({ id: supplier._id, data:payload }).unwrap();
          toast.success('Supplier updated successfully');
        } else {
          await createSupplier(payload).unwrap();
          toast.success('Supplier created successfully');
        }
        
        if (onSave) {
          onSave(payload);
        }
        
        if (onSuccess) {
          onSuccess();
        }
      } catch (error: any) {
        toast.error(error?.data?.message || 'Failed to save supplier');
      }
    }
  };

  const handleChange = (field: keyof SupplierData, value: any) => {

    console.log('Field:', field, 'Value:', value);
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Auto-populate state when city is selected
    if (field === 'city' && value) {
      const selectedCity = cities.find(c => c._id === value);
      if (selectedCity && selectedCity.state) {
        setFormData(prev => ({ ...prev, city: value, state: selectedCity.state,  zipCode: selectedCity.pinCode || ""}));
      }
    }

    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className={isModal ? '' : 'space-y-6'}>
      {!isModal && (
        <>
          <TraditionalHeader
            title={mode === 'create' ? `Create New ${supplierLabel}` : `Edit ${supplierLabel}`}
            subtitle={mode === 'create' ? `Add a new ${supplierLabel.toLowerCase()} to your database` : `Update ${supplierLabel.toLowerCase()} information`}
            icon={Package}
          />

          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={onCancel}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <Button type="submit" className="saffron-gradient" disabled={isCreating || isUpdating}>
              <Save className="h-4 w-4 mr-2" />
              {isCreating || isUpdating ? 'Saving...' : mode === 'create' ? `Create ${supplierLabel}` : `Update ${supplierLabel}`}
            </Button>
          </div>
        </>
      )}

      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="contact">Contact Details</TabsTrigger>
          <TabsTrigger value="financial">Financial Info</TabsTrigger>
          <TabsTrigger value="banking">Banking & TDS</TabsTrigger>
        </TabsList>

        {/* Basic Information Tab */}
        <TabsContent value="basic" className="space-y-4">
          <TraditionalCard>
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Building className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">Supplier Information</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="code">Supplier Code *</Label>
                  <Input
                    id="code"
                    readOnly={mode === 'edit'}
                    value={formData.code}
                    onChange={(e) => handleChange('code', e.target.value)}
                    placeholder="SUP-001"
                    className={errors.code ? 'border-red-500' : ''}
                    onInput={(e) => {
                      e.target.value = e.target.value.replace(/[^0-9]/g, "");
                    }}
                  />
                  {errors.code && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.code}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="name">Supplier Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="ABC Suppliers Pvt Ltd"
                    className={errors.name ? 'border-red-500' : ''}
                  />
                  {errors.name && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={formData.category} onValueChange={(value) => handleChange('category', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {SUPPLIER_CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="companyType">Company Type</Label>
                  <Select value={formData.companyType} onValueChange={(value) => handleChange('companyType', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Private Limited">Private Limited</SelectItem>
                      <SelectItem value="Public Limited">Public Limited</SelectItem>
                      <SelectItem value="Partnership">Partnership</SelectItem>
                      <SelectItem value="LLP">LLP</SelectItem>
                      <SelectItem value="Proprietorship">Proprietorship</SelectItem>
                      <SelectItem value="Others">Others</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactPerson">Contact Person</Label>
                  <Input
                    id="contactPerson"
                    value={formData.contactPerson}
                    onChange={(e) => handleChange('contactPerson', e.target.value)}
                    placeholder="John Doe"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    value={formData.website}
                    onChange={(e) => handleChange('website', e.target.value)}
                    placeholder="https://www.example.com"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleChange('notes', e.target.value)}
                    placeholder="Additional notes about this supplier..."
                    rows={3}
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="isActive"
                    checked={formData.isActive}
                    onCheckedChange={(checked) => handleChange('isActive', checked)}
                  />
                  <Label htmlFor="isActive" className="cursor-pointer">
                    {formData.isActive ? (
                      <Badge variant="default" className="bg-green-600">Active</Badge>
                    ) : (
                      <Badge variant="destructive">Inactive</Badge>
                    )}
                  </Label>
                </div>
              </div>
            </div>
          </TraditionalCard>
        </TabsContent>

        {/* Contact Details Tab */}
        <TabsContent value="contact" className="space-y-4">
          <TraditionalCard>
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Mail className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">Contact Information</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="supplier@example.com"
                    className={errors.email ? 'border-red-500' : ''}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className={errors.phone ? 'border-red-500' : ''}
                  />
                  {errors.phone && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="address">Address *</Label>
                  <Textarea
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    placeholder="Street address, building name, floor, etc."
                    rows={2}
                    className={errors.address ? 'border-red-500' : ''}
                  />
                  {errors.address && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.address}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Autocomplete
                    id="city"
                    value={formData.city}
                    onChange={(value) => handleChange('city', value)}
                    placeholder="Select or create city"
                    options={cityOptions}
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
                </div>

                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Select value={formData.state} onValueChange={(value) => handleChange('state', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {INDIAN_STATES.map((state) => (
                        <SelectItem key={state} value={state}>{state}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="zipCode">Pin Code</Label>
                  <Input
                    id="zipCode"
                    value={formData.zipCode}
                    onChange={(e) => handleChange('zipCode', e.target.value)}
                    placeholder="400001"
                    maxLength={6}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    value={formData.country}
                    onChange={(e) => handleChange('country', e.target.value)}
                    placeholder="India"
                  />
                </div>
              </div>
            </div>
          </TraditionalCard>
        </TabsContent>

        {/* Financial Information Tab */}
        <TabsContent value="financial" className="space-y-4">
          <TraditionalCard>
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <CreditCard className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">Financial & Tax Information</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="gstNumber">GST Number</Label>
                  <Input
                    id="gstNumber"
                    value={formData.gstNumber}
                    onChange={(e) => handleChange('gstNumber', e.target.value.toUpperCase())}
                    placeholder="27ABCDE1234F1Z5"
                    maxLength={15}
                    className={errors.gstNumber ? 'border-red-500' : ''}
                  />
                  {errors.gstNumber && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.gstNumber}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="panNumber">PAN Number</Label>
                  <Input
                    id="panNumber"
                    value={formData.panNumber}
                    onChange={(e) => handleChange('panNumber', e.target.value.toUpperCase())}
                    placeholder="ABCDE1234F"
                    maxLength={10}
                    className={errors.panNumber ? 'border-red-500' : ''}
                  />
                  {errors.panNumber && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.panNumber}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="paymentTerms">Payment Terms (Days)</Label>
                  <Input
                    id="paymentTerms"
                    type="number"
                    value={formData.paymentTerms}
                    onChange={(e) => handleChange('paymentTerms', parseInt(e.target.value) || 0)}
                    placeholder="30"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="creditDays">Credit Days</Label>
                  <Input
                    id="creditDays"
                    type="number"
                    value={formData.creditDays}
                    onChange={(e) => handleChange('creditDays', parseInt(e.target.value) || 0)}
                    placeholder="30"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="creditLimit">Credit Limit (₹)</Label>
                  <Input
                    id="creditLimit"
                    type="number"
                    value={formData.creditLimit}
                    onChange={(e) => handleChange('creditLimit', parseFloat(e.target.value) || 0)}
                    placeholder="100000"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Select value={formData.currency} onValueChange={(value) => handleChange('currency', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="INR">INR - Indian Rupee</SelectItem>
                      <SelectItem value="USD">USD - US Dollar</SelectItem>
                      <SelectItem value="EUR">EUR - Euro</SelectItem>
                      <SelectItem value="GBP">GBP - British Pound</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </TraditionalCard>
        </TabsContent>

        {/* Banking & TDS Tab */}
        <TabsContent value="banking" className="space-y-4">
          <TraditionalCard>
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Landmark className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">Banking Details</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="bankName">Bank Name</Label>
                  <Input
                    id="bankName"
                    value={formData.bankName}
                    onChange={(e) => handleChange('bankName', e.target.value)}
                    placeholder="State Bank of India"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="accountNumber">Account Number</Label>
                  <Input
                    id="accountNumber"
                    value={formData.accountNumber}
                    onChange={(e) => handleChange('accountNumber', e.target.value)}
                    placeholder="1234567890"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ifscCode">IFSC Code</Label>
                  <Input
                    id="ifscCode"
                    value={formData.ifscCode}
                    onChange={(e) => handleChange('ifscCode', e.target.value.toUpperCase())}
                    placeholder="SBIN0001234"
                    maxLength={11}
                  />
                </div>
              </div>
            </div>
          </TraditionalCard>

          <TraditionalCard>
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">TDS Information</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2 md:col-span-2">
                  <Switch
                    id="tdsApplicable"
                    checked={formData.tdsApplicable}
                    onCheckedChange={(checked) => handleChange('tdsApplicable', checked)}
                  />
                  <Label htmlFor="tdsApplicable" className="cursor-pointer">
                    TDS Applicable
                  </Label>
                </div>

                {formData.tdsApplicable && (
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="tdsSection">TDS Section *</Label>
                    <Select value={formData.tdsSection} onValueChange={(value) => handleChange('tdsSection', value)}>
                      <SelectTrigger className={errors.tdsSection ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select TDS section" />
                      </SelectTrigger>
                      <SelectContent>
                        {TDS_SECTIONS.map((section) => (
                          <SelectItem key={section.value} value={section.value}>
                            {section.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.tdsSection && (
                      <p className="text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {errors.tdsSection}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </TraditionalCard>
        </TabsContent>
      </Tabs>

      {isModal && (
        <div className="flex gap-3 mt-6 pt-4 border-t">
          <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" className="saffron-gradient flex-1" disabled={isCreating || isUpdating}>
            <Save className="h-4 w-4 mr-2" />
            {isCreating || isUpdating ? 'Saving...' : mode === 'create' ? 'Create' : 'Update'}
          </Button>
        </div>
      )}
    </form>
  );
}