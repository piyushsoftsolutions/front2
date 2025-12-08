import { CityForm } from '../../cities/components/CityForm';
import { INDIAN_STATES } from '../../../utils/constants';
import { parseLocalDate, formatLocalDate } from '../../../utils/dateHelpers';
import { getAvailableIndustries, type IndustryType } from '../../../config/industry-templates';
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { DatePicker } from "../../../components/ui/date-picker";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select";
import { Autocomplete } from "../../../components/ui/autocomplete";
import { Textarea } from "../../../components/ui/textarea";
import { Switch } from "../../../components/ui/switch";
import { ArrowLeft, Building2, MapPin, FileText, IndianRupee, Save, Factory } from "lucide-react";
import { useGetCompanyByIdQuery, useCreateCompanyMutation, useUpdateCompanyMutation } from "../api/companiesApi";
import { useGetCitiesQuery } from "../../cities/api/citiesApi";
import { toast } from "sonner@2.0.3";

interface Company {
  id: string;
  code: string;
  name: string;
  displayName: string;
  type: "Manufacturing" | "Trading" | "Service" | "Retail";
  industryType?: IndustryType;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email: string;
  officeAddress?: string;
  officeCity?: string;
  officeState?: string;
  officePincode?: string;
  officePhone?: string;
  officeEmail?: string;
  factoryAddress?: string;
  factoryCity?: string;
  factoryState?: string;
  factoryPincode?: string;
  factoryPhone?: string;
  factoryEmail?: string;
  gstNumber: string;
  panNumber: string;
  incorporationDate: string;
  financialYear: string;
  baseCurrency: string;
  isActive: boolean;
  employeeCount: number;
  lastAccessed?: string;
  description: string;
}

export function CompanyEntry() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const { data: company, isLoading: isLoadingCompany } = useGetCompanyByIdQuery(id!, { skip: !id });
  const [createCompany, { isLoading: isCreating }] = useCreateCompanyMutation();
  const [updateCompany, { isLoading: isUpdating }] = useUpdateCompanyMutation();
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    displayName: "",
    type: "" as Company["type"],
    industryType: undefined as IndustryType | undefined,
    address: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
    email: "",
    officeAddress: "",
    officeCity: "",
    officeState: "",
    officePincode: "",
    officePhone: "",
    officeEmail: "",
    factoryAddress: "",
    factoryCity: "",
    factoryState: "",
    factoryPincode: "",
    factoryPhone: "",
    factoryEmail: "",
    gstNumber: "",
    panNumber: "",
    incorporationDate: "",
    financialYear: "2024-25",
    baseCurrency: "INR",
    isActive: true,
    employeeCount: 0,
    description: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (company) {
      setFormData({
        code: company.code,
        name: company.name,
        displayName: company.displayName,
        type: company.type,
        industryType: company.industryType,
        address: company.address,
        city: company.city,
        state: company.state,
        pincode: company.pincode,
        phone: company.phone,
        email: company.email,
        officeAddress: company.officeAddress || "",
        officeCity: company.officeCity || "",
        officeState: company.officeState || "",
        officePincode: company.officePincode || "",
        officePhone: company.officePhone || "",
        officeEmail: company.officeEmail || "",
        factoryAddress: company.factoryAddress || "",
        factoryCity: company.factoryCity || "",
        factoryState: company.factoryState || "",
        factoryPincode: company.factoryPincode || "",
        factoryPhone: company.factoryPhone || "",
        factoryEmail: company.factoryEmail || "",
        gstNumber: company.gstNumber,
        panNumber: company.panNumber,
        incorporationDate: company.incorporationDate,
        financialYear: company.financialYear,
        baseCurrency: company.baseCurrency,
        isActive: company.isActive,
        employeeCount: company.employeeCount,
        description: company.description,
      });
    }
  }, [company]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.code.trim()) newErrors.code = "Company code is required";
    if (!formData.name.trim()) newErrors.name = "Company name is required";
    if (!formData.displayName.trim()) newErrors.displayName = "Display name is required";
    if (!formData.type) newErrors.type = "Company type is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (!formData.pincode.trim()) newErrors.pincode = "Pincode is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.incorporationDate) newErrors.incorporationDate = "Incorporation date is required";

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Validate pincode format (6 digits)
    const pincodeRegex = /^\d{6}$/;
    if (formData.pincode && !pincodeRegex.test(formData.pincode)) {
      newErrors.pincode = "Pincode must be 6 digits";
    }

    // Validate GST number format (if provided)
    if (formData.gstNumber) {
      const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
      if (!gstRegex.test(formData.gstNumber)) {
        newErrors.gstNumber = "Please enter a valid GST number";
      }
    }

    // Validate PAN number format (if provided)
    if (formData.panNumber) {
      const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
      if (!panRegex.test(formData.panNumber)) {
        newErrors.panNumber = "Please enter a valid PAN number";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      if (isEdit && company) {
        await updateCompany({ id: company.id, data: formData }).unwrap();
        toast.success("Company updated successfully");
      } else {
        await createCompany(formData).unwrap();
        toast.success("Company created successfully");
      }
      navigate("/masters/companies");
    } catch (error) {
      toast.error(isEdit ? "Failed to update company" : "Failed to create company");
      console.error("Company form error:", error);
    }
  };

  const handleCancel = () => {
    navigate("/masters/companies");
  };

  const isLoading = isCreating || isUpdating || isLoadingCompany;

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const companyTypes = [
    { value: "Manufacturing", label: "Manufacturing" },
    { value: "Trading", label: "Trading" },
    { value: "Service", label: "Service" },
    { value: "Retail", label: "Retail" },
  ];

  const currencies = [
    { value: "INR", label: "Indian Rupee (₹)" },
    { value: "USD", label: "US Dollar ($)" },
    { value: "EUR", label: "Euro (€)" },
    { value: "GBP", label: "British Pound (£)" },
  ];

  const financialYears = [
    { value: "2023-24", label: "2023-24" },
    { value: "2024-25", label: "2024-25" },
    { value: "2025-26", label: "2025-26" },
  ];

  const indianStates = INDIAN_STATES;

  const { data: cities, isLoading: isLoadingCities } = useGetCitiesQuery();

  return (
    <div className="p-6 space-y-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Header with Back Navigation and Action Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleCancel}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1>
                {isEdit ? "Edit Company" : "Create New Company"}
              </h1>
              <p className="text-sm text-muted-foreground">
                {isEdit
                  ? `Editing company: ${company?.name || ""}`
                  : "Create a new company master record"
                }
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
            >
              <Save className="mr-2 h-4 w-4" />
              {isLoading ? "Saving..." : isEdit ? "Update Company" : "Create Company"}
            </Button>
          </div>
        </div>
        {/* Basic Information */}
        <Card className="traditional-card">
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
                  value={formData.code}
                  onChange={(e) => handleInputChange("code", e.target.value.toUpperCase())}
                  placeholder="e.g., COMP001"
                  className={errors.code ? "border-destructive" : ""}
                />
                {errors.code && <p className="text-sm text-destructive">{errors.code}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Company Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="Enter company name"
                  className={errors.name ? "border-destructive" : ""}
                />
                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="displayName">Display Name *</Label>
                <Input
                  id="displayName"
                  value={formData.displayName}
                  onChange={(e) => handleInputChange("displayName", e.target.value)}
                  placeholder="Enter display name"
                  className={errors.displayName ? "border-destructive" : ""}
                />
                {errors.displayName && <p className="text-sm text-destructive">{errors.displayName}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="type">Company Type *</Label>
                <Select value={formData.type} onValueChange={(value: Company["type"]) => handleInputChange("type", value)}>
                  <SelectTrigger className={errors.type ? "border-destructive" : ""}>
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
                {errors.type && <p className="text-sm text-destructive">{errors.type}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="employeeCount">Employee Count</Label>
                <Input
                  id="employeeCount"
                  type="number"
                  value={formData.employeeCount}
                  onChange={(e) => handleInputChange("employeeCount", parseInt(e.target.value) || 0)}
                  placeholder="0"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                placeholder="Enter company description"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Industry Configuration */}
        <Card className="traditional-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Factory className="h-5 w-5 text-primary" />
              Industry Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="industryType">Industry Type</Label>
              <Select 
                value={formData.industryType || 'trading'} 
                onValueChange={(value: IndustryType) => handleInputChange("industryType", value)}
              >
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
              <p className="text-xs text-muted-foreground">
                Select the industry type to customize terminology, features, and reports specific to your business
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Office Address */}
        <Card className="traditional-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-blue-600" />
              Office Address
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="officeAddress">Office Address</Label>
              <Textarea
                id="officeAddress"
                value={formData.officeAddress}
                onChange={(e) => handleInputChange("officeAddress", e.target.value)}
                placeholder="Enter office address"
                rows={2}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="officeCity">Office City</Label>
                <Autocomplete
                  id="officeCity"
                  value={formData.officeCity}
                  onChange={(value) => handleInputChange("officeCity", value)}
                  placeholder="Select city"
                  options={cities?.filter(c => c.isActive).map(city => ({
                    value: city.id,
                    label: city.name,
                    description: `${city.state} - ${city.pincode || 'N/A'}`
                  })) || []}
                  loading={isLoadingCities}
                  allowCreate={true}
                  createLabel="+ Create New City"
                  onCreateRender={() => (
                    <CityForm
                      onSuccess={() => {
                        toast.success("City created successfully! Please select it from the dropdown.");
                      }}
                      onCancel={() => {}}
                      isModal={true}
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="officeState">Office State</Label>
                <Select value={formData.officeState} onValueChange={(value) => handleInputChange("officeState", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent>
                    {indianStates.map((state) => (
                      <SelectItem key={state} value={state}>
                        {state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="officePincode">Office Pincode</Label>
                <Input
                  id="officePincode"
                  value={formData.officePincode}
                  onChange={(e) => handleInputChange("officePincode", e.target.value)}
                  placeholder="000000"
                  maxLength={6}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="officePhone">Office Phone</Label>
                <Input
                  id="officePhone"
                  value={formData.officePhone}
                  onChange={(e) => handleInputChange("officePhone", e.target.value)}
                  placeholder="+91 00000 00000"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="officeEmail">Office Email</Label>
                <Input
                  id="officeEmail"
                  type="email"
                  value={formData.officeEmail}
                  onChange={(e) => handleInputChange("officeEmail", e.target.value)}
                  placeholder="office@company.com"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Factory Address */}
        <Card className="traditional-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Factory className="h-5 w-5 text-green-600" />
              Factory Address
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="factoryAddress">Factory Address</Label>
              <Textarea
                id="factoryAddress"
                value={formData.factoryAddress}
                onChange={(e) => handleInputChange("factoryAddress", e.target.value)}
                placeholder="Enter factory address"
                rows={2}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="factoryCity">Factory City</Label>
                <Autocomplete
                  id="factoryCity"
                  value={formData.factoryCity}
                  onChange={(value) => handleInputChange("factoryCity", value)}
                  placeholder="Select city"
                  options={cities?.filter(c => c.isActive).map(city => ({
                    value: city.id,
                    label: city.name,
                    description: `${city.state} - ${city.pincode || 'N/A'}`
                  })) || []}
                  loading={isLoadingCities}
                  allowCreate={true}
                  createLabel="+ Create New City"
                  onCreateRender={() => (
                    <CityForm
                      onSuccess={() => {
                        toast.success("City created successfully! Please select it from the dropdown.");
                      }}
                      onCancel={() => {}}
                      isModal={true}
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="factoryState">Factory State</Label>
                <Select value={formData.factoryState} onValueChange={(value) => handleInputChange("factoryState", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent>
                    {indianStates.map((state) => (
                      <SelectItem key={state} value={state}>
                        {state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="factoryPincode">Factory Pincode</Label>
                <Input
                  id="factoryPincode"
                  value={formData.factoryPincode}
                  onChange={(e) => handleInputChange("factoryPincode", e.target.value)}
                  placeholder="000000"
                  maxLength={6}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="factoryPhone">Factory Phone</Label>
                <Input
                  id="factoryPhone"
                  value={formData.factoryPhone}
                  onChange={(e) => handleInputChange("factoryPhone", e.target.value)}
                  placeholder="+91 00000 00000"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="factoryEmail">Factory Email</Label>
                <Input
                  id="factoryEmail"
                  type="email"
                  value={formData.factoryEmail}
                  onChange={(e) => handleInputChange("factoryEmail", e.target.value)}
                  placeholder="factory@company.com"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Regulatory Information */}
        <Card className="traditional-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Regulatory Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="gstNumber">GST Number</Label>
                <Input
                  id="gstNumber"
                  value={formData.gstNumber}
                  onChange={(e) => handleInputChange("gstNumber", e.target.value.toUpperCase())}
                  placeholder="00XXXXX0000X0X0"
                  maxLength={15}
                  className={errors.gstNumber ? "border-destructive" : ""}
                />
                {errors.gstNumber && <p className="text-sm text-destructive">{errors.gstNumber}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="panNumber">PAN Number</Label>
                <Input
                  id="panNumber"
                  value={formData.panNumber}
                  onChange={(e) => handleInputChange("panNumber", e.target.value.toUpperCase())}
                  placeholder="XXXXX0000X"
                  maxLength={10}
                  className={errors.panNumber ? "border-destructive" : ""}
                />
                {errors.panNumber && <p className="text-sm text-destructive">{errors.panNumber}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="incorporationDate">Incorporation Date *</Label>
              <DatePicker
                restrictToFinancialYear={false}
                date={parseLocalDate(formData.incorporationDate)}
                onDateChange={(date) => handleInputChange("incorporationDate", formatLocalDate(date))}
              />
              {errors.incorporationDate && <p className="text-sm text-destructive">{errors.incorporationDate}</p>}
            </div>
          </CardContent>
        </Card>

        {/* Financial Settings */}
        <Card className="traditional-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IndianRupee className="h-5 w-5 text-primary" />
              Financial Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="financialYear">Financial Year</Label>
                <Select value={formData.financialYear} onValueChange={(value) => handleInputChange("financialYear", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select financial year" />
                  </SelectTrigger>
                  <SelectContent>
                    {financialYears.map((fy) => (
                      <SelectItem key={fy.value} value={fy.value}>
                        {fy.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="baseCurrency">Base Currency</Label>
                <Select value={formData.baseCurrency} onValueChange={(value) => handleInputChange("baseCurrency", value)}>
                  <SelectTrigger>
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
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Status */}
        <Card className="traditional-card">
          <CardHeader>
            <CardTitle>Status Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <Switch
                id="isActive"
                checked={formData.isActive}
                onCheckedChange={(checked) => handleInputChange("isActive", checked)}
              />
              <Label htmlFor="isActive">Company is Active</Label>
            </div>
          </CardContent>
        </Card>

      </form>
    </div>
  );
}