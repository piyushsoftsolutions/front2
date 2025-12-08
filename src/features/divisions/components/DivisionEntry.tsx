import type { Division } from "../../../app/types";
import { INDIAN_STATES } from "../../../utils/constants";
import { parseLocalDate, formatLocalDate } from '../../../utils/dateHelpers';
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form@7.55.0";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { Switch } from "../../../components/ui/switch";
import { DatePicker } from "../../../components/ui/date-picker";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select";
import { Autocomplete } from "../../../components/ui/autocomplete";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { toast } from "sonner@2.0.3";
import { Save, ArrowLeft, Building, MapPin, User, Factory } from "lucide-react";
import { useGetDivisionByIdQuery, useCreateDivisionMutation, useUpdateDivisionMutation } from "../api/divisionsApi";
import { useGetCompaniesQuery } from "../../companies/api/companiesApi";
import { useGetCitiesQuery } from "../../cities/api/citiesApi";
import { CityForm } from "../../cities/components/CityForm";
import type { Division } from "../types/divisionTypes";

export function DivisionEntry() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const { data: division, isLoading: isLoadingDivision } = useGetDivisionByIdQuery(id!, { skip: !id });
  const [createDivision, { isLoading: isCreating }] = useCreateDivisionMutation();
  const [updateDivision, { isLoading: isUpdating }] = useUpdateDivisionMutation();
  const { data: companies } = useGetCompaniesQuery();
  const { data: cities = [], isLoading: citiesLoading, refetch: refetchCities } = useGetCitiesQuery();
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const cityOptions = cities
    .filter(c => c.isActive)
    .map(c => ({
      value: c.id,
      label: c.name,
      description: `${c.state} - ${c.pincode || 'N/A'}`,
    }));

  const { control, handleSubmit, formState: { errors: formErrors }, setValue, getValues, watch } = useForm<Division>({
    defaultValues: {
      code: "",
      name: "",
      displayName: "",
      type: "" as Division["type"],
      address: "",
      city: "",
      state: "",
      pincode: "",
      phone: "",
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
      incharge: "",
      isActive: true,
      employeeCount: 0,
      description: "",
      established: "",
    }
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
    if (division) {
      setValue("code", division.code);
      setValue("name", division.name);
      setValue("displayName", division.displayName);
      setValue("type", division.type);
      setValue("address", division.address);
      setValue("city", division.city);
      setValue("state", division.state);
      setValue("pincode", division.pincode);
      setValue("phone", division.phone);
      setValue("officeAddress", division.officeAddress || "");
      setValue("officeCity", division.officeCity || "");
      setValue("officeState", division.officeState || "");
      setValue("officePincode", division.officePincode || "");
      setValue("officePhone", division.officePhone || "");
      setValue("officeEmail", division.officeEmail || "");
      setValue("factoryAddress", division.factoryAddress || "");
      setValue("factoryCity", division.factoryCity || "");
      setValue("factoryState", division.factoryState || "");
      setValue("factoryPincode", division.factoryPincode || "");
      setValue("factoryPhone", division.factoryPhone || "");
      setValue("factoryEmail", division.factoryEmail || "");
      setValue("incharge", division.incharge);
      setValue("isActive", division.isActive);
      setValue("employeeCount", division.employeeCount);
      setValue("description", division.description);
      setValue("established", division.established);
    }
  }, [division, setValue]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!getValues("code").trim()) newErrors.code = "Division code is required";
    if (!getValues("name").trim()) newErrors.name = "Division name is required";
    if (!getValues("displayName").trim()) newErrors.displayName = "Display name is required";
    if (!getValues("type")) newErrors.type = "Division type is required";
    if (!getValues("address").trim()) newErrors.address = "Address is required";
    if (!getValues("city").trim()) newErrors.city = "City is required";
    if (!getValues("state").trim()) newErrors.state = "State is required";
    if (!getValues("pincode").trim()) newErrors.pincode = "Pincode is required";
    if (!getValues("phone").trim()) newErrors.phone = "Phone number is required";
    if (!getValues("incharge").trim()) newErrors.incharge = "Incharge person is required";
    if (!getValues("established")) newErrors.established = "Established date is required";

    // Validate pincode format (6 digits)
    const pincodeRegex = /^\d{6}$/;
    if (getValues("pincode") && !pincodeRegex.test(getValues("pincode"))) {
      newErrors.pincode = "Pincode must be 6 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async (data: Division) => {
    if (!validateForm()) return;

    try {
      if (isEdit && division) {
        await updateDivision({ id: division.id, data }).unwrap();
        toast.success("Division updated successfully");
      } else {
        await createDivision(data).unwrap();
        toast.success("Division created successfully");
      }
      navigate("/masters/divisions");
    } catch (error) {
      toast.error(isEdit ? "Failed to update division" : "Failed to create division");
      console.error("Division form error:", error);
    }
  };

  const handleCancel = () => {
    navigate("/masters/divisions");
  };

  const isLoading = isCreating || isUpdating || isLoadingDivision;

  const divisionTypes = [
    { value: "Head Office", label: "Head Office", icon: "🏢" },
    { value: "Branch Office", label: "Branch Office", icon: "🏪" },
    { value: "Warehouse", label: "Warehouse", icon: "🏭" },
    { value: "Sales Office", label: "Sales Office", icon: "💼" },
    { value: "Factory", label: "Factory", icon: "🏭" },
  ];

  return (
    <div className="p-6 space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
                {isEdit ? "Edit Division" : "Create New Division"}
              </h1>
              <p className="text-sm text-muted-foreground">
                {isEdit
                  ? `Editing division: ${division?.name || ""}`
                  : "Create a new division master record"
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
              {isLoading ? "Saving..." : isEdit ? "Update Division" : "Create Division"}
            </Button>
          </div>
        </div>
        {/* Basic Information */}
        <Card className="traditional-card">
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
                  value={getValues("code")}
                  onChange={(e) => setValue("code", e.target.value.toUpperCase())}
                  placeholder="e.g., DIV001, BR001"
                  className={errors.code ? "border-destructive" : ""}
                />
                {errors.code && <p className="text-sm text-destructive">{errors.code}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Division Name *</Label>
                <Input
                  id="name"
                  value={getValues("name")}
                  onChange={(e) => setValue("name", e.target.value)}
                  placeholder="Enter division name"
                  className={errors.name ? "border-destructive" : ""}
                />
                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="displayName">Display Name *</Label>
                <Input
                  id="displayName"
                  value={getValues("displayName")}
                  onChange={(e) => setValue("displayName", e.target.value)}
                  placeholder="Enter display name"
                  className={errors.displayName ? "border-destructive" : ""}
                />
                {errors.displayName && <p className="text-sm text-destructive">{errors.displayName}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="type">Division Type *</Label>
                <Select value={getValues("type")} onValueChange={(value: Division["type"]) => setValue("type", value)}>
                  <SelectTrigger className={errors.type ? "border-destructive" : ""}>
                    <SelectValue placeholder="Select division type" />
                  </SelectTrigger>
                  <SelectContent>
                    {divisionTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        <span className="flex items-center gap-2">
                          <span>{type.icon}</span>
                          {type.label}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.type && <p className="text-sm text-destructive">{errors.type}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="established">Established Date *</Label>
                <Controller
                  name="established"
                  control={control}
                  render={({ field }) => (
                    <DatePicker
                      restrictToFinancialYear={false}
                      date={parseLocalDate(field.value)}
                      onDateChange={(date) => field.onChange(formatLocalDate(date))}
                    />
                  )}
                />
                {errors.established && <p className="text-sm text-destructive">{errors.established}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={getValues("description")}
                onChange={(e) => setValue("description", e.target.value)}
                placeholder="Enter division description"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Office Address */}
        <Card className="traditional-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building className="h-5 w-5 text-blue-600" />
              Office Address
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="officeAddress">Office Address</Label>
              <Textarea
                id="officeAddress"
                value={getValues("officeAddress")}
                onChange={(e) => setValue("officeAddress", e.target.value)}
                placeholder="Enter office address"
                rows={2}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="officeCity">Office City</Label>
                <Controller
                  name="officeCity"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      value={field.value || ""}
                      onChange={field.onChange}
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
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="officeState">Office State</Label>
                <Select value={getValues("officeState")} onValueChange={(value) => setValue("officeState", value)}>
                  <SelectTrigger>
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
              </div>

              <div className="space-y-2">
                <Label htmlFor="officePincode">Office Pincode</Label>
                <Input
                  id="officePincode"
                  value={getValues("officePincode")}
                  onChange={(e) => setValue("officePincode", e.target.value)}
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
                  value={getValues("officePhone")}
                  onChange={(e) => setValue("officePhone", e.target.value)}
                  placeholder="+91 00000 00000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="officeEmail">Office Email</Label>
                <Input
                  id="officeEmail"
                  type="email"
                  value={getValues("officeEmail")}
                  onChange={(e) => setValue("officeEmail", e.target.value)}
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
                value={getValues("factoryAddress")}
                onChange={(e) => setValue("factoryAddress", e.target.value)}
                placeholder="Enter factory address"
                rows={2}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="factoryCity">Factory City</Label>
                <Controller
                  name="factoryCity"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      value={field.value || ""}
                      onChange={field.onChange}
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
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="factoryState">Factory State</Label>
                <Select value={getValues("factoryState")} onValueChange={(value) => setValue("factoryState", value)}>
                  <SelectTrigger>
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
              </div>

              <div className="space-y-2">
                <Label htmlFor="factoryPincode">Factory Pincode</Label>
                <Input
                  id="factoryPincode"
                  value={getValues("factoryPincode")}
                  onChange={(e) => setValue("factoryPincode", e.target.value)}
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
                  value={getValues("factoryPhone")}
                  onChange={(e) => setValue("factoryPhone", e.target.value)}
                  placeholder="+91 00000 00000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="factoryEmail">Factory Email</Label>
                <Input
                  id="factoryEmail"
                  type="email"
                  value={getValues("factoryEmail")}
                  onChange={(e) => setValue("factoryEmail", e.target.value)}
                  placeholder="factory@company.com"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Management Information */}
        <Card className="traditional-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Management Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="incharge">Division Incharge *</Label>
                <Input
                  id="incharge"
                  value={getValues("incharge")}
                  onChange={(e) => setValue("incharge", e.target.value)}
                  placeholder="Enter incharge person name"
                  className={errors.incharge ? "border-destructive" : ""}
                />
                {errors.incharge && <p className="text-sm text-destructive">{errors.incharge}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="employeeCount">Employee Count</Label>
                <Input
                  id="employeeCount"
                  type="number"
                  value={getValues("employeeCount")}
                  onChange={(e) => setValue("employeeCount", parseInt(e.target.value) || 0)}
                  placeholder="0"
                />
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
                checked={getValues("isActive")}
                onCheckedChange={(checked) => setValue("isActive", checked)}
              />
              <Label htmlFor="isActive">Division is Active</Label>
            </div>
          </CardContent>
        </Card>

      </form>
    </div>
  );
}