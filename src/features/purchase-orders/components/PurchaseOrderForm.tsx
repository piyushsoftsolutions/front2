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
import { SupplierFormComprehensive } from "../../suppliers/components/SupplierFormComprehensive";
import { toast } from "sonner@2.0.3";
import type { PurchaseOrder } from "../types/purchaseOrderTypes";

interface PurchaseOrderFormData {
  poNumber: string;
  orderDate: Date;
  supplierId: string;
  supplierName: string;
  expectedDate: Date;
  paymentTerms: string;
  shippingAddress: string;
  status: "pending" | "approved" | "sent" | "received" | "partial" | "rejected" | "draft";
  remarks?: string;
}

interface PurchaseOrderFormProps {
  purchaseOrder?: PurchaseOrder | null;
  onSave: (data: PurchaseOrderFormData) => void;
  onCancel: () => void;
}

const paymentTermsOptions = [
  { label: "Net 15", value: "net_15" },
  { label: "Net 30", value: "net_30" },
  { label: "Net 45", value: "net_45" },
  { label: "Net 60", value: "net_60" },
  { label: "Due on Receipt", value: "due_on_receipt" },
  { label: "Advance Payment", value: "advance_payment" },
];

const statusOptions = [
  { label: "Pending", value: "pending" },
  { label: "Approved", value: "approved" },
  { label: "Sent", value: "sent" },
  { label: "Received", value: "received" },
  { label: "Partial", value: "partial" },
  { label: "Rejected", value: "rejected" },
  { label: "Draft", value: "draft" },
];

export function PurchaseOrderForm({
  purchaseOrder,
  onSave,
  onCancel,
}: PurchaseOrderFormProps) {
  const isEdit = Boolean(purchaseOrder);
  const { data: suppliers = [], isLoading: suppliersLoading, refetch: refetchSuppliers } = useGetSuppliersQuery();

  // Convert suppliers to autocomplete options
  const supplierOptions: AutocompleteOption[] = suppliers.map((supplier: any) => ({
    value: supplier.id,
    label: supplier.name,
    description: supplier.code,
  }));

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<PurchaseOrderFormData>({
    defaultValues: {
      poNumber: "",
      orderDate: new Date(),
      supplierId: "",
      supplierName: "",
      expectedDate: new Date(),
      paymentTerms: "net_30",
      shippingAddress: "",
      status: "pending",
      remarks: "",
    },
  });

  useEffect(() => {
    if (purchaseOrder) {
      setValue("poNumber", purchaseOrder.poNumber);
      setValue("orderDate", new Date(purchaseOrder.orderDate));
      setValue("supplierId", purchaseOrder.supplierId || "");
      setValue("supplierName", purchaseOrder.supplierName || "");
      if (purchaseOrder.expectedDate) {
        setValue("expectedDate", new Date(purchaseOrder.expectedDate));
      }
      setValue("paymentTerms", purchaseOrder.paymentTerms || "net_30");
      setValue("status", purchaseOrder.status);
    }
  }, [purchaseOrder, setValue]);

  return (
    <form onSubmit={handleSubmit(onSave)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Order Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="poNumber">
                PO Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="poNumber"
                {...register("poNumber", {
                  required: "PO number is required",
                })}
                placeholder="Enter PO number"
              />
              {errors.poNumber && (
                <p className="text-sm text-destructive">{errors.poNumber.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="orderDate">
                Order Date <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="orderDate"
                control={control}
                rules={{ required: "Order date is required" }}
                render={({ field }) => (
                  <DatePicker date={field.value} onDateChange={field.onChange} />
                )}
              />
              {errors.orderDate && (
                <p className="text-sm text-destructive">{errors.orderDate.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="expectedDate">
                Expected Delivery Date <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="expectedDate"
                control={control}
                rules={{ required: "Expected delivery date is required" }}
                render={({ field }) => (
                  <DatePicker date={field.value} onDateChange={field.onChange} />
                )}
              />
              {errors.expectedDate && (
                <p className="text-sm text-destructive">
                  {errors.expectedDate.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="paymentTerms">
                Payment Terms <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="paymentTerms"
                control={control}
                rules={{ required: "Payment terms are required" }}
                render={({ field }) => (
                  <Autocomplete
                    options={paymentTermsOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select payment terms"
                  />
                )}
              />
              {errors.paymentTerms && (
                <p className="text-sm text-destructive">
                  {errors.paymentTerms.message}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Supplier Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2">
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

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="shippingAddress">
                Shipping Address <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="shippingAddress"
                {...register("shippingAddress", {
                  required: "Shipping address is required",
                })}
                placeholder="Enter shipping address"
                rows={3}
              />
              {errors.shippingAddress && (
                <p className="text-sm text-destructive">
                  {errors.shippingAddress.message}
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
              placeholder="Enter any additional notes"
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
            ? "Update Order"
            : "Save Order"}
        </Button>
      </div>
    </form>
  );
}