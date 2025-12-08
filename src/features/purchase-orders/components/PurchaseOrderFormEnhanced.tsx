import { useForm, Controller, useFieldArray } from 'react-hook-form@7.55.0';
import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { DatePicker } from '../../../components/ui/date-picker';
import { Autocomplete, AutocompleteOption } from '../../../components/ui/autocomplete';
import { EnhancedLineItems, EnhancedLineItem, DeliverySchedule } from '../../../components/EnhancedLineItems';
import { DeliveryScheduleDialog } from '../../../components/DeliveryScheduleDialog';
import { DeliveryScheduleSummary } from '../../../components/DeliveryScheduleSummary';
import { TraditionalCard } from '../../../components/TraditionalCard';
import { TraditionalHeader } from '../../../components/TraditionalHeader';
import { getLineItemsConfig } from '../../../utils/lineItemsConfig';
import { toast } from 'sonner@2.0.3';
import { useGetSuppliersOptionsQuery } from '../../suppliers/api/suppliersApi';
import { useGetProductsOptionsQuery } from '../../products/api/productsApi';
import { useCreatePurchaseOrderMutation, useUpdatePurchaseOrderMutation } from '../api/purchaseOrdersApi';
import { useModuleShortcuts, useFormNavigation } from '../../../hooks/useModuleShortcuts';
import { useNumberingSeries } from '../../../hooks/useNumberingSeries';
import { ArrowLeft, Save, FileText, ShoppingCart, X } from 'lucide-react';
import type { PurchaseOrderFormData } from '../types/purchaseOrderTypes';

interface PurchaseOrderFormEnhancedProps {
  purchaseOrderId?: string | null;
  initialData?: Partial<PurchaseOrderFormData>;
  onSave: (data: PurchaseOrderFormData) => void;
  onCancel: () => void;
}

const statusOptions = [
  { value: 'draft', label: 'Draft' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'sent', label: 'Sent to Supplier' },
  { value: 'partial', label: 'Partially Received' },
  { value: 'received', label: 'Fully Received' },
  { value: 'rejected', label: 'Rejected' },
];

const paymentTermsOptions = [
  { value: '15', label: 'Net 15 Days' },
  { value: '30', label: 'Net 30 Days' },
  { value: '45', label: 'Net 45 Days' },
  { value: '60', label: 'Net 60 Days' },
  { value: '90', label: 'Net 90 Days' },
  { value: 'immediate', label: 'Immediate Payment' },
  { value: 'advance', label: 'Advance Payment' },
];

export function PurchaseOrderFormEnhanced({ 
  purchaseOrderId, 
  initialData, 
  onSave, 
  onCancel 
}: PurchaseOrderFormEnhancedProps) {
  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement>(null);
  const [fieldConfig, setFieldConfig] = useState(getLineItemsConfig('purchase'));
  const isEditMode = !!purchaseOrderId;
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
  
  const [createPO, { isLoading: isCreating }] = useCreatePurchaseOrderMutation();
  const [updatePO, { isLoading: isUpdating }] = useUpdatePurchaseOrderMutation();
  
  // RTK Query hooks
  const { data: supplierOptions = [], isLoading: suppliersLoading } = useGetSuppliersOptionsQuery();
  const { data: productOptions = [], isLoading: productsLoading } = useGetProductsOptionsQuery();

  // Fetch numbering series for this module
  const { series, getNextNumber, isLoading: seriesLoading } = useNumberingSeries({
    moduleType: 'purchase-order',
    enabled: !isEditMode, // Only fetch for new purchase orders
  });

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<PurchaseOrderFormData>({
    defaultValues: {
      orderNumber: initialData?.orderNumber || '',
      orderDate: initialData?.orderDate ? new Date(initialData.orderDate) : new Date(),
      deliveryDate: initialData?.deliveryDate ? new Date(initialData.deliveryDate) : undefined,
      supplierId: initialData?.supplierId || '',
      paymentTerms: initialData?.paymentTerms || '30',
      status: initialData?.status || 'draft',
      reference: initialData?.reference || '',
      notes: initialData?.notes || '',
      termsConditions: initialData?.termsConditions || 'Net 30',
      shippingAddress: initialData?.shippingAddress || '',
      billingAddress: initialData?.billingAddress || '',
      items: initialData?.items || [
        {
          id: '1',
          description: '',
          quantity: 1,
          unit: 'pcs',
          rate: 0,
          amount: 0,
          taxType: 'gst_18',
          taxRate: 18,
          taxAmount: 0,
          discountPercent: 0,
          discountAmount: 0,
          moq: 1,
          packing: '',
          weight: 0,
          weightUnit: 'kg',
          postingAccount: '',
          hsnCode: '',
          productCode: '',
        },
      ],
    },
  });

  const lineItems = watch('items') || [];

  // Load field configuration
  useEffect(() => {
    setFieldConfig(getLineItemsConfig('purchase'));
  }, []);

  // Auto-select first series if available
  useEffect(() => {
    if (!isEditMode && series.length > 0 && !selectedSeriesId) {
      setSelectedSeriesId(series[0].id);
    }
  }, [series, isEditMode, selectedSeriesId]);

  // Generate number when series is selected
  useEffect(() => {
    const generateNumber = async () => {
      if (!isEditMode && selectedSeriesId) {
        const selectedSeries = series.find(s => s.id === selectedSeriesId);
        if (selectedSeries) {
          if (selectedSeries.type === 'Auto') {
            try {
              const number = await getNextNumber(selectedSeriesId);
              if (number) {
                setValue('orderNumber', number);
              }
            } catch (error: any) {
              console.error('Failed to generate number:', error);
              toast.error('Failed to generate auto number');
            }
          } else {
            // Manual entry - clear the field
            setValue('orderNumber', '');
          }
        }
      }
    };
    generateNumber();
  }, [selectedSeriesId, isEditMode, series, getNextNumber, setValue]);

  // Account options for purchase orders
  const accountOptions = [
    { value: 'PURCHASE_001', label: 'Purchase - Raw Materials' },
    { value: 'PURCHASE_002', label: 'Purchase - Trading Goods' },
    { value: 'PURCHASE_003', label: 'Purchase - Consumables' },
    { value: 'PURCHASE_004', label: 'Purchase - Capital Goods' },
    { value: 'EXPENSE_001', label: 'Direct Expenses' },
    { value: 'FREIGHT_001', label: 'Freight Inward' },
  ];

  // Calculate totals
  const subtotal = lineItems.reduce((sum, item) => sum + (item.amount || 0), 0);
  const totalTax = lineItems.reduce((sum, item) => sum + (item.taxAmount || 0), 0);
  const totalDiscount = lineItems.reduce((sum, item) => sum + (item.discountAmount || 0), 0);
  const total = subtotal + totalTax - totalDiscount;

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

  const handleFormSubmit = async (data: PurchaseOrderFormData) => {
    try {
      if (!data.items || data.items.length === 0) {
        toast.error('Please add at least one item to the purchase order');
        return;
      }

      if (purchaseOrderId) {
        await updatePO({ id: purchaseOrderId, ...data }).unwrap();
        toast.success('Purchase Order updated successfully');
      } else {
        await createPO(data).unwrap();
        toast.success('Purchase Order created successfully');
      }

      onSave(data);
    } catch (error: any) {
      toast.error(error.message || 'Failed to save purchase order');
    }
  };

  const handleCancelClick = () => {
    if (isDirty) {
      if (confirm('You have unsaved changes. Are you sure you want to cancel?')) {
        onCancel();
      }
    } else {
      onCancel();
    }
  };

  // Keyboard shortcuts
  useModuleShortcuts({
    handlers: {
      onSave: () => handleSubmit(handleFormSubmit)(),
      onEscape: handleCancelClick,
    },
  });

  useFormNavigation(formRef);

  return (
    <div className="space-y-6">
      <TraditionalHeader
        title={purchaseOrderId ? 'Edit Purchase Order' : 'New Purchase Order'}
        subtitle={purchaseOrderId ? `PO No: ${initialData?.orderNumber}` : 'Create a new purchase order'}
        actions={
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleCancelClick}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSubmit(handleFormSubmit)} disabled={isCreating || isUpdating}>
              <Save className="h-4 w-4 mr-2" />
              {purchaseOrderId ? 'Update' : 'Save'} Order
            </Button>
          </div>
        }
      />

      <form ref={formRef} onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        {/* Basic Details */}
        <TraditionalCard title="Order Information">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Book Selection - Only for new POs */}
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
              <Label htmlFor="orderNumber">PO Number *</Label>
              <Input
                id="orderNumber"
                {...register('orderNumber', { required: 'PO number is required' })}
                placeholder={
                  isEditMode 
                    ? "PO number" 
                    : series.find(s => s.id === selectedSeriesId)?.type === 'Manual' 
                      ? "Enter manually" 
                      : series.length > 0 
                        ? "Auto-generated" 
                        : "Enter PO number"
                }
                readOnly={!isEditMode && series.length > 0 && series.find(s => s.id === selectedSeriesId)?.type === 'Auto'}
                className={
                  !isEditMode && series.length > 0 && series.find(s => s.id === selectedSeriesId)?.type === 'Auto'
                    ? "bg-gray-50 cursor-not-allowed"
                    : ""
                }
              />
              {errors.orderNumber && (
                <p className="text-sm text-red-600 mt-1">{errors.orderNumber.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="orderDate">Order Date *</Label>
              <Controller
                name="orderDate"
                control={control}
                rules={{ required: 'Order date is required' }}
                render={({ field }) => (
                  <DatePicker
                    {...field}
                    value={field.value ? new Date(field.value) : undefined}
                    onChange={(date) => field.onChange(date)}
                  />
                )}
              />
              {errors.orderDate && (
                <p className="text-sm text-red-600 mt-1">{errors.orderDate.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="deliveryDate">Expected Delivery</Label>
              <Controller
                name="deliveryDate"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    {...field}
                    value={field.value ? new Date(field.value) : undefined}
                    onChange={(date) => field.onChange(date)}
                  />
                )}
              />
            </div>

            <div>
              <Label htmlFor="supplierId">Supplier *</Label>
              <Controller
                name="supplierId"
                control={control}
                rules={{ required: 'Supplier is required' }}
                render={({ field }) => (
                  <Autocomplete
                    value={field.value}
                    onChange={field.onChange}
                    options={supplierOptions}
                    placeholder="Search supplier..."
                    searchable
                  />
                )}
              />
              {errors.supplierId && (
                <p className="text-sm text-red-600 mt-1">{errors.supplierId.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="paymentTerms">Payment Terms</Label>
              <Controller
                name="paymentTerms"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    value={field.value}
                    onChange={field.onChange}
                    options={paymentTermsOptions}
                    placeholder="Select payment terms"
                  />
                )}
              />
            </div>

            <div>
              <Label htmlFor="status">Status</Label>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    value={field.value}
                    onChange={field.onChange}
                    options={statusOptions}
                    placeholder="Select status"
                  />
                )}
              />
            </div>

            <div className="md:col-span-3">
              <Label htmlFor="reference">Reference / PO Ref</Label>
              <Input
                id="reference"
                {...register('reference')}
                placeholder="Reference number or note"
              />
            </div>
          </div>
        </TraditionalCard>

        {/* Addresses */}
        <TraditionalCard title="Delivery & Billing Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="shippingAddress">Shipping Address</Label>
              <Textarea
                id="shippingAddress"
                {...register('shippingAddress')}
                placeholder="Enter shipping address"
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="billingAddress">Billing Address</Label>
              <Textarea
                id="billingAddress"
                {...register('billingAddress')}
                placeholder="Enter billing address"
                rows={3}
              />
            </div>
          </div>
        </TraditionalCard>

        {/* Line Items */}
        <TraditionalCard title="Order Items">
          <EnhancedLineItems
            items={lineItems}
            products={productOptions}
            onItemsChange={(items) => setValue('items', items, { shouldValidate: true })}
            showAdvancedFields={true}
            accountOptions={accountOptions}
            fieldConfig={fieldConfig}
            onDeliveryScheduleClick={handleDeliveryScheduleClick}
          />
        </TraditionalCard>

        {/* Delivery Schedule Summary */}
        {lineItems && lineItems.some(item => item.deliverySchedules && item.deliverySchedules.length > 0) && (
          <DeliveryScheduleSummary items={lineItems} />
        )}

        {/* Totals */}
        <TraditionalCard title="Order Totals">
          <div className="space-y-2">
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-medium">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Discount:</span>
              <span className="font-medium text-red-600">-₹{totalDiscount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Tax:</span>
              <span className="font-medium">₹{totalTax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-3 border-t-2 border-gray-300">
              <span className="text-lg font-bold">Total Amount:</span>
              <span className="text-lg font-bold" style={{ color: 'var(--color-accent)' }}>
                ₹{total.toFixed(2)}
              </span>
            </div>
          </div>
        </TraditionalCard>

        {/* Terms & Notes */}
        <TraditionalCard title="Terms & Additional Notes">
          <div className="space-y-4">
            <div>
              <Label htmlFor="termsConditions">Terms & Conditions</Label>
              <Textarea
                id="termsConditions"
                {...register('termsConditions')}
                placeholder="Enter terms and conditions"
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="notes">Internal Notes</Label>
              <Textarea
                id="notes"
                {...register('notes')}
                placeholder="Internal notes (not visible to supplier)"
                rows={2}
              />
            </div>
          </div>
        </TraditionalCard>
      </form>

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
    </div>
  );
}