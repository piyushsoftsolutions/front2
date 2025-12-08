import { useState, useEffect, useRef } from "react";
import { useForm, Controller } from "react-hook-form@7.55.0";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { Autocomplete } from "../../../components/ui/autocomplete";
import { DatePicker } from "../../../components/ui/date-picker";
import { Separator } from "../../../components/ui/separator";
import { EnhancedLineItems, EnhancedLineItem, DeliverySchedule } from "../../../components/EnhancedLineItems";
import { DeliveryScheduleDialog } from "../../../components/DeliveryScheduleDialog";
import { DeliveryScheduleSummary } from "../../../components/DeliveryScheduleSummary";
import { getLineItemsConfig } from "../../../utils/lineItemsConfig";
import { toast } from "sonner@2.0.3";
import { useGetCustomersOptionsQuery } from "../../customers/api/customersApi";
import { useGetProductsOptionsQuery } from "../../products/api/productsApi";
import { useGetSalespersonsOptionsQuery } from "../../salespersons/api/salespersonsApi";
import { useGetBrokersOptionsQuery } from "../../brokers/api/brokersApi";
import { CustomerForm } from "../../customers/components/CustomerForm";
import { ProductForm } from "../../products/components/ProductForm";
import { useNumberingSeries } from "../../../hooks/useNumberingSeries";
import {
  ArrowLeft,
  Save,
  FileText,
  ShoppingCart,
} from "lucide-react";
import type { SalesOrderFormData } from "../types/salesOrderTypes";

interface SalesOrderFormProps {
  salesOrderId?: string | null;
  initialData?: Partial<SalesOrderFormData>;
  onSave: (data: SalesOrderFormData) => void;
  onCancel: () => void;
}

export function SalesOrderForm({ salesOrderId, initialData, onSave, onCancel }: SalesOrderFormProps) {
  const enableSalesperson = localStorage.getItem("enableSalesperson") === "true";
  const enableBroker = localStorage.getItem("enableBroker") === "true";
  const [fieldConfig, setFieldConfig] = useState(getLineItemsConfig());
  const isEditMode = !!salesOrderId;
  const [selectedSeriesId, setSelectedSeriesId] = useState<string | null>(null);
  
  // Delivery Schedule Dialog state
  const [deliveryScheduleDialog, setDeliveryScheduleDialog] = useState<{
    isOpen: boolean;
    itemIndex: number | null;
    item: EnhancedLineItem | null;
  }>({
    isOpen: false,
    itemIndex: null,
    item: null,
  });
  
  // RTK Query hooks
  const { data: customerOptions = [], isLoading: customersLoading } = useGetCustomersOptionsQuery();
  const { data: productOptions = [], isLoading: productsLoading } = useGetProductsOptionsQuery();
  const { data: salespersonOptions = [], isLoading: salespersonsLoading } = useGetSalespersonsOptionsQuery();
  const { data: brokerOptions = [], isLoading: brokersLoading } = useGetBrokersOptionsQuery();

  // Fetch numbering series for this module
  const { series, getNextNumber, isLoading: seriesLoading } = useNumberingSeries({
    moduleType: 'sales-order',
    enabled: !isEditMode, // Only fetch for new orders
  });

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SalesOrderFormData>({
    defaultValues: {
      orderNumber: initialData?.orderNumber || `SO-${Date.now()}`,
      orderDate: initialData?.orderDate ? new Date(initialData.orderDate) : new Date(),
      deliveryDate: initialData?.deliveryDate ? new Date(initialData.deliveryDate) : undefined,
      customerId: initialData?.customerId || "",
      paymentTerms: initialData?.paymentTerms || "30",
      status: initialData?.status || "draft",
      reference: initialData?.reference || "",
      notes: initialData?.notes || "",
      termsConditions: initialData?.termsConditions || "Net 30",
      shippingAddress: initialData?.shippingAddress || "",
      billingAddress: initialData?.billingAddress || "",
      salespersonId: initialData?.salespersonId || "",
      commission: initialData?.commission || 0,
      brokerId: initialData?.brokerId || "",
      brokerage: initialData?.brokerage || 0,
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
  const watchSalespersonId = watch("salespersonId");
  const watchBrokerId = watch("brokerId");

  // Load field configuration
  useEffect(() => {
    setFieldConfig(getLineItemsConfig('sales'));
  }, []);

  // Auto-select first series if available
  useEffect(() => {
    if (!isEditMode && series.length > 0 && !selectedSeriesId) {
      console.log('📚 [Sales Order] Auto-selecting first series:', series[0]);
      setSelectedSeriesId(series[0].id);
    }
  }, [series, isEditMode, selectedSeriesId]);

  // Generate number when series is selected
  useEffect(() => {
    const generateNumber = async () => {
      if (!isEditMode && selectedSeriesId) {
        const selectedSeries = series.find(s => s.id === selectedSeriesId);
        console.log('🔢 [Sales Order] Generating number for series:', selectedSeries);
        if (selectedSeries) {
          if (selectedSeries.type === 'Auto') {
            try {
              const number = await getNextNumber(selectedSeriesId);
              console.log('✅ [Sales Order] Generated number:', number);
              if (number) {
                setValue('orderNumber', number);
              }
            } catch (error: any) {
              console.error('❌ [Sales Order] Failed to generate number:', error);
              toast.error('Failed to generate auto number');
            }
          } else {
            // Manual entry - clear the field
            console.log('✏️ [Sales Order] Manual entry mode - clearing field');
            setValue('orderNumber', '');
          }
        }
      }
    };
    generateNumber();
  }, [selectedSeriesId, isEditMode, series, getNextNumber, setValue]);

  // Account options for sales orders
  const accountOptions = [
    { value: "SALES_001", label: "Sales Revenue - Products" },
    { value: "SALES_002", label: "Sales Revenue - Services" },
    { value: "SALES_003", label: "Export Sales" },
    { value: "INCOME_001", label: "Other Income" },
    { value: "CONS_001", label: "Consultancy Income" },
    { value: "FREIGHT_001", label: "Freight Income" },
  ];

  // Calculate totals
  const subtotal = lineItems.reduce((sum, item) => sum + (item.amount || 0), 0);
  const totalTax = lineItems.reduce((sum, item) => sum + (item.taxAmount || 0), 0);
  const totalDiscount = lineItems.reduce((sum, item) => sum + (item.discountAmount || 0), 0);
  const total = subtotal + totalTax - totalDiscount;

  // Calculate commission when salesperson changes or total changes
  useEffect(() => {
    if (watchSalespersonId && enableSalesperson) {
      const salesperson = salespersonOptions.find((sp: any) => sp.value === watchSalespersonId);
      if (salesperson) {
        const commissionRate = (salesperson as any).commission || 0;
        let commission = 0;
        if (commissionRate > 0 && commissionRate < 100) {
          commission = (total * commissionRate) / 100;
        } else {
          commission = commissionRate;
        }
        setValue("commission", commission);
      }
    }
  }, [watchSalespersonId, total, salespersonOptions, enableSalesperson, setValue]);

  // Calculate brokerage when broker changes or total changes
  useEffect(() => {
    if (watchBrokerId && enableBroker) {
      const broker = brokerOptions.find((br: any) => br.value === watchBrokerId);
      if (broker) {
        const brokerageRate = (broker as any).commission || 0;
        let brokerage = 0;
        if (brokerageRate > 0 && brokerageRate < 100) {
          brokerage = (total * brokerageRate) / 100;
        } else {
          brokerage = brokerageRate;
        }
        setValue("brokerage", brokerage);
      }
    }
  }, [watchBrokerId, total, brokerOptions, enableBroker, setValue]);

  const handleDeliveryScheduleClick = (data: { index: number; item: EnhancedLineItem }) => {
    setDeliveryScheduleDialog({
      isOpen: true,
      itemIndex: data.index,
      item: data.item,
    });
  };

  const handleDeliveryScheduleSave = (schedules: DeliverySchedule[]) => {
    if (deliveryScheduleDialog.itemIndex !== null) {
      const currentItems = watch('items');
      const updatedItems = [...currentItems];
      updatedItems[deliveryScheduleDialog.itemIndex] = {
        ...updatedItems[deliveryScheduleDialog.itemIndex],
        deliverySchedules: schedules,
      };
      setValue('items', updatedItems);
    }
  };

  const handleFormSubmit = async (data: SalesOrderFormData) => {
    try {
      // Convert dates to ISO strings for API
      const salesOrderData: SalesOrderFormData = {
        ...data,
        orderDate: data.orderDate instanceof Date ? data.orderDate.toISOString() : data.orderDate,
        deliveryDate: data.deliveryDate instanceof Date ? data.deliveryDate.toISOString() : data.deliveryDate,
      };
      
      await onSave(salesOrderData);
      toast.success(salesOrderId ? "Sales order updated successfully" : "Sales order created successfully");
    } catch (error) {
      toast.error("Failed to save sales order");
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
            <h2>{salesOrderId ? "Edit Sales Order" : "Create New Sales Order"}</h2>
            <p className="text-muted-foreground">
              {salesOrderId ? `Edit sales order ${watch("orderNumber")}` : "Create a new customer sales order"}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            <Save className="mr-2 h-4 w-4" />
            {isSubmitting ? "Saving..." : "Save Sales Order"}
          </Button>
        </div>
      </div>

      <Card className="p-6">
        <div className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Book Selection - Always show for new orders */}
            {!isEditMode && (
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
              <Label htmlFor="orderNumber">Order Number</Label>
              <Input 
                id="orderNumber" 
                {...register("orderNumber", { required: "Order number is required" })} 
                placeholder={
                  isEditMode 
                    ? "Order number" 
                    : series.find(s => s.id === selectedSeriesId)?.type === 'Manual' 
                      ? "Enter manually" 
                      : series.length > 0 
                        ? "Auto-generated" 
                        : "Enter order number"
                }
                readOnly={!isEditMode && series.length > 0 && series.find(s => s.id === selectedSeriesId)?.type === 'Auto'}
                className={
                  !isEditMode && series.length > 0 && series.find(s => s.id === selectedSeriesId)?.type === 'Auto'
                    ? "bg-gray-50 cursor-not-allowed"
                    : ""
                }
              />
              {errors.orderNumber && (
                <p className="text-xs text-red-500">{errors.orderNumber.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="orderDate">Order Date</Label>
              <Controller
                control={control}
                name="orderDate"
                rules={{ required: "Order date is required" }}
                render={({ field }) => (
                  <DatePicker
                    value={field.value}
                    onChange={(date) => field.onChange(date || new Date())}
                    error={errors.orderDate?.message}
                  />
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="deliveryDate">Expected Delivery Date</Label>
              <Controller
                control={control}
                name="deliveryDate"
                render={({ field }) => (
                  <DatePicker
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select delivery date"
                  />
                )}
              />
            </div>
          </div>

          {/* Customer and Reference */}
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
              <Label htmlFor="reference">Reference / PO Number</Label>
              <Input
                id="reference"
                {...register("reference")}
                placeholder="Customer PO number"
              />
            </div>
          </div>

          {/* Payment Terms */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="paymentTerms">Payment Terms (Days)</Label>
              <Input
                id="paymentTerms"
                type="number"
                {...register("paymentTerms")}
                placeholder="30"
              />
            </div>

            {/* Empty column for alignment */}
            <div />
          </div>

          {/* Salesperson and Broker (if enabled) */}
          {(enableSalesperson || enableBroker) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {enableSalesperson && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="salespersonId">Salesperson</Label>
                    <Controller
                      control={control}
                      name="salespersonId"
                      render={({ field }) => (
                        <Autocomplete
                          options={salespersonOptions}
                          value={field.value || ""}
                          onValueChange={field.onChange}
                          placeholder="Select salesperson..."
                          loading={salespersonsLoading}
                        />
                      )}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="commission">Commission</Label>
                    <Input
                      id="commission"
                      type="number"
                      {...register("commission", { valueAsNumber: true })}
                      readOnly
                    />
                  </div>
                </>
              )}
              {enableBroker && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="brokerId">Broker</Label>
                    <Controller
                      control={control}
                      name="brokerId"
                      render={({ field }) => (
                        <Autocomplete
                          options={brokerOptions}
                          value={field.value || ""}
                          onValueChange={field.onChange}
                          placeholder="Select broker..."
                          loading={brokersLoading}
                        />
                      )}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="brokerage">Brokerage</Label>
                    <Input
                      id="brokerage"
                      type="number"
                      {...register("brokerage", { valueAsNumber: true })}
                      readOnly
                    />
                  </div>
                </>
              )}
            </div>
          )}

          <Separator />

          {/* Line Items */}
          <div className="space-y-4">
            <h3>Line Items</h3>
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
                  onDeliveryScheduleClick={handleDeliveryScheduleClick}
                />
              )}
            />
          </div>

          <Separator />

          {/* Delivery Schedule Summary */}
          {lineItems && lineItems.some(item => item.deliverySchedules && item.deliverySchedules.length > 0) && (
            <>
              <DeliveryScheduleSummary items={lineItems} />
              <Separator />
            </>
          )}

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
                <span>Total:</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Addresses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="billingAddress">Billing Address</Label>
              <Textarea
                id="billingAddress"
                {...register("billingAddress")}
                placeholder="Enter billing address"
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="shippingAddress">Shipping Address</Label>
              <Textarea
                id="shippingAddress"
                {...register("shippingAddress")}
                placeholder="Enter shipping address"
                rows={3}
              />
            </div>
          </div>

          <Separator />

          {/* Notes and Terms */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" {...register("notes")} rows={4} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="termsConditions">Terms & Conditions</Label>
              <Textarea id="termsConditions" {...register("termsConditions")} rows={4} />
            </div>
          </div>
        </div>
      </Card>

      {/* Delivery Schedule Dialog */}
      {deliveryScheduleDialog.item && (
        <DeliveryScheduleDialog
          isOpen={deliveryScheduleDialog.isOpen}
          onClose={() => setDeliveryScheduleDialog({ isOpen: false, itemIndex: null, item: null })}
          itemDescription={deliveryScheduleDialog.item.description}
          totalQuantity={deliveryScheduleDialog.item.quantity}
          unit={deliveryScheduleDialog.item.unit}
          schedules={deliveryScheduleDialog.item.deliverySchedules || []}
          onSave={handleDeliveryScheduleSave}
        />
      )}
    </form>
  );
}