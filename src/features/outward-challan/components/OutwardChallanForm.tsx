import { useEffect, useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form@7.55.0";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { DatePicker } from "../../../components/ui/date-picker";
import { Autocomplete, AutocompleteOption } from "../../../components/ui/autocomplete";
import { Save, X, Package, Plus, Trash2 } from "lucide-react";
import { useGetCustomersQuery } from "../../customers/api/customersApi";
import { useGetSalesOrdersQuery } from "../../sales-orders/api/salesOrdersApi";
import { useGetProductsQuery } from "../../products/api/productsApi";
import { useGetFabricTypesQuery } from "../../garment-production/api/garmentProductionApi";
import { CustomerForm } from "../../customers/components/CustomerForm";
import { useFormNavigation } from "../../../hooks/useModuleShortcuts";
import { useIndustryConfig } from "../../../hooks/useIndustryConfig";
import { toast } from "sonner@2.0.3";
import type { OutwardChallan } from "../types/outwardChallanTypes";

interface SizeBreakdown {
  size: string;
  quantity: number;
}

interface OutwardChallanFormData {
  challanNumber: string;
  challanDate: Date;
  salesOrderId: string;
  customerId: string;
  customerName: string;
  deliveryAddress: string;
  vehicleNumber: string;
  driverName: string;
  driverContact: string;
  status: "pending" | "dispatched" | "in_transit" | "delivered" | "cancelled" | "draft";
  remarks?: string;
  // Garment-specific fields
  styleId?: string;
  styleName?: string;
  fabricId?: string;
  fabricName?: string;
  color?: string;
  sizeBreakdown?: SizeBreakdown[];
  totalPieces?: number;
}

interface OutwardChallanFormProps {
  challan?: OutwardChallan | null;
  onSave: (data: OutwardChallanFormData) => void;
  onCancel: () => void;
}

const statusOptions = [
  { label: "Pending", value: "pending" },
  { label: "Dispatched", value: "dispatched" },
  { label: "In Transit", value: "in_transit" },
  { label: "Delivered", value: "delivered" },
  { label: "Cancelled", value: "cancelled" },
  { label: "Draft", value: "draft" },
];

export function OutwardChallanForm({
  challan,
  onSave,
  onCancel,
}: OutwardChallanFormProps) {
  const { data: customers = [], isLoading: customersLoading, refetch: refetchCustomers } = useGetCustomersQuery();
  const { data: salesOrders = [], isLoading: salesOrdersLoading } = useGetSalesOrdersQuery();
  const { data: products = [], isLoading: productsLoading } = useGetProductsQuery();
  const { data: fabricTypes = [], isLoading: fabricTypesLoading } = useGetFabricTypesQuery();

  // Convert to autocomplete options
  const customerOptions: AutocompleteOption[] = customers.map((customer: any) => ({
    value: customer.id,
    label: customer.name,
    description: customer.code,
  }));

  const salesOrderOptions: AutocompleteOption[] = salesOrders.map((so: any) => ({
    value: so.id,
    label: so.orderNumber,
    description: so.customerName,
  }));

  const productOptions: AutocompleteOption[] = products.map((product: any) => ({
    value: product.id,
    label: product.name,
    description: product.code,
  }));

  const fabricTypeOptions: AutocompleteOption[] = fabricTypes.map((fabricType: any) => ({
    value: fabricType.id,
    label: fabricType.name,
    description: fabricType.code,
  }));

  const isEdit = Boolean(challan);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<OutwardChallanFormData>({
    defaultValues: {
      challanNumber: "",
      challanDate: new Date(),
      salesOrderId: "",
      customerId: "",
      customerName: "",
      deliveryAddress: "",
      vehicleNumber: "",
      driverName: "",
      driverContact: "",
      status: "pending",
      remarks: "",
    },
  });

  useEffect(() => {
    if (challan) {
      setValue("challanNumber", challan.challanNumber);
      setValue("challanDate", new Date(challan.challanDate));
      setValue("salesOrderId", challan.salesOrderId || "");
      setValue("customerId", challan.customerId || "");
      setValue("customerName", challan.customerName || "");
      setValue("status", challan.status);
    }
  }, [challan, setValue]);

  const formRef = useRef<HTMLFormElement>(null);
  useFormNavigation(formRef);

  // Get industry configuration
  const { isGarmentIndustry } = useIndustryConfig();

  const [sizeBreakdown, setSizeBreakdown] = useState<SizeBreakdown[]>([]);

  const handleAddSizeBreakdown = () => {
    setSizeBreakdown([...sizeBreakdown, { size: "", quantity: 0 }]);
  };

  const handleRemoveSizeBreakdown = (index: number) => {
    const newBreakdown = sizeBreakdown.filter((_, i) => i !== index);
    setSizeBreakdown(newBreakdown);
  };

  const handleSizeChange = (index: number, size: string) => {
    const newBreakdown = sizeBreakdown.map((item, i) =>
      i === index ? { ...item, size } : item
    );
    setSizeBreakdown(newBreakdown);
  };

  const handleQuantityChange = (index: number, quantity: number) => {
    const newBreakdown = sizeBreakdown.map((item, i) =>
      i === index ? { ...item, quantity } : item
    );
    setSizeBreakdown(newBreakdown);
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit(onSave)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Challan Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="challanNumber">
                Challan Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="challanNumber"
                {...register("challanNumber", {
                  required: "Challan number is required",
                })}
                placeholder="Enter challan number"
              />
              {errors.challanNumber && (
                <p className="text-sm text-destructive">
                  {errors.challanNumber.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="challanDate">
                Challan Date <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="challanDate"
                control={control}
                rules={{ required: "Challan date is required" }}
                render={({ field }) => (
                  <DatePicker date={field.value} onDateChange={field.onChange} />
                )}
              />
              {errors.challanDate && (
                <p className="text-sm text-destructive">
                  {errors.challanDate.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="salesOrderId">
                Sales Order <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="salesOrderId"
                control={control}
                rules={{ required: "Sales order is required" }}
                render={({ field }) => (
                  <Autocomplete
                    options={salesOrderOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select sales order"
                  />
                )}
              />
              {errors.salesOrderId && (
                <p className="text-sm text-destructive">
                  {errors.salesOrderId.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="customerId">
                Customer <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="customerId"
                control={control}
                rules={{ required: "Customer is required" }}
                render={({ field }) => (
                  <Autocomplete
                    options={customerOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select customer"
                    loading={customersLoading}
                    allowCreate={true}
                    createLabel="Add New Customer"
                    onCreateRender={() => (
                      <CustomerForm
                        onSuccess={() => {
                          refetchCustomers();
                          toast.success("Customer created successfully! Select from dropdown.");
                        }}
                        onCancel={() => {}}
                      />
                    )}
                    error={errors.customerId?.message}
                  />
                )}
              />
              {errors.customerId && (
                <p className="text-sm text-destructive">
                  {errors.customerId.message}
                </p>
              )}
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="deliveryAddress">
                Delivery Address <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="deliveryAddress"
                {...register("deliveryAddress", {
                  required: "Delivery address is required",
                })}
                placeholder="Enter delivery address"
                rows={3}
              />
              {errors.deliveryAddress && (
                <p className="text-sm text-destructive">
                  {errors.deliveryAddress.message}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Transport Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="vehicleNumber">
                Vehicle Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="vehicleNumber"
                {...register("vehicleNumber", {
                  required: "Vehicle number is required",
                })}
                placeholder="e.g., GJ-01-AB-1234"
              />
              {errors.vehicleNumber && (
                <p className="text-sm text-destructive">
                  {errors.vehicleNumber.message}
                </p>
              )}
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
              <Label htmlFor="driverContact">
                Driver Contact <span className="text-destructive">*</span>
              </Label>
              <Input
                id="driverContact"
                {...register("driverContact", {
                  required: "Driver contact is required",
                })}
                placeholder="+91 98765 43210"
              />
              {errors.driverContact && (
                <p className="text-sm text-destructive">
                  {errors.driverContact.message}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Additional Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          </div>

          <div className="space-y-2">
            <Label htmlFor="remarks">Remarks</Label>
            <Textarea
              id="remarks"
              {...register("remarks")}
              placeholder="Any additional remarks..."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {isGarmentIndustry && (
        <Card>
          <CardHeader>
            <CardTitle>Garment Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="styleId">
                  Style <span className="text-destructive">*</span>
                </Label>
                <Controller
                  name="styleId"
                  control={control}
                  rules={{ required: "Style is required" }}
                  render={({ field }) => (
                    <Autocomplete
                      options={productOptions}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Select style"
                      loading={productsLoading}
                    />
                  )}
                />
                {errors.styleId && (
                  <p className="text-sm text-destructive">{errors.styleId.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="fabricId">
                  Fabric Type <span className="text-destructive">*</span>
                </Label>
                <Controller
                  name="fabricId"
                  control={control}
                  rules={{ required: "Fabric type is required" }}
                  render={({ field }) => (
                    <Autocomplete
                      options={fabricTypeOptions}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Select fabric type"
                      loading={fabricTypesLoading}
                    />
                  )}
                />
                {errors.fabricId && (
                  <p className="text-sm text-destructive">{errors.fabricId.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="color">
                  Color <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="color"
                  {...register("color", {
                    required: "Color is required",
                  })}
                  placeholder="Enter color"
                />
                {errors.color && (
                  <p className="text-sm text-destructive">{errors.color.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="sizeBreakdown">Size Breakdown</Label>
              <div className="space-y-2">
                {sizeBreakdown.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input
                      type="text"
                      value={item.size}
                      onChange={(e) => handleSizeChange(index, e.target.value)}
                      placeholder="Size"
                      className="w-20"
                    />
                    <Input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(index, parseInt(e.target.value))}
                      placeholder="Quantity"
                      className="w-20"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleRemoveSizeBreakdown(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleAddSizeBreakdown}
                >
                  <Plus className="h-4 w-4" />
                  Add Size
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="totalPieces">
                Total Pieces <span className="text-destructive">*</span>
              </Label>
              <Input
                id="totalPieces"
                {...register("totalPieces", {
                  required: "Total pieces is required",
                  valueAsNumber: true,
                })}
                placeholder="Enter total pieces"
              />
              {errors.totalPieces && (
                <p className="text-sm text-destructive">{errors.totalPieces.message}</p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          <X className="mr-2 h-4 w-4" />
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          <Save className="mr-2 h-4 w-4" />
          {isSubmitting
            ? "Saving..."
            : isEdit
            ? "Update Challan"
            : "Save Challan"}
        </Button>
      </div>
    </form>
  );
}