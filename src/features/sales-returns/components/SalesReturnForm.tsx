import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form@7.55.0";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { Autocomplete } from "../../../components/ui/autocomplete";
import { DatePicker } from "../../../components/ui/date-picker";
import { Separator } from "../../../components/ui/separator";
import { EnhancedLineItems, EnhancedLineItem } from "../../../components/EnhancedLineItems";
import { getLineItemsConfig } from "../../../utils/lineItemsConfig";
import { useNumberingSeries } from "../../../hooks/useNumberingSeries";
import { toast } from "sonner@2.0.3";
import { useGetCustomersOptionsQuery } from "../../customers/api/customersApi";
import { useGetProductsOptionsQuery } from "../../products/api/productsApi";
import { useGetInvoicesOptionsQuery } from "../../invoices/api/invoicesApi";
import { CustomerForm } from "../../customers/components/CustomerForm";
import {
  ArrowLeft,
  Save,
  RotateCcw,
} from "lucide-react";
import type { SalesReturnFormData } from "../types/salesReturnTypes";

interface SalesReturnFormProps {
  salesReturnId?: string | null;
  initialData?: Partial<SalesReturnFormData>;
  onSave: (data: SalesReturnFormData) => void;
  onCancel: () => void;
}

export function SalesReturnForm({ salesReturnId, initialData, onSave, onCancel }: SalesReturnFormProps) {
  const [fieldConfig, setFieldConfig] = useState(getLineItemsConfig());
  const isEditMode = !!salesReturnId;
  const [selectedSeriesId, setSelectedSeriesId] = useState<string | null>(null);
  
  // RTK Query hooks
  const { data: customerOptions = [], isLoading: customersLoading } = useGetCustomersOptionsQuery();
  const { data: productOptions = [], isLoading: productsLoading } = useGetProductsOptionsQuery();
  const { data: invoiceOptions = [], isLoading: invoicesLoading } = useGetInvoicesOptionsQuery();

  // Fetch numbering series for this module
  const { series, getNextNumber, isLoading: seriesLoading } = useNumberingSeries({
    moduleType: 'sales-return',
    enabled: !isEditMode,
  });

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SalesReturnFormData>({
    defaultValues: {
      returnNumber: initialData?.returnNumber || `SR-${Date.now()}`,
      returnDate: initialData?.returnDate ? new Date(initialData.returnDate) : new Date(),
      customerId: initialData?.customerId || "",
      invoiceId: initialData?.invoiceId || "",
      reason: initialData?.reason || "",
      notes: initialData?.notes || "",
      status: initialData?.status || "pending",
      items: initialData?.items || [
        {
          id: "1",
          description: "",
          quantity: 1,
          unit: "pcs",
          rate: 0,
          amount: 0,
          taxType: "gst_18",
          taxRate: 18,
          taxAmount: 0,
          discountPercent: 0,
          discountAmount: 0,
          moq: 1,
          packing: "",
          weight: 0,
          weightUnit: "kg",
          postingAccount: "",
          hsnCode: "",
          productCode: "",
        },
      ],
    },
  });

  const lineItems = watch("items") || [];
  const watchInvoiceId = watch("invoiceId");

  // Load field configuration
  useEffect(() => {
    setFieldConfig(getLineItemsConfig('sales'));
  }, []);

  // Load invoice details when selected
  useEffect(() => {
    if (watchInvoiceId) {
      const invoice = invoiceOptions.find((inv: any) => inv.value === watchInvoiceId);
      if (invoice) {
        setValue("customerId", (invoice as any).customerId || "");
        // Load invoice items if available
        if ((invoice as any).items) {
          setValue("items", (invoice as any).items);
        }
      }
    }
  }, [watchInvoiceId, invoiceOptions, setValue]);

  // Account options
  const accountOptions = [
    { value: "SALES_RET_001", label: "Sales Returns" },
    { value: "SALES_RET_002", label: "Sales Returns - Damaged" },
    { value: "SALES_RET_003", label: "Sales Returns - Defective" },
  ];

  // Calculate totals
  const subtotal = lineItems.reduce((sum, item) => sum + (item.amount || 0), 0);
  const totalTax = lineItems.reduce((sum, item) => sum + (item.taxAmount || 0), 0);
  const totalDiscount = lineItems.reduce((sum, item) => sum + (item.discountAmount || 0), 0);
  const total = subtotal + totalTax - totalDiscount;

  const handleFormSubmit = async (data: SalesReturnFormData) => {
    try {
      // Convert dates to ISO strings for API
      const salesReturnData: SalesReturnFormData = {
        ...data,
        returnDate: data.returnDate instanceof Date ? data.returnDate.toISOString() : data.returnDate,
      };
      
      await onSave(salesReturnData);
      toast.success(salesReturnId ? "Sales return updated successfully" : "Sales return created successfully");
    } catch (error) {
      toast.error("Failed to save sales return");
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button type="button" variant="ghost" size="icon" onClick={onCancel}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h2>{salesReturnId ? "Edit Sales Return" : "Create New Sales Return"}</h2>
            <p className="text-muted-foreground">
              {salesReturnId ? `Edit sales return ${watch("returnNumber")}` : "Process returned goods from customer"}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            <Save className="mr-2 h-4 w-4" />
            {isSubmitting ? "Saving..." : "Save Sales Return"}
          </Button>
        </div>
      </div>

      <Card className="p-6">
        <div className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="returnNumber">Return Number</Label>
              <Input 
                id="returnNumber" 
                {...register("returnNumber", { required: "Return number is required" })} 
              />
              {errors.returnNumber && (
                <p className="text-xs text-red-500">{errors.returnNumber.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="returnDate">Return Date</Label>
              <Controller
                control={control}
                name="returnDate"
                rules={{ required: "Return date is required" }}
                render={({ field }) => (
                  <DatePicker
                    value={field.value}
                    onChange={(date) => field.onChange(date || new Date())}
                    error={errors.returnDate?.message}
                  />
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="invoiceId">Reference Invoice (Optional)</Label>
              <Controller
                control={control}
                name="invoiceId"
                render={({ field }) => (
                  <Autocomplete
                    options={invoiceOptions}
                    value={field.value || ""}
                    onValueChange={field.onChange}
                    placeholder="Select invoice..."
                    loading={invoicesLoading}
                  />
                )}
              />
            </div>
          </div>

          {/* Customer */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="customerId">Customer *</Label>
              <Controller
                control={control}
                name="customerId"
                rules={{ required: "Customer is required" }}
                render={({ field }) => (
                  <Autocomplete
                    options={customerOptions}
                    value={field.value}
                    onValueChange={field.onChange}
                    placeholder="Select customer..."
                    loading={customersLoading}
                    allowCreate={true}
                    createLabel="Add New Customer"
                    onCreateRender={() => (
                      <CustomerForm
                        onSuccess={() => {
                          toast.success("Customer created successfully! Select from dropdown.");
                        }}
                        onCancel={() => {}}
                      />
                    )}
                    error={errors.customerId?.message}
                  />
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reason">Return Reason *</Label>
              <Input
                id="reason"
                {...register("reason", { required: "Return reason is required" })}
                placeholder="Reason for return"
              />
              {errors.reason && (
                <p className="text-xs text-red-500">{errors.reason.message}</p>
              )}
            </div>
          </div>

          <Separator />

          {/* Line Items */}
          <div className="space-y-4">
            <h3>Return Items</h3>
            <Controller
              control={control}
              name="items"
              render={({ field }) => (
                <EnhancedLineItems
                  items={field.value}
                  onChange={field.onChange}
                  invoiceType="domestic"
                  fieldConfig={fieldConfig}
                  accountOptions={accountOptions}
                  products={productOptions}
                  onCreateProduct={() => {
                    // Quick-create will be handled by Autocomplete
                  }}
                />
              )}
            />
          </div>

          <Separator />

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-full md:w-1/2 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax:</span>
                <span>₹{totalTax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Discount:</span>
                <span>-₹{totalDiscount.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span>Total Return:</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Notes */}
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea 
                id="notes" 
                {...register("notes")} 
                rows={4}
                placeholder="Any additional notes about this return..."
              />
            </div>
          </div>
        </div>
      </Card>
    </form>
  );
}