import { useState, useEffect } from 'react';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Separator } from '../../../components/ui/separator';
import { Autocomplete, AutocompleteOption } from '../../../components/ui/autocomplete';
import { Save, Building, Loader2, Upload, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { useGetCompanySettingsQuery, useUpdateCompanySettingsMutation } from '../api/settingsApi';
import { useGetCitiesQuery } from '../../cities/api/citiesApi';
import { CityForm } from '../../cities/components/CityForm';

export interface CompanySettings {
  // Basic Info
  companyName: string;
  tradeName?: string;
  registrationNumber?: string;
  
  // Tax Information
  taxId?: string;
  vatNumber?: string;
  gstin?: string;
  pan?: string;
  tan?: string;
  cin?: string;
  
  // Contact Information
  email: string;
  phone: string;
  mobile?: string;
  fax?: string;
  website?: string;
  
  // Address
  address: string;
  address2?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  
  // Bank Details
  bankName?: string;
  accountNumber?: string;
  ifscCode?: string;
  swiftCode?: string;
  branch?: string;
  accountType?: string;
  micrCode?: string;
  
  // Business Details
  businessType?: string;
  industry?: string;
  yearEstablished?: string;
  numberOfEmployees?: string;
  
  // Logo & Branding
  logoUrl?: string;
  
  // Financial Year
  financialYearStart?: string;
  financialYearEnd?: string;
  
  // Certifications
  isoNumber?: string;
  msmeNumber?: string;
  udyamNumber?: string;
  iecCode?: string;
}

const defaultSettings: CompanySettings = {
  companyName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zipCode: '',
  country: 'India',
};

export function CompanySettings() {
  const [settings, setSettings] = useState<CompanySettings>(defaultSettings);
  const [isSaving, setIsSaving] = useState(false);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  // RTK Query hooks
  const { data: savedSettings, isLoading } = useGetCompanySettingsQuery();
  const [updateCompanySettings] = useUpdateCompanySettingsMutation();
  
  // Fetch cities for autocomplete
  const { data: cities = [], isLoading: citiesLoading, refetch: refetchCities } = useGetCitiesQuery();
  
  const cityOptions: AutocompleteOption[] = cities
    .filter(c => c.isActive)
    .map(c => ({
      value: c.id,
      label: c.name,
      description: `${c.state} - ${c.pincode || 'N/A'}`,
    }));

  // State options (extracted from cities data)
  const stateOptions: AutocompleteOption[] = Array.from(
    new Set(cities.map(c => c.state))
  ).map(state => ({
    value: state,
    label: state,
  }));

  // Auto-populate state when city is selected
  useEffect(() => {
    if (settings.city) {
      const selectedCity = cities.find(c => c.id === settings.city);
      if (selectedCity && selectedCity.state) {
        setSettings(prev => ({
          ...prev,
          state: selectedCity.state,
        }));
      }
    }
  }, [settings.city, cities]);

  // Load settings from API/localStorage on mount
  useEffect(() => {
    if (savedSettings) {
      setSettings(savedSettings);
      if (savedSettings.logoUrl) {
        setLogoPreview(savedSettings.logoUrl);
      }
    }
  }, [savedSettings]);

  const handleChange = (field: keyof CompanySettings, value: string) => {
    setSettings(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error('Logo file size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        setLogoPreview(dataUrl);
        setSettings(prev => ({
          ...prev,
          logoUrl: dataUrl,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    // Validation
    if (!settings.companyName.trim()) {
      toast.error('Company name is required');
      return;
    }
    if (!settings.email.trim()) {
      toast.error('Email is required');
      return;
    }
    if (!settings.phone.trim()) {
      toast.error('Phone is required');
      return;
    }

    setIsSaving(true);
    try {
      // Save via RTK Query (tries backend first, falls back to localStorage)
      const result = await updateCompanySettings(settings).unwrap();
      
      // Check if there's a warning (backend failed)
      if ((result as any).meta?.warning) {
        toast.warning('Saved locally. Backend connection unavailable.');
      } else {
        toast.success('Company settings saved successfully to database!');
      }
    } catch (error: any) {
      console.error('Error saving company settings:', error);
      toast.error('Failed to save company settings: ' + (error.message || 'Unknown error'));
    } finally {
      setIsSaving(false);
    }
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        <span className="ml-3 text-gray-600">Loading company settings...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center shadow-md">
              <Building className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Company Information</h3>
              <p className="text-sm text-gray-600 mt-0.5">
                Manage your company details and business information
              </p>
            </div>
          </div>
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white"
          >
            {isSaving ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Basic Information */}
      <Card className="p-6 border-l-4 border-l-blue-500">
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="company-name">
                Company Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="company-name"
                value={settings.companyName}
                onChange={(e) => handleChange('companyName', e.target.value)}
                placeholder="Enter company name"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="trade-name">Trade Name</Label>
              <Input
                id="trade-name"
                value={settings.tradeName || ''}
                onChange={(e) => handleChange('tradeName', e.target.value)}
                placeholder="Enter trade name"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="registration-number">Registration Number</Label>
              <Input
                id="registration-number"
                value={settings.registrationNumber || ''}
                onChange={(e) => handleChange('registrationNumber', e.target.value)}
                placeholder="Company registration number"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="business-type">Business Type</Label>
              <Input
                id="business-type"
                value={settings.businessType || ''}
                onChange={(e) => handleChange('businessType', e.target.value)}
                placeholder="e.g., Private Limited, Partnership"
                className="border-gray-300"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Tax Information */}
      <Card className="p-6 border-l-4 border-l-green-500">
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Tax Information</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="gstin">GSTIN</Label>
              <Input
                id="gstin"
                value={settings.gstin || ''}
                onChange={(e) => handleChange('gstin', e.target.value)}
                placeholder="Enter GSTIN"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pan">PAN Number</Label>
              <Input
                id="pan"
                value={settings.pan || ''}
                onChange={(e) => handleChange('pan', e.target.value)}
                placeholder="Enter PAN"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tan">TAN Number</Label>
              <Input
                id="tan"
                value={settings.tan || ''}
                onChange={(e) => handleChange('tan', e.target.value)}
                placeholder="Enter TAN"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cin">CIN Number</Label>
              <Input
                id="cin"
                value={settings.cin || ''}
                onChange={(e) => handleChange('cin', e.target.value)}
                placeholder="Corporate Identification Number"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="vat-number">VAT Number</Label>
              <Input
                id="vat-number"
                value={settings.vatNumber || ''}
                onChange={(e) => handleChange('vatNumber', e.target.value)}
                placeholder="VAT registration number"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tax-id">Tax ID</Label>
              <Input
                id="tax-id"
                value={settings.taxId || ''}
                onChange={(e) => handleChange('taxId', e.target.value)}
                placeholder="Tax identification number"
                className="border-gray-300"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Contact Information */}
      <Card className="p-6 border-l-4 border-l-orange-500">
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="email">
                Email Address <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={settings.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="company@example.com"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">
                Phone Number <span className="text-red-500">*</span>
              </Label>
              <Input
                id="phone"
                value={settings.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="+91 1234567890"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mobile">Mobile Number</Label>
              <Input
                id="mobile"
                value={settings.mobile || ''}
                onChange={(e) => handleChange('mobile', e.target.value)}
                placeholder="+91 9876543210"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                value={settings.website || ''}
                onChange={(e) => handleChange('website', e.target.value)}
                placeholder="www.company.com"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fax">Fax Number</Label>
              <Input
                id="fax"
                value={settings.fax || ''}
                onChange={(e) => handleChange('fax', e.target.value)}
                placeholder="Fax number"
                className="border-gray-300"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Business Address */}
      <Card className="p-6 border-l-4 border-l-purple-500">
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Business Address</h4>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="address">Address Line 1</Label>
              <Input
                id="address"
                value={settings.address}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder="Street address, building number"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address2">Address Line 2</Label>
              <Input
                id="address2"
                value={settings.address2 || ''}
                onChange={(e) => handleChange('address2', e.target.value)}
                placeholder="Suite, floor, landmark"
                className="border-gray-300"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Autocomplete
                  value={settings.city}
                  onChange={(value) => handleChange('city', value || '')}
                  options={cityOptions}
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
              </div>

              <div className="space-y-2">
                <Label htmlFor="state">State/Province</Label>
                <Autocomplete
                  value={settings.state}
                  onChange={(value) => handleChange('state', value || '')}
                  options={stateOptions}
                  placeholder="Select state"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="zip">ZIP/Postal Code</Label>
                <Input
                  id="zip"
                  value={settings.zipCode}
                  onChange={(e) => handleChange('zipCode', e.target.value)}
                  placeholder="ZIP code"
                  className="border-gray-300"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  value={settings.country}
                  onChange={(e) => handleChange('country', e.target.value)}
                  placeholder="Country"
                  className="border-gray-300"
                />
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Bank Details */}
      <Card className="p-6 border-l-4 border-l-teal-500">
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Bank Details</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="bank-name">Bank Name</Label>
              <Input
                id="bank-name"
                value={settings.bankName || ''}
                onChange={(e) => handleChange('bankName', e.target.value)}
                placeholder="Bank name"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="account-number">Account Number</Label>
              <Input
                id="account-number"
                value={settings.accountNumber || ''}
                onChange={(e) => handleChange('accountNumber', e.target.value)}
                placeholder="Account number"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="ifsc">IFSC Code</Label>
              <Input
                id="ifsc"
                value={settings.ifscCode || ''}
                onChange={(e) => handleChange('ifscCode', e.target.value)}
                placeholder="IFSC code"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="branch">Branch</Label>
              <Input
                id="branch"
                value={settings.branch || ''}
                onChange={(e) => handleChange('branch', e.target.value)}
                placeholder="Branch name"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="account-type">Account Type</Label>
              <Input
                id="account-type"
                value={settings.accountType || ''}
                onChange={(e) => handleChange('accountType', e.target.value)}
                placeholder="Current/Savings"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="micr">MICR Code</Label>
              <Input
                id="micr"
                value={settings.micrCode || ''}
                onChange={(e) => handleChange('micrCode', e.target.value)}
                placeholder="MICR code"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="swift">SWIFT Code</Label>
              <Input
                id="swift"
                value={settings.swiftCode || ''}
                onChange={(e) => handleChange('swiftCode', e.target.value)}
                placeholder="SWIFT/BIC code"
                className="border-gray-300"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Certifications */}
      <Card className="p-6 border-l-4 border-l-indigo-500">
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Certifications & Registrations</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="iso">ISO Certification Number</Label>
              <Input
                id="iso"
                value={settings.isoNumber || ''}
                onChange={(e) => handleChange('isoNumber', e.target.value)}
                placeholder="ISO certification number"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="msme">MSME Registration Number</Label>
              <Input
                id="msme"
                value={settings.msmeNumber || ''}
                onChange={(e) => handleChange('msmeNumber', e.target.value)}
                placeholder="MSME registration number"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="udyam">Udyam Registration Number</Label>
              <Input
                id="udyam"
                value={settings.udyamNumber || ''}
                onChange={(e) => handleChange('udyamNumber', e.target.value)}
                placeholder="Udyam registration number"
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="iec">IEC Code</Label>
              <Input
                id="iec"
                value={settings.iecCode || ''}
                onChange={(e) => handleChange('iecCode', e.target.value)}
                placeholder="Import Export Code"
                className="border-gray-300"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Logo Upload */}
      <Card className="p-6 border-l-4 border-l-pink-500">
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Company Logo</h4>
          </div>

          <div className="flex items-start gap-6">
            <div className="w-48 h-48 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
              {logoPreview ? (
                <img src={logoPreview} alt="Company Logo" className="max-w-full max-h-full object-contain" />
              ) : (
                <ImageIcon className="h-16 w-16 text-gray-400" />
              )}
            </div>

            <div className="flex-1 space-y-4">
              <div>
                <Label htmlFor="logo-upload" className="text-base">Upload Company Logo</Label>
                <p className="text-sm text-gray-500 mb-3">
                  Upload your company logo (PNG, JPG, or SVG). Maximum file size: 5MB. Recommended size: 500x500 pixels.
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => document.getElementById('logo-upload')?.click()}
                    className="border-gray-300"
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Choose File
                  </Button>
                  {logoPreview && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        setLogoPreview(null);
                        setSettings(prev => ({ ...prev, logoUrl: undefined }));
                      }}
                      className="border-red-300 text-red-600 hover:bg-red-50"
                    >
                      Remove Logo
                    </Button>
                  )}
                </div>
                <input
                  id="logo-upload"
                  type="file"
                  accept="image/png,image/jpeg,image/svg+xml"
                  className="hidden"
                  onChange={handleLogoUpload}
                />
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Financial Year */}
      <Card className="p-6 border-l-4 border-l-yellow-500">
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Financial Year</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="fy-start">Financial Year Start</Label>
              <Input
                id="fy-start"
                type="date"
                value={settings.financialYearStart || ''}
                onChange={(e) => handleChange('financialYearStart', e.target.value)}
                className="border-gray-300"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fy-end">Financial Year End</Label>
              <Input
                id="fy-end"
                type="date"
                value={settings.financialYearEnd || ''}
                onChange={(e) => handleChange('financialYearEnd', e.target.value)}
                className="border-gray-300"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Save Button at Bottom */}
      <div className="flex justify-end pt-4">
        <Button
          onClick={handleSave}
          disabled={isSaving}
          size="lg"
          className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-8"
        >
          {isSaving ? (
            <>
              <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              Saving Changes...
            </>
          ) : (
            <>
              <Save className="h-5 w-5 mr-2" />
              Save All Changes
            </>
          )}
        </Button>
      </div>
    </div>
  );
}