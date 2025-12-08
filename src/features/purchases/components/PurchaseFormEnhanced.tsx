import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Autocomplete, type AutocompleteOption } from '../../../components/ui/autocomplete';
import { TraditionalCard } from '../../../components/TraditionalCard';
import { TraditionalHeader } from '../../../components/TraditionalHeader';
import { EnhancedLineItems, type EnhancedLineItem } from '../../../components/EnhancedLineItems';
import { getLineItemsConfig } from '../../../utils/lineItemsConfig';
import { useCreatePurchaseMutation, useUpdatePurchaseMutation } from '../api/purchasesApi';
import { useGetSuppliersOptionsQuery } from '../../suppliers/api/suppliersApi';
import { useGetProductsOptionsQuery } from '../../products/api/productsApi';
import { useGetMaterialReceiptsQuery } from '../../material-receipt/api/materialReceiptApi';
import { useGetPurchaseOrdersQuery } from '../../purchase-orders/api/purchaseOrdersApi';
import { useModuleShortcuts, useFormNavigation } from '../../../hooks/useModuleShortcuts';
import { useNumberingSeries } from '../../../hooks/useNumberingSeries';
import { toast } from 'sonner@2.0.3';
import { Save, X, Copy, Ship } from 'lucide-react';
import type { Purchase } from '../../../app/types';
import { useTerminology } from '../../../hooks/useIndustryConfig';

interface PurchaseFormData {
  purchaseNumber: string;
  purchaseDate: string;
  supplierId: string;
  divisionId?: string;
  billNumber: string;
  billDate: string;
  dueDate?: string;
  isImport?: boolean; // Flag for import purchase
  
  // Import-specific fields (similar to export invoice)
  portOfLoading?: string;
  portOfDischarge?: string;
  countryOfOrigin?: string;
  shippingTerms?: string;
  importLicenseNumber?: string;
  currency?: string;
  exchangeRate?: number;
  billOfEntryNumber?: string;
  billOfEntryDate?: string;
  customsDuty?: number;
  vesselFlightNumber?: string;
  billOfLadingNumber?: string;
  billOfLadingDate?: string;
  
  // Linking - Optional, can link to Material Receipt OR Purchase Order
  linkType?: 'materialReceipt' | 'purchaseOrder' | 'none';
  materialReceiptId?: string;
  purchaseOrderId?: string;
  
  lineItems: EnhancedLineItem[]; // Use same structure as sales
  narration?: string;
  terms?: string;
  
  status: 'Draft' | 'Pending' | 'Approved' | 'Paid' | 'Cancelled';
}

interface PurchaseFormEnhancedProps {
  purchase?: Purchase;
  onSuccess?: () => void;
}

const statusOptions: AutocompleteOption[] = [
  { value: 'Draft', label: 'Draft' },
  { value: 'Pending', label: 'Pending' },
  { value: 'Approved', label: 'Approved' },
  { value: 'Paid', label: 'Paid' },
  { value: 'Cancelled', label: 'Cancelled' },
];

const linkTypeOptions: AutocompleteOption[] = [
  { value: 'none', label: 'No Link (Direct Entry)' },
  { value: 'materialReceipt', label: 'Link to Material Receipt' },
  { value: 'purchaseOrder', label: 'Link to Purchase Order' },
];

export function PurchaseFormEnhanced({ purchase, onSuccess }: PurchaseFormEnhancedProps) {
  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement>(null);
  const isEditMode = !!purchase;
  const { supplierLabel } = useTerminology();
  const [fieldConfig, setFieldConfig] = useState(getLineItemsConfig('purchase'));
  const [selectedSeriesId, setSelectedSeriesId] = useState<string | null>(null);
  
  const [createPurchase, { isLoading: isCreating }] = useCreatePurchaseMutation();
  const [updatePurchase, { isLoading: isUpdating }] = useUpdatePurchaseMutation();
  
  // Fetch numbering series for this module
  const { series, getNextNumber, isLoading: seriesLoading } = useNumberingSeries({
    moduleType: 'purchase',
    enabled: !isEditMode, // Only fetch for new purchases
  });
  
  // Fetch options
  const { data: supplierOptions = [] } = useGetSuppliersOptionsQuery();
  const { data: productOptions = [] } = useGetProductsOptionsQuery();
  const { data: materialReceipts = [] } = useGetMaterialReceiptsQuery();
  const { data: purchaseOrders = [] } = useGetPurchaseOrdersQuery();

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isDirty },
  } = useForm<PurchaseFormData>({
    defaultValues: {
      purchaseNumber: '',
      purchaseDate: new Date().toISOString().split('T')[0],
      supplierId: '',
      billNumber: '',
      billDate: new Date().toISOString().split('T')[0],
      isImport: false,
      linkType: 'none',
      lineItems: [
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
      status: 'Draft',
      terms: 'Net 30',
    },
  });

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
                setValue('purchaseNumber', number);
              }
            } catch (error: any) {
              console.error('Failed to generate number:', error);
              toast.error('Failed to generate auto number');
            }
          } else {
            // Manual entry - clear the field
            setValue('purchaseNumber', '');
          }
        }
      }
    };
    generateNumber();
  }, [selectedSeriesId, isEditMode, series, getNextNumber, setValue]);

  // Watch form values
  const watchLineItems = watch('lineItems');
  const watchLinkType = watch('linkType');
  const watchMaterialReceiptId = watch('materialReceiptId');
  const watchPurchaseOrderId = watch('purchaseOrderId');
  const watchIsImport = watch('isImport');
  const watchCurrency = watch('currency');

  // Account options for purchases
  const accountOptions = [
    { value: 'PURCHASE_001', label: 'Purchase - Raw Materials' },
    { value: 'PURCHASE_002', label: 'Purchase - Trading Goods' },
    { value: 'PURCHASE_003', label: 'Purchase - Consumables' },
    { value: 'PURCHASE_004', label: 'Purchase - Capital Goods' },
    { value: 'EXPENSE_001', label: 'Direct Expenses' },
    { value: 'FREIGHT_001', label: 'Freight Inward' },
  ];

  // Load existing purchase data
  useEffect(() => {
    if (purchase) {
      setValue('purchaseNumber', purchase.purchaseNumber);
      setValue('purchaseDate', purchase.purchaseDate);
      setValue('supplierId', purchase.supplierId);
      setValue('divisionId', purchase.divisionId);
      setValue('billNumber', purchase.billNumber || '');
      setValue('billDate', purchase.billDate || '');
      setValue('dueDate', purchase.dueDate);
      setValue('narration', purchase.narration);
      setValue('status', purchase.status);
      
      // Set linking
      if (purchase.materialReceiptId) {
        setValue('linkType', 'materialReceipt');
        setValue('materialReceiptId', purchase.materialReceiptId);
      } else if (purchase.purchaseOrderId) {
        setValue('linkType', 'purchaseOrder');
        setValue('purchaseOrderId', purchase.purchaseOrderId);
      } else {
        setValue('linkType', 'none');
      }
      
      // Set line items
      if (purchase.lineItems && purchase.lineItems.length > 0) {
        setValue('lineItems', purchase.lineItems);
      }
    }
  }, [purchase, setValue]);

  // Auto-load line items from Material Receipt
  useEffect(() => {
    if (watchLinkType === 'materialReceipt' && watchMaterialReceiptId && !isEditMode) {
      const selectedMRN = materialReceipts.find((mrn: any) => mrn.id === watchMaterialReceiptId);
      if (selectedMRN && selectedMRN.lineItems) {
        // Convert MRN line items to enhanced line items format
        const convertedItems: EnhancedLineItem[] = selectedMRN.lineItems.map((item: any) => {
          const quantity = item.acceptedQuantity || item.receivedQuantity || 1;
          const rate = item.rate || 0;
          const amount = quantity * rate;
          
          return {
            id: crypto.randomUUID(),
            description: item.productName || item.description || '',
            quantity,
            unit: item.unit || 'pcs',
            rate,
            amount,
            taxType: 'gst_18',
            taxRate: 18,
            taxAmount: amount * 0.18,
            discountPercent: 0,
            discountAmount: 0,
            moq: 1,
            packing: item.batchNumber || '',
            weight: 0,
            weightUnit: 'kg',
            postingAccount: '',
            hsnCode: item.hsnCode || '',
            productCode: item.productCode || '',
          };
        });
        setValue('lineItems', convertedItems);
        toast.success('Line items loaded from Material Receipt');
      }
    }
  }, [watchLinkType, watchMaterialReceiptId, materialReceipts, isEditMode, setValue]);

  // Auto-load line items from Purchase Order
  useEffect(() => {
    if (watchLinkType === 'purchaseOrder' && watchPurchaseOrderId && !isEditMode) {
      const selectedPO = purchaseOrders.find((po: any) => po.id === watchPurchaseOrderId);
      if (selectedPO && selectedPO.items) {
        // PO already uses EnhancedLineItem format, just clone it
        const convertedItems: EnhancedLineItem[] = selectedPO.items.map((item: any) => ({
          ...item,
          id: crypto.randomUUID(), // Generate new IDs
        }));
        setValue('lineItems', convertedItems);
        toast.success('Line items loaded from Purchase Order');
      }
    }
  }, [watchLinkType, watchPurchaseOrderId, purchaseOrders, isEditMode, setValue]);

  // Calculate totals (same as sales invoice)
  const subtotal = watchLineItems.reduce((sum, item) => sum + (item.amount || 0), 0);
  const totalTax = watchLineItems.reduce((sum, item) => sum + (item.taxAmount || 0), 0);
  const totalDiscount = watchLineItems.reduce((sum, item) => sum + (item.discountAmount || 0), 0);
  const total = subtotal + totalTax - totalDiscount;

  const onSubmit = async (data: PurchaseFormData) => {
    try {
      if (!data.lineItems || data.lineItems.length === 0) {
        toast.error('Please add at least one line item');
        return;
      }

      const payload: Partial<Purchase> = {
        ...data,
        materialReceiptId: data.linkType === 'materialReceipt' ? data.materialReceiptId : undefined,
        purchaseOrderId: data.linkType === 'purchaseOrder' ? data.purchaseOrderId : undefined,
      };

      if (isEditMode) {
        await updatePurchase({ id: purchase.id, ...payload }).unwrap();
        toast.success('Purchase bill updated successfully');
      } else {
        await createPurchase(payload).unwrap();
        toast.success('Purchase bill created successfully');
      }

      if (onSuccess) {
        onSuccess();
      } else {
        navigate('/purchases');
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to save purchase bill');
    }
  };

  const handleCancel = () => {
    if (isDirty) {
      if (confirm('You have unsaved changes. Are you sure you want to cancel?')) {
        navigate('/purchases');
      }
    } else {
      navigate('/purchases');
    }
  };

  // Keyboard shortcuts
  useModuleShortcuts({
    handlers: {
      onSave: () => handleSubmit(onSubmit)(),
      onEscape: handleCancel,
    },
  });

  useFormNavigation(formRef);

  const materialReceiptOptions: AutocompleteOption[] = materialReceipts
    .filter((mrn: any) => mrn.status === 'approved')
    .map((mrn: any) => ({
      value: mrn.id,
      label: `${mrn.mrnNumber} - ${mrn.supplierName || ''}`,
      description: `Date: ${mrn.receiptDate}`,
    }));

  const purchaseOrderOptions: AutocompleteOption[] = purchaseOrders
    .filter((po: any) => po.status === 'approved' || po.status === 'pending')
    .map((po: any) => ({
      value: po.id,
      label: `${po.poNumber} - ${po.supplierName || ''}`,
      description: `Date: ${po.orderDate}`,
    }));

  return (
    <div className="space-y-6">
      <TraditionalHeader
        title={isEditMode ? 'Edit Purchase Bill' : 'New Purchase Bill'}
        subtitle={isEditMode ? `Purchase No: ${purchase.purchaseNumber}` : 'Create a new purchase bill with comprehensive details'}
        actions={
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleCancel}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSubmit(onSubmit)} disabled={isCreating || isUpdating}>
              <Save className="h-4 w-4 mr-2" />
              {isEditMode ? 'Update' : 'Save'} Purchase Bill
            </Button>
          </div>
        }
      />

      <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Details */}
        <TraditionalCard title="Basic Details">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {!isEditMode && series.length > 0 && (
              <div>
                <Label htmlFor="series">Book / Numbering Series *</Label>
                <Autocomplete
                  value={selectedSeriesId || ''}
                  onChange={(value) => setSelectedSeriesId(value)}
                  options={series.map(s => ({
                    value: s.id,
                    label: `${s.book} - ${s.description}`,
                    description: s.type === 'Auto' ? `Auto (Current: ${s.currentNo})` : 'Manual Entry',
                  }))}
                  placeholder="Select numbering series"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {series.find(s => s.id === selectedSeriesId)?.type === 'Auto' 
                    ? 'Number will be auto-generated'
                    : 'Manual entry required'}
                </p>
              </div>
            )}
            
            <div>
              <Label htmlFor="purchaseNumber">Purchase Bill No</Label>
              <Input
                id="purchaseNumber"
                {...register('purchaseNumber', { required: 'Purchase number is required' })}
                placeholder={series.find(s => s.id === selectedSeriesId)?.type === 'Manual' ? "Enter manually" : "Auto-generated"}
                readOnly={!isEditMode && series.find(s => s.id === selectedSeriesId)?.type === 'Auto'}
              />
              {errors.purchaseNumber && (
                <p className="text-sm text-red-600 mt-1">{errors.purchaseNumber.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="purchaseDate">Purchase Date</Label>
              <Controller
                name="purchaseDate"
                control={control}
                rules={{ required: 'Purchase date is required' }}
                render={({ field }) => (
                  <Input
                    type="date"
                    {...field}
                    value={field.value || ''}
                  />
                )}
              />
              {errors.purchaseDate && (
                <p className="text-sm text-red-600 mt-1">{errors.purchaseDate.message}</p>
              )}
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

            <div className="flex items-center space-x-3 pt-6">
              <Controller
                name="isImport"
                control={control}
                render={({ field }) => (
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="isImport"
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <Label htmlFor="isImport" className="flex items-center gap-2 cursor-pointer">
                      <Ship className="h-4 w-4 text-blue-600" />
                      <span className="font-medium">Import Purchase</span>
                    </Label>
                  </div>
                )}
              />
              <span className="text-sm text-muted-foreground">
                {watchIsImport ? '(Foreign supplier)' : '(Domestic supplier)'}
              </span>
            </div>
          </div>
        </TraditionalCard>

        {/* Supplier & Linking Details */}
        <TraditionalCard title="Supplier & Document Linking">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="supplierId">{supplierLabel} *</Label>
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
              <Label htmlFor="linkType">Link to Document (Optional)</Label>
              <Controller
                name="linkType"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    value={field.value || 'none'}
                    onChange={field.onChange}
                    options={linkTypeOptions}
                    placeholder="Select link type"
                  />
                )}
              />
              <p className="text-xs text-gray-500 mt-1">
                Link this purchase bill to Material Receipt or Purchase Order
              </p>
            </div>

            {watchLinkType === 'materialReceipt' && (
              <div>
                <Label htmlFor="materialReceiptId">Material Receipt</Label>
                <Controller
                  name="materialReceiptId"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      value={field.value || ''}
                      onChange={field.onChange}
                      options={materialReceiptOptions}
                      placeholder="Select Material Receipt..."
                      searchable
                    />
                  )}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Line items will be auto-populated from MRN
                </p>
              </div>
            )}

            {watchLinkType === 'purchaseOrder' && (
              <div>
                <Label htmlFor="purchaseOrderId">Purchase Order</Label>
                <Controller
                  name="purchaseOrderId"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      value={field.value || ''}
                      onChange={field.onChange}
                      options={purchaseOrderOptions}
                      placeholder="Select Purchase Order..."
                      searchable
                    />
                  )}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Line items will be auto-populated from PO
                </p>
              </div>
            )}

            <div>
              <Label htmlFor="billNumber">Supplier Bill No</Label>
              <Input
                id="billNumber"
                {...register('billNumber')}
                placeholder="Supplier's bill number"
              />
            </div>

            <div>
              <Label htmlFor="billDate">Bill Date</Label>
              <Controller
                name="billDate"
                control={control}
                render={({ field }) => (
                  <Input
                    type="date"
                    {...field}
                    value={field.value || ''}
                  />
                )}
              />
            </div>

            <div>
              <Label htmlFor="dueDate">Due Date</Label>
              <Controller
                name="dueDate"
                control={control}
                render={({ field }) => (
                  <Input
                    type="date"
                    {...field}
                    value={field.value || ''}
                  />
                )}
              />
            </div>
          </div>
        </TraditionalCard>

        {/* Import Details - Show only when isImport is checked */}
        {watchIsImport && (
          <TraditionalCard title="Import Purchase Details" className="border-2 border-blue-200 bg-blue-50/30">
            <div className="mb-4 flex items-center gap-2 text-blue-700">
              <Ship className="h-5 w-5" />
              <p className="text-sm font-medium">Additional fields for import purchases from outside India</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Shipping & Port Details */}
              <div>
                <Label htmlFor="portOfLoading">Port of Loading</Label>
                <Input
                  id="portOfLoading"
                  {...register('portOfLoading')}
                  placeholder="e.g., Shanghai Port"
                />
              </div>

              <div>
                <Label htmlFor="portOfDischarge">Port of Discharge</Label>
                <Input
                  id="portOfDischarge"
                  {...register('portOfDischarge')}
                  placeholder="e.g., JNPT Mumbai"
                />
              </div>

              <div>
                <Label htmlFor="countryOfOrigin">Country of Origin</Label>
                <Input
                  id="countryOfOrigin"
                  {...register('countryOfOrigin')}
                  placeholder="e.g., China, USA"
                />
              </div>

              {/* Shipping Terms & Transport */}
              <div>
                <Label htmlFor="shippingTerms">Shipping Terms (Incoterms)</Label>
                <Controller
                  name="shippingTerms"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      value={field.value || ''}
                      onChange={field.onChange}
                      options={[
                        { value: 'FOB', label: 'FOB - Free on Board' },
                        { value: 'CIF', label: 'CIF - Cost, Insurance & Freight' },
                        { value: 'CFR', label: 'CFR - Cost and Freight' },
                        { value: 'EXW', label: 'EXW - Ex Works' },
                        { value: 'DDP', label: 'DDP - Delivered Duty Paid' },
                        { value: 'DAP', label: 'DAP - Delivered at Place' },
                      ]}
                      placeholder="Select Incoterm"
                    />
                  )}
                />
              </div>

              <div>
                <Label htmlFor="vesselFlightNumber">Vessel/Flight Number</Label>
                <Input
                  id="vesselFlightNumber"
                  {...register('vesselFlightNumber')}
                  placeholder="e.g., MSC GAIA / AI-191"
                />
              </div>

              <div>
                <Label htmlFor="importLicenseNumber">Import License Number</Label>
                <Input
                  id="importLicenseNumber"
                  {...register('importLicenseNumber')}
                  placeholder="IEC/Import License No."
                />
              </div>

              {/* Bill of Lading Details */}
              <div>
                <Label htmlFor="billOfLadingNumber">Bill of Lading (B/L) Number</Label>
                <Input
                  id="billOfLadingNumber"
                  {...register('billOfLadingNumber')}
                  placeholder="B/L Number"
                />
              </div>

              <div>
                <Label htmlFor="billOfLadingDate">B/L Date</Label>
                <Controller
                  name="billOfLadingDate"
                  control={control}
                  render={({ field }) => (
                    <Input
                      type="date"
                      {...field}
                      value={field.value || ''}
                    />
                  )}
                />
              </div>

              {/* Currency & Exchange */}
              <div>
                <Label htmlFor="currency">Foreign Currency</Label>
                <Controller
                  name="currency"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      value={field.value || ''}
                      onChange={field.onChange}
                      options={[
                        { value: 'USD', label: 'USD - US Dollar' },
                        { value: 'EUR', label: 'EUR - Euro' },
                        { value: 'GBP', label: 'GBP - British Pound' },
                        { value: 'CNY', label: 'CNY - Chinese Yuan' },
                        { value: 'JPY', label: 'JPY - Japanese Yen' },
                        { value: 'AED', label: 'AED - UAE Dirham' },
                        { value: 'SGD', label: 'SGD - Singapore Dollar' },
                      ]}
                      placeholder="Select currency"
                    />
                  )}
                />
              </div>

              <div>
                <Label htmlFor="exchangeRate">Exchange Rate</Label>
                <Input
                  id="exchangeRate"
                  type="number"
                  step="0.0001"
                  {...register('exchangeRate', { valueAsNumber: true })}
                  placeholder="e.g., 83.25 (for USD to INR)"
                />
                <p className="text-xs text-gray-500 mt-1">
                  1 {watchCurrency || 'Foreign Currency'} = ? INR
                </p>
              </div>

              {/* Customs & Bill of Entry */}
              <div>
                <Label htmlFor="billOfEntryNumber">Bill of Entry Number</Label>
                <Input
                  id="billOfEntryNumber"
                  {...register('billOfEntryNumber')}
                  placeholder="Customs B/E Number"
                />
              </div>

              <div>
                <Label htmlFor="billOfEntryDate">Bill of Entry Date</Label>
                <Controller
                  name="billOfEntryDate"
                  control={control}
                  render={({ field }) => (
                    <Input
                      type="date"
                      {...field}
                      value={field.value || ''}
                    />
                  )}
                />
              </div>

              <div>
                <Label htmlFor="customsDuty">Customs Duty Amount (₹)</Label>
                <Input
                  id="customsDuty"
                  type="number"
                  step="0.01"
                  {...register('customsDuty', { valueAsNumber: true })}
                  placeholder="Total customs duty paid"
                />
              </div>
            </div>

            <div className="mt-4 p-3 bg-blue-100 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> These import details are required for customs clearance, duty calculation, 
                and compliance with DGFT (Directorate General of Foreign Trade) regulations.
              </p>
            </div>
          </TraditionalCard>
        )}

        {/* Line Items with Enhanced Features */}
        <TraditionalCard title="Purchase Line Items">
          <EnhancedLineItems
            items={watchLineItems || []}
            products={productOptions}
            onItemsChange={(items) => setValue('lineItems', items, { shouldValidate: true })}
            showAdvancedFields={true}
            accountOptions={accountOptions}
            fieldConfig={fieldConfig}
          />
        </TraditionalCard>

        {/* Totals Summary */}
        <TraditionalCard title="Invoice Totals">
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

        {/* Narration */}
        <TraditionalCard title="Additional Information">
          <div className="space-y-4">
            <div>
              <Label htmlFor="narration">Narration / Remarks</Label>
              <Textarea
                id="narration"
                {...register('narration')}
                placeholder="Additional notes or remarks..."
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="terms">Payment Terms</Label>
              <Textarea
                id="terms"
                {...register('terms')}
                placeholder="Payment terms and conditions..."
                rows={2}
              />
            </div>
          </div>
        </TraditionalCard>
      </form>
    </div>
  );
}