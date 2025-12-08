import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form@7.55.0";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { DatePicker } from "../../../components/ui/date-picker";
import { Autocomplete, AutocompleteOption } from "../../../components/ui/autocomplete";
import { Save, X } from "lucide-react";
import { useGetSuppliersQuery } from "../../suppliers/api/suppliersApi";
import { useGetPurchaseOrdersQuery } from "../../purchase-orders/api/purchaseOrdersApi";
import { SupplierFormComprehensive } from "../../suppliers/components/SupplierFormComprehensive";
import { toast } from "sonner@2.0.3";
import type { MaterialReceipt } from "../types/materialReceiptTypes";

interface MaterialReceiptFormData {
  mrnNumber: string;
  receiptDate: Date;
  poNumber: string;
  supplierId: string;
  supplierName: string;
  invoiceNumber: string;
  invoiceDate: Date;
  vehicleNumber: string;
  driverName: string;
  warehouseLocation: string;
  receivedBy: string;
  status: string;
  remarks?: string;
}

interface MaterialReceiptFormProps {
  materialReceipt?: MaterialReceipt | null;
  onSave: (data: MaterialReceiptFormData) => void;
  onCancel: () => void;
}

const statusOptions = [
  { label: "Draft", value: "draft" },
  { label: "Pending QC", value: "pending_qc" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
];

const warehouseOptions = [
  { label: "Main Warehouse", value: "main" },
  { label: "Warehouse A", value: "warehouse_a" },
  { label: "Warehouse B", value: "warehouse_b" },
];

export function MaterialReceiptForm({
  materialReceipt,
  onSave,
  onCancel,
}: MaterialReceiptFormProps) {
  const { data: suppliers = [], isLoading: suppliersLoading, refetch: refetchSuppliers } = useGetSuppliersQuery();
  const { data: purchaseOrders = [], isLoading: purchaseOrdersLoading } = useGetPurchaseOrdersQuery();

  // Convert to autocomplete options
  const supplierOptions: AutocompleteOption[] = suppliers.map((supplier: any) => ({
    value: supplier.id,
    label: supplier.name,
    description: supplier.code,
  }));

  const purchaseOrderOptions: AutocompleteOption[] = purchaseOrders.map((po: any) => ({
    value: po.poNumber,
    label: po.poNumber,
    description: po.supplierName,
  }));

  const isEdit = Boolean(materialReceipt);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<MaterialReceiptFormData>({
    defaultValues: {
      mrnNumber: "",
      receiptDate: new Date(),
      poNumber: "",
      supplierId: "",
      supplierName: "",
      invoiceNumber: "",
      invoiceDate: new Date(),
      vehicleNumber: "",
      driverName: "",
      warehouseLocation: "",
      receivedBy: "",
      status: "draft",
      remarks: "",
    },
  });

  useEffect(() => {
    if (materialReceipt) {
      setValue("mrnNumber", materialReceipt.mrnNumber);
      setValue("receiptDate", new Date(materialReceipt.receiptDate));
      setValue("poNumber", materialReceipt.poNumber || "");
      setValue("supplierId", materialReceipt.supplierId || "");
      setValue("supplierName", materialReceipt.supplierName || "");
      setValue("invoiceNumber", materialReceipt.invoiceNumber || "");
      setValue("invoiceDate", new Date(materialReceipt.invoiceDate || new Date()));
      setValue("vehicleNumber", materialReceipt.vehicleNumber || "");
      setValue("driverName", materialReceipt.driverName || "");
      setValue("warehouseLocation", materialReceipt.warehouseLocation || "");
      setValue("receivedBy", materialReceipt.receivedBy || "");
      setValue("status", materialReceipt.status);
      setValue("remarks", materialReceipt.remarks || "");
    }
  }, [materialReceipt, setValue]);

  return (
    <form onSubmit={handleSubmit(onSave)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Receipt Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="mrnNumber">
                MRN Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="mrnNumber"
                {...register("mrnNumber", {
                  required: "MRN number is required",
                })}
                placeholder="Enter MRN number"
              />
              {errors.mrnNumber && (
                <p className="text-sm text-destructive">
                  {errors.mrnNumber.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="receiptDate">
                Receipt Date <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="receiptDate"
                control={control}
                rules={{ required: "Receipt date is required" }}
                render={({ field }) => (
                  <DatePicker date={field.value} onDateChange={field.onChange} />
                )}
              />
              {errors.receiptDate && (
                <p className="text-sm text-destructive">
                  {errors.receiptDate.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="poNumber">
                Purchase Order <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="poNumber"
                control={control}
                rules={{ required: "Purchase order is required" }}
                render={({ field }) => (
                  <Autocomplete
                    options={purchaseOrderOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select PO"
                  />
                )}
              />
              {errors.poNumber && (
                <p className="text-sm text-destructive">
                  {errors.poNumber.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="supplierId">
                Supplier <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="supplierId"
                control={control}
                rules={{ required: "Supplier is required" }}
                render={({ field }) => (
                  <Autocomplete
                    options={supplierOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select supplier"
                    loading={suppliersLoading}
                    allowCreate={true}
                    createLabel="Add New Supplier"
                    onCreateRender={() => (
                      <SupplierFormComprehensive
                        onSuccess={() => {
                          refetchSuppliers();
                          toast.success("Supplier created successfully! Select from dropdown.");
                        }}
                        onCancel={() => {}}
                        isModal={true}
                        mode="create"
                      />
                    )}
                    error={errors.supplierId?.message}
                  />
                )}
              />
              {errors.supplierId && (
                <p className="text-sm text-destructive">
                  {errors.supplierId.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="invoiceNumber">
                Invoice Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="invoiceNumber"
                {...register("invoiceNumber", {
                  required: "Invoice number is required",
                })}
                placeholder="Enter invoice number"
              />
              {errors.invoiceNumber && (
                <p className="text-sm text-destructive">
                  {errors.invoiceNumber.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="invoiceDate">
                Invoice Date <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="invoiceDate"
                control={control}
                rules={{ required: "Invoice date is required" }}
                render={({ field }) => (
                  <DatePicker date={field.value} onDateChange={field.onChange} />
                )}
              />
              {errors.invoiceDate && (
                <p className="text-sm text-destructive">
                  {errors.invoiceDate.message}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Delivery Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="vehicleNumber">Vehicle Number</Label>
              <Input
                id="vehicleNumber"
                {...register("vehicleNumber")}
                placeholder="GJ-01-AB-1234"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="driverName">Driver Name</Label>
              <Input
                id="driverName"
                {...register("driverName")}
                placeholder="Enter driver name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="warehouseLocation">
                Warehouse Location <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="warehouseLocation"
                control={control}
                rules={{ required: "Warehouse location is required" }}
                render={({ field }) => (
                  <Autocomplete
                    options={warehouseOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select warehouse"
                  />
                )}
              />
              {errors.warehouseLocation && (
                <p className="text-sm text-destructive">
                  {errors.warehouseLocation.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="receivedBy">
                Received By <span className="text-destructive">*</span>
              </Label>
              <Input
                id="receivedBy"
                {...register("receivedBy", {
                  required: "Received by is required",
                })}
                placeholder="Enter receiver name"
              />
              {errors.receivedBy && (
                <p className="text-sm text-destructive">
                  {errors.receivedBy.message}
                </p>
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
            ? "Update Receipt"
            : "Save Receipt"}
        </Button>
      </div>
    </form>
  );
}