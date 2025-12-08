import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form@7.55.0";
import { Button } from "../../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { DatePicker } from "../../../components/ui/date-picker";
import { Autocomplete } from "../../../components/ui/autocomplete";
import { TraditionalHeader } from "../../../components/TraditionalHeader";
import { Save, X } from "lucide-react";
import type { VehicleIn } from "../types/vehicleInTypes";

interface VehicleInFormData {
  entryNumber: string;
  entryDate: Date;
  entryTime: string;
  vehicleNumber: string;
  driverName: string;
  driverPhone: string;
  transportCompany: string;
  purpose: string;
  expectedMaterial?: string;
  supplierName?: string;
  poNumber?: string;
  gatePassNumber?: string;
  securityRemarks?: string;
  status: string;
}

interface VehicleInFormProps {
  vehicleIn?: VehicleIn | null;
  onSave: (data: VehicleInFormData) => void;
  onCancel: () => void;
}

const purposeOptions = [
  { label: "Material Delivery", value: "material_delivery" },
  { label: "Material Return", value: "material_return" },
  { label: "Sample", value: "sample" },
  { label: "Other", value: "other" },
];

const statusOptions = [
  { label: "Pending", value: "pending" },
  { label: "In Premises", value: "in_premises" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
];

export function VehicleInForm({
  vehicleIn,
  onSave,
  onCancel,
}: VehicleInFormProps) {
  const isEdit = Boolean(vehicleIn);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<VehicleInFormData>({
    defaultValues: {
      entryNumber: "",
      entryDate: new Date(),
      entryTime: new Date().toTimeString().slice(0, 5),
      vehicleNumber: "",
      driverName: "",
      driverPhone: "",
      transportCompany: "",
      purpose: "material_delivery",
      expectedMaterial: "",
      supplierName: "",
      poNumber: "",
      gatePassNumber: "",
      securityRemarks: "",
      status: "pending",
    },
  });

  useEffect(() => {
    if (vehicleIn) {
      setValue("entryNumber", vehicleIn.entryNumber);
      setValue("entryDate", new Date(vehicleIn.entryDate));
      setValue("entryTime", vehicleIn.entryTime || "");
      setValue("vehicleNumber", vehicleIn.vehicleNumber);
      setValue("driverName", vehicleIn.driverName);
      setValue("driverPhone", vehicleIn.driverPhone || "");
      setValue("transportCompany", vehicleIn.transportCompany || "");
      setValue("purpose", vehicleIn.purpose);
      setValue("expectedMaterial", vehicleIn.expectedMaterial || "");
      setValue("supplierName", vehicleIn.supplierName || "");
      setValue("poNumber", vehicleIn.poNumber || "");
      setValue("gatePassNumber", vehicleIn.gatePassNumber || "");
      setValue("securityRemarks", vehicleIn.securityRemarks || "");
      setValue("status", vehicleIn.status);
    }
  }, [vehicleIn, setValue]);

  return (
    <div className="space-y-6">
      <TraditionalHeader
        title={isEdit ? 'Edit Vehicle In Entry' : 'New Vehicle In Entry'}
        subtitle={isEdit ? `Entry No: ${vehicleIn?.entryNumber}` : 'Record vehicle gate entry details'}
        actions={
          <div className="flex gap-3">
            <Button variant="outline" onClick={onCancel}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSubmit(onSave)} disabled={isSubmitting}>
              <Save className="h-4 w-4 mr-2" />
              {isEdit ? 'Update' : 'Save'} Entry
            </Button>
          </div>
        }
      />

      <form onSubmit={handleSubmit(onSave)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Entry Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="entryNumber">
                  Entry Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="entryNumber"
                  {...register("entryNumber", {
                    required: "Entry number is required",
                  })}
                  placeholder="VIN-001"
                />
                {errors.entryNumber && (
                  <p className="text-sm text-destructive">
                    {errors.entryNumber.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="entryDate">
                  Entry Date <span className="text-destructive">*</span>
                </Label>
                <Controller
                  name="entryDate"
                  control={control}
                  rules={{ required: "Entry date is required" }}
                  render={({ field }) => (
                    <DatePicker date={field.value} onDateChange={field.onChange} />
                  )}
                />
                {errors.entryDate && (
                  <p className="text-sm text-destructive">
                    {errors.entryDate.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="entryTime">
                  Entry Time <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="entryTime"
                  type="time"
                  {...register("entryTime", {
                    required: "Entry time is required",
                  })}
                />
                {errors.entryTime && (
                  <p className="text-sm text-destructive">
                    {errors.entryTime.message}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Vehicle & Driver Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="vehicleNumber">
                  Vehicle Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="vehicleNumber"
                  {...register("vehicleNumber", {
                    required: "Vehicle number is required",
                  })}
                  placeholder="GJ-01-AB-1234"
                />
                {errors.vehicleNumber && (
                  <p className="text-sm text-destructive">
                    {errors.vehicleNumber.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="transportCompany">Transport Company</Label>
                <Input
                  id="transportCompany"
                  {...register("transportCompany")}
                  placeholder="Enter transport company"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="driverName">
                  Driver Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="driverName"
                  {...register("driverName", {
                    required: "Driver name is required",
                  })}
                  placeholder="Enter driver name"
                />
                {errors.driverName && (
                  <p className="text-sm text-destructive">
                    {errors.driverName.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="driverPhone">Driver Phone</Label>
                <Input
                  id="driverPhone"
                  {...register("driverPhone")}
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Purpose & Material Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="purpose">
                  Purpose <span className="text-destructive">*</span>
                </Label>
                <Controller
                  name="purpose"
                  control={control}
                  rules={{ required: "Purpose is required" }}
                  render={({ field }) => (
                    <Autocomplete
                      options={purposeOptions}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Select purpose"
                    />
                  )}
                />
                {errors.purpose && (
                  <p className="text-sm text-destructive">{errors.purpose.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">
                  Status <span className="text-destructive">*</span>
                </Label>
                <Controller
                  name="status"
                  control={control}
                  rules={{ required: "Status is required" }}
                  render={({ field }) => (
                    <Autocomplete
                      options={statusOptions}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Select status"
                    />
                  )}
                />
                {errors.status && (
                  <p className="text-sm text-destructive">{errors.status.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="supplierName">Supplier Name</Label>
                <Input
                  id="supplierName"
                  {...register("supplierName")}
                  placeholder="Enter supplier name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="poNumber">PO Number</Label>
                <Input
                  id="poNumber"
                  {...register("poNumber")}
                  placeholder="Enter PO number"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gatePassNumber">Gate Pass Number</Label>
                <Input
                  id="gatePassNumber"
                  {...register("gatePassNumber")}
                  placeholder="Enter gate pass number"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="expectedMaterial">Expected Material</Label>
                <Textarea
                  id="expectedMaterial"
                  {...register("expectedMaterial")}
                  placeholder="Describe expected material..."
                  rows={2}
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="securityRemarks">Security Remarks</Label>
                <Textarea
                  id="securityRemarks"
                  {...register("securityRemarks")}
                  placeholder="Any security observations or remarks..."
                  rows={3}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}