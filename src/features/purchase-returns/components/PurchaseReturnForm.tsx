import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form@7.55.0";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { DatePicker } from "../../../components/ui/date-picker";
import { Autocomplete, AutocompleteOption } from "../../../components/ui/autocomplete";
import { TraditionalHeader } from "../../../components/TraditionalHeader";
import { Save, X } from "lucide-react";
import { useGetSuppliersQuery } from "../../suppliers/api/suppliersApi";
import { useGetPurchaseOrdersQuery } from "../../purchase-orders/api/purchaseOrdersApi";
import { SupplierFormComprehensive } from "../../suppliers/components/SupplierFormComprehensive";
import { useNumberingSeries } from "../../../hooks/useNumberingSeries";
import { toast } from "sonner@2.0.3";
import type { PurchaseReturn } from "../types/purchaseReturnTypes";

interface PurchaseReturnFormData {
  returnNumber: string;
  returnDate: Date;
  purchaseOrderId: string;
  supplierId: string;
  supplierName: string;
  reason: string;
  status: "pending" | "approved" | "processed" | "rejected";
  remarks?: string;
}

interface PurchaseReturnFormProps {
  purchaseReturn?: PurchaseReturn | null;
  onSave: (data: PurchaseReturnFormData) => void;
  onCancel: () => void;
}

const statusOptions = [
  { label: "Pending", value: "pending" },
  { label: "Approved", value: "approved" },
  { label: "Processed", value: "processed" },
  { label: "Rejected", value: "rejected" },
];

export function PurchaseReturnForm({
  purchaseReturn,
  onSave,
  onCancel,
}: PurchaseReturnFormProps) {
  const isEdit = Boolean(purchaseReturn);
  const [selectedSeriesId, setSelectedSeriesId] = useState<string | null>(null);
  
  const { data: suppliers = [], isLoading: suppliersLoading, refetch: refetchSuppliers } = useGetSuppliersQuery();
  const { data: purchaseOrders = [], isLoading: purchaseOrdersLoading } = useGetPurchaseOrdersQuery();

  // Fetch numbering series for this module
  const { series, getNextNumber, isLoading: seriesLoading } = useNumberingSeries({
    moduleType: 'purchase-return',
    enabled: !isEdit,
  });

  // Convert to autocomplete options
  const supplierOptions: AutocompleteOption[] = suppliers.map((supplier: any) => ({
    value: supplier.id,
    label: supplier.name,
    description: supplier.code,
  }));

  const purchaseOrderOptions: AutocompleteOption[] = purchaseOrders.map((po: any) => ({
    value: po.id,
    label: po.poNumber,
    description: po.supplierName,
  }));

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<PurchaseReturnFormData>({
    defaultValues: {
      returnNumber: "",
      returnDate: new Date(),
      purchaseOrderId: "",
      supplierId: "",
      supplierName: "",
      reason: "",
      status: "pending",
      remarks: "",
    },
  });

  useEffect(() => {
    if (purchaseReturn) {
      setValue("returnNumber", purchaseReturn.returnNumber);
      setValue("returnDate", new Date(purchaseReturn.returnDate));
      setValue("purchaseOrderId", purchaseReturn.purchaseOrderId || "");
      setValue("supplierId", purchaseReturn.supplierId || "");
      setValue("supplierName", purchaseReturn.supplierName || "");
      setValue("reason", purchaseReturn.reason || "");
      setValue("status", purchaseReturn.status);
      setValue("remarks", purchaseReturn.remarks || "");
    }
  }, [purchaseReturn, setValue]);

  // Auto-select first series if available
  useEffect(() => {
    if (!isEdit && series.length > 0 && !selectedSeriesId) {
      setSelectedSeriesId(series[0].id);
    }
  }, [series, isEdit, selectedSeriesId]);

  // Generate number when series is selected
  useEffect(() => {
    const generateNumber = async () => {
      if (!isEdit && selectedSeriesId) {
        const selectedSeries = series.find(s => s.id === selectedSeriesId);
        if (selectedSeries) {
          if (selectedSeries.type === 'Auto') {
            try {
              const number = await getNextNumber(selectedSeriesId);
              if (number) {
                setValue('returnNumber', number);
              }
            } catch (error: any) {
              console.error('Failed to generate number:', error);
              toast.error('Failed to generate auto number');
            }
          } else {
            setValue('returnNumber', '');
          }
        }
      }
    };
    generateNumber();
  }, [selectedSeriesId, isEdit, series, getNextNumber, setValue]);

  return (
    <div className="space-y-6">
      <TraditionalHeader
        title={isEdit ? 'Edit Purchase Return' : 'New Purchase Return'}
        subtitle={isEdit ? `Return No: ${purchaseReturn?.returnNumber}` : 'Create a purchase return note'}
        actions={
          <div className="flex gap-3">
            <Button variant="outline" onClick={onCancel}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSubmit(onSave)} disabled={isSubmitting}>
              <Save className="h-4 w-4 mr-2" />
              {isEdit ? 'Update' : 'Save'} Return
            </Button>
          </div>
        }
      />

      <form onSubmit={handleSubmit(onSave)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Return Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Book Selection - Only for new returns */}
              {!isEdit && (
                <div className="space-y-2">
                  <Label htmlFor="series" className="flex items-center gap-2">
                    Book / Series *
                    {seriesLoading && <span className="text-xs text-gray-500">(Loading...)</span>}
                  </Label>
                  {series.length > 0 ? (
                    <>
                      <Autocomplete
                        value={selectedSeriesId || ''}
                        onValueChange={(value) => setSelectedSeriesId(value)}
                        options={series.map(s => ({
                          value: s.id,
                          label: `${s.book} - ${s.description}`,
                          description: s.type === 'Auto' ? `Auto (Current: ${s.currentNo})` : 'Manual Entry',
                        }))}
                        placeholder="Select numbering series..."
                        searchPlaceholder="Search series..."
                        emptyText="No series found"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        {series.find(s => s.id === selectedSeriesId)?.type === 'Auto' 
                          ? '✓ Number will be auto-generated'
                          : '✎ Manual entry required'}
                      </p>
                    </>
                  ) : (
                    <>
                      <Input 
                        disabled 
                        placeholder="No numbering series configured"
                        className="bg-gray-50"
                      />
                      <p className="text-xs text-amber-600 mt-1">
                        ⚠ Please configure numbering series in Settings → Numbering Series
                      </p>
                    </>
                  )}
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="returnNumber">
                  Return Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="returnNumber"
                  {...register("returnNumber", {
                    required: "Return number is required",
                  })}
                  placeholder={
                    isEdit 
                      ? "Return number" 
                      : series.find(s => s.id === selectedSeriesId)?.type === 'Manual' 
                        ? "Enter manually" 
                        : series.length > 0 
                          ? "Auto-generated" 
                          : "Enter return number"
                  }
                  readOnly={!isEdit && series.length > 0 && series.find(s => s.id === selectedSeriesId)?.type === 'Auto'}
                  className={
                    !isEdit && series.length > 0 && series.find(s => s.id === selectedSeriesId)?.type === 'Auto'
                      ? "bg-gray-50 cursor-not-allowed"
                      : ""
                  }
                />
                {errors.returnNumber && (
                  <p className="text-sm text-destructive">
                    {errors.returnNumber.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="returnDate">
                  Return Date <span className="text-destructive">*</span>
                </Label>
                <Controller
                  name="returnDate"
                  control={control}
                  rules={{ required: "Return date is required" }}
                  render={({ field }) => (
                    <DatePicker date={field.value} onDateChange={field.onChange} />
                  )}
                />
                {errors.returnDate && (
                  <p className="text-sm text-destructive">
                    {errors.returnDate.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="purchaseOrderId">
                  Purchase Order <span className="text-destructive">*</span>
                </Label>
                <Controller
                  name="purchaseOrderId"
                  control={control}
                  rules={{ required: "Purchase order is required" }}
                  render={({ field }) => (
                    <Autocomplete
                      options={purchaseOrderOptions}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Select purchase order"
                      loading={purchaseOrdersLoading}
                    />
                  )}
                />
                {errors.purchaseOrderId && (
                  <p className="text-sm text-destructive">
                    {errors.purchaseOrderId.message}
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

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="reason">
                  Return Reason <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="reason"
                  {...register("reason", {
                    required: "Return reason is required",
                  })}
                  placeholder="Describe the reason for return..."
                  rows={3}
                />
                {errors.reason && (
                  <p className="text-sm text-destructive">{errors.reason.message}</p>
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
      </form>
    </div>
  );
}