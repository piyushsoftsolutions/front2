import { useForm, Controller, useFieldArray } from 'react-hook-form@7.55.0';
import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Autocomplete, AutocompleteOption } from '../../../components/ui/autocomplete';
import { TraditionalCard } from '../../../components/TraditionalCard';
import { TraditionalHeader } from '../../../components/TraditionalHeader';
import { useCreateMaterialReceiptMutation, useUpdateMaterialReceiptMutation } from '../api/materialReceiptApi';
import { useGetSuppliersQuery } from '../../suppliers/api/suppliersApi';
import { useGetProductsQuery } from '../../products/api/productsApi';
import { useGetVehicleEntriesQuery } from '../../vehicle-in/api/vehicleInApi';
import { useGetPurchaseOrdersQuery } from '../../purchase-orders/api/purchaseOrdersApi';
import { useModuleShortcuts, useFormNavigation } from '../../../hooks/useModuleShortcuts';
import { useNumberingSeries } from '../../../hooks/useNumberingSeries';
import { toast } from 'sonner@2.0.3';
import { Save, X, Plus, Trash2, Link as LinkIcon } from 'lucide-react';
import type { MaterialReceipt, MaterialReceiptLineItem } from '../types/materialReceiptTypes';

interface MaterialReceiptFormData {
  mrnNumber: string;
  receiptDate: string;
  
  // Linking - MUST link to either Vehicle Entry OR Purchase Order
  linkType: 'vehicleEntry' | 'purchaseOrder';
  vehicleEntryId?: string;
  purchaseOrderId?: string;
  
  supplierId: string;
  invoiceNumber: string;
  invoiceDate: string;
  
  vehicleNumber?: string;
  driverName?: string;
  transporterId?: string;
  
  warehouseLocation: string;
  receivedBy: string;
  
  lineItems: MaterialReceiptLineItem[];
  
  status: 'draft' | 'pending_qc' | 'approved' | 'rejected';
  remarks?: string;
}

interface MaterialReceiptFormEnhancedProps {
  materialReceipt?: MaterialReceipt;
  onSuccess?: () => void;
}

const statusOptions: AutocompleteOption[] = [
  { value: 'draft', label: 'Draft' },
  { value: 'pending_qc', label: 'Pending QC' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
];

const linkTypeOptions: AutocompleteOption[] = [
  { value: 'vehicleEntry', label: 'Vehicle Entry' },
  { value: 'purchaseOrder', label: 'Purchase Order' },
];

const warehouseOptions: AutocompleteOption[] = [
  { value: 'main', label: 'Main Warehouse' },
  { value: 'warehouse_a', label: 'Warehouse A' },
  { value: 'warehouse_b', label: 'Warehouse B' },
  { value: 'warehouse_c', label: 'Warehouse C' },
];

export function MaterialReceiptFormEnhanced({ materialReceipt, onSuccess }: MaterialReceiptFormEnhancedProps) {
  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement>(null);
  const isEditMode = !!materialReceipt;
  const [selectedSeriesId, setSelectedSeriesId] = useState<string | null>(null);
  
  const [createMRN, { isLoading: isCreating }] = useCreateMaterialReceiptMutation();
  const [updateMRN, { isLoading: isUpdating }] = useUpdateMaterialReceiptMutation();
  
  // Fetch numbering series for this module
  const { series, getNextNumber, isLoading: seriesLoading } = useNumberingSeries({
    moduleType: 'material-receipt',
    enabled: !isEditMode, // Only fetch for new material receipts
  });
  
  // Fetch options
  const { data: suppliers = [] } = useGetSuppliersQuery();
  const { data: products = [] } = useGetProductsQuery();
  const { data: vehicleEntries = [] } = useGetVehicleEntriesQuery();
  const { data: purchaseOrders = [] } = useGetPurchaseOrdersQuery();

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isDirty },
  } = useForm<MaterialReceiptFormData>({
    defaultValues: {
      mrnNumber: '',
      receiptDate: new Date().toISOString().split('T')[0],
      linkType: 'vehicleEntry',
      supplierId: '',
      invoiceNumber: '',
      invoiceDate: new Date().toISOString().split('T')[0],
      warehouseLocation: 'main',
      receivedBy: '',
      lineItems: [],
      status: 'draft',
    },
  });

  const { fields, append, remove, update } = useFieldArray({
    control,
    name: 'lineItems',
  });

  // Watch form values
  const watchLinkType = watch('linkType');
  const watchVehicleEntryId = watch('vehicleEntryId');
  const watchPurchaseOrderId = watch('purchaseOrderId');
  const watchLineItems = watch('lineItems');

  // Load existing MRN data
  useEffect(() => {
    if (materialReceipt) {
      setValue('mrnNumber', materialReceipt.mrnNumber);
      setValue('receiptDate', materialReceipt.receiptDate);
      setValue('linkType', materialReceipt.linkType);
      setValue('vehicleEntryId', materialReceipt.vehicleEntryId);
      setValue('purchaseOrderId', materialReceipt.purchaseOrderId);
      setValue('supplierId', materialReceipt.supplierId);
      setValue('invoiceNumber', materialReceipt.invoiceNumber);
      setValue('invoiceDate', materialReceipt.invoiceDate);
      setValue('vehicleNumber', materialReceipt.vehicleNumber);
      setValue('driverName', materialReceipt.driverName);
      setValue('transporterId', materialReceipt.transporterId);
      setValue('warehouseLocation', materialReceipt.warehouseLocation);
      setValue('receivedBy', materialReceipt.receivedBy);
      setValue('status', materialReceipt.status);
      setValue('remarks', materialReceipt.remarks);
      
      if (materialReceipt.lineItems && materialReceipt.lineItems.length > 0) {
        setValue('lineItems', materialReceipt.lineItems);
      }
    }
  }, [materialReceipt, setValue]);

  // Auto-load data from Vehicle Entry
  useEffect(() => {
    if (watchLinkType === 'vehicleEntry' && watchVehicleEntryId && !isEditMode) {
      const selectedVehicle = vehicleEntries.find((v: any) => v.id === watchVehicleEntryId);
      if (selectedVehicle) {
        setValue('supplierId', selectedVehicle.supplierId || '');
        setValue('vehicleNumber', selectedVehicle.vehicleNumber || '');
        setValue('driverName', selectedVehicle.driverName || '');
        setValue('transporterId', selectedVehicle.transporterId || '');
        
        // Auto-populate line items from vehicle entry if available
        if (selectedVehicle.lineItems && selectedVehicle.lineItems.length > 0) {
          const convertedItems: MaterialReceiptLineItem[] = selectedVehicle.lineItems.map((item: any) => ({
            id: crypto.randomUUID(),
            productId: item.productId,
            productCode: item.productCode,
            productName: item.productName,
            description: item.description,
            hsnCode: item.hsnCode,
            orderedQuantity: item.quantity,
            receivedQuantity: item.quantity,
            acceptedQuantity: item.quantity,
            rejectedQuantity: 0,
            unit: item.unit,
            rate: item.rate,
            amount: item.quantity * (item.rate || 0),
          }));
          setValue('lineItems', convertedItems);
          toast.success('Line items loaded from Vehicle Entry');
        }
      }
    }
  }, [watchLinkType, watchVehicleEntryId, vehicleEntries, isEditMode, setValue]);

  // Auto-load data from Purchase Order
  useEffect(() => {
    if (watchLinkType === 'purchaseOrder' && watchPurchaseOrderId && !isEditMode) {
      const selectedPO = purchaseOrders.find((po: any) => po.id === watchPurchaseOrderId);
      if (selectedPO) {
        setValue('supplierId', selectedPO.supplierId || '');
        
        // Auto-populate line items from PO
        if (selectedPO.lineItems && selectedPO.lineItems.length > 0) {
          const convertedItems: MaterialReceiptLineItem[] = selectedPO.lineItems.map((item: any) => ({
            id: crypto.randomUUID(),
            productId: item.productId,
            productCode: item.productCode,
            productName: item.productName,
            description: item.description,
            hsnCode: item.hsnCode,
            orderedQuantity: item.quantity,
            receivedQuantity: item.quantity,
            acceptedQuantity: item.quantity,
            rejectedQuantity: 0,
            unit: item.unit,
            rate: item.rate,
            amount: item.quantity * (item.rate || 0),
          }));
          setValue('lineItems', convertedItems);
          toast.success('Line items loaded from Purchase Order');
        }
      }
    }
  }, [watchLinkType, watchPurchaseOrderId, purchaseOrders, isEditMode, setValue]);

  const onSubmit = async (data: MaterialReceiptFormData) => {
    try {
      // Validate linking
      if (data.linkType === 'vehicleEntry' && !data.vehicleEntryId) {
        toast.error('Please select a Vehicle Entry');
        return;
      }
      if (data.linkType === 'purchaseOrder' && !data.purchaseOrderId) {
        toast.error('Please select a Purchase Order');
        return;
      }

      if (!data.lineItems || data.lineItems.length === 0) {
        toast.error('Please add at least one line item');
        return;
      }

      const payload: Partial<MaterialReceipt> = {
        ...data,
        vehicleEntryId: data.linkType === 'vehicleEntry' ? data.vehicleEntryId : undefined,
        purchaseOrderId: data.linkType === 'purchaseOrder' ? data.purchaseOrderId : undefined,
      };

      if (isEditMode) {
        await updateMRN({ id: materialReceipt.id, ...payload }).unwrap();
        toast.success('Material Receipt updated successfully');
      } else {
        await createMRN(payload).unwrap();
        toast.success('Material Receipt created successfully');
      }

      if (onSuccess) {
        onSuccess();
      } else {
        navigate('/material-receipt');
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to save Material Receipt');
    }
  };

  const handleCancel = () => {
    if (isDirty) {
      if (confirm('You have unsaved changes. Are you sure you want to cancel?')) {
        navigate('/material-receipt');
      }
    } else {
      navigate('/material-receipt');
    }
  };

  const addLineItem = () => {
    const newItem: MaterialReceiptLineItem = {
      id: crypto.randomUUID(),
      productId: '',
      productName: '',
      description: '',
      receivedQuantity: 0,
      unit: 'PCS',
    };
    append(newItem);
  };

  const removeLineItem = (index: number) => {
    remove(index);
  };

  // Keyboard shortcuts
  useModuleShortcuts({
    handlers: {
      onSave: () => handleSubmit(onSubmit)(),
      onEscape: handleCancel,
    },
  });

  useFormNavigation(formRef);

  // Convert data to autocomplete options
  const supplierOptions: AutocompleteOption[] = suppliers.map((s: any) => ({
    value: s.id,
    label: `${s.code} - ${s.name}`,
    description: s.city,
  }));

  const productOptions: AutocompleteOption[] = products.map((p: any) => ({
    value: p.id,
    label: `${p.code} - ${p.name}`,
    description: p.category,
    data: p,
  }));

  const vehicleEntryOptions: AutocompleteOption[] = vehicleEntries
    .filter((v: any) => v.status === 'approved' || v.status === 'pending')
    .map((v: any) => ({
      value: v.id,
      label: `${v.vehicleNumber || 'N/A'} - ${v.supplierName || ''}`,
      description: `Date: ${v.entryDate}`,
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
        title={isEditMode ? 'Edit Material Receipt' : 'New Material Receipt Note'}
        subtitle={isEditMode ? `MRN No: ${materialReceipt.mrnNumber}` : 'Create material receipt from Vehicle Entry or Purchase Order'}
        actions={
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleCancel}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSubmit(onSubmit)} disabled={isCreating || isUpdating}>
              <Save className="h-4 w-4 mr-2" />
              {isEditMode ? 'Update' : 'Save'} MRN
            </Button>
          </div>
        }
      />

      <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Details */}
        <TraditionalCard title="Basic Details">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="mrnNumber">MRN Number</Label>
              <Input
                id="mrnNumber"
                {...register('mrnNumber', { required: 'MRN number is required' })}
                placeholder="Auto-generated or manual"
              />
              {errors.mrnNumber && (
                <p className="text-sm text-red-600 mt-1">{errors.mrnNumber.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="receiptDate">Receipt Date</Label>
              <Controller
                name="receiptDate"
                control={control}
                rules={{ required: 'Receipt date is required' }}
                render={({ field }) => (
                  <Input
                    type="date"
                    {...field}
                    value={field.value || ''}
                  />
                )}
              />
              {errors.receiptDate && (
                <p className="text-sm text-red-600 mt-1">{errors.receiptDate.message}</p>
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
          </div>
        </TraditionalCard>

        {/* Document Linking - REQUIRED */}
        <TraditionalCard 
          title="Document Linking (Required)" 
          icon={<LinkIcon className="h-5 w-5" style={{ color: 'var(--color-accent)' }} />}
        >
          <div className="bg-yellow-50 border border-yellow-200 rounded p-3 mb-4">
            <p className="text-sm text-yellow-800">
              ⚠️ Material Receipt must be linked to either a Vehicle Entry OR a Purchase Order
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="linkType">Link Type *</Label>
              <Controller
                name="linkType"
                control={control}
                rules={{ required: 'Link type is required' }}
                render={({ field }) => (
                  <Autocomplete
                    value={field.value}
                    onChange={field.onChange}
                    options={linkTypeOptions}
                    placeholder="Select link type"
                  />
                )}
              />
              {errors.linkType && (
                <p className="text-sm text-red-600 mt-1">{errors.linkType.message}</p>
              )}
            </div>

            {watchLinkType === 'vehicleEntry' && (
              <div>
                <Label htmlFor="vehicleEntryId">Vehicle Entry *</Label>
                <Controller
                  name="vehicleEntryId"
                  control={control}
                  rules={{ required: 'Vehicle Entry is required' }}
                  render={({ field }) => (
                    <Autocomplete
                      value={field.value || ''}
                      onChange={field.onChange}
                      options={vehicleEntryOptions}
                      placeholder="Select Vehicle Entry..."
                      searchable
                    />
                  )}
                />
                {errors.vehicleEntryId && (
                  <p className="text-sm text-red-600 mt-1">{errors.vehicleEntryId.message}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  Data will be auto-populated from Vehicle Entry
                </p>
              </div>
            )}

            {watchLinkType === 'purchaseOrder' && (
              <div>
                <Label htmlFor="purchaseOrderId">Purchase Order *</Label>
                <Controller
                  name="purchaseOrderId"
                  control={control}
                  rules={{ required: 'Purchase Order is required' }}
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
                {errors.purchaseOrderId && (
                  <p className="text-sm text-red-600 mt-1">{errors.purchaseOrderId.message}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  Data will be auto-populated from Purchase Order
                </p>
              </div>
            )}
          </div>
        </TraditionalCard>

        {/* Supplier & Invoice Details */}
        <TraditionalCard title="Supplier & Invoice Details">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              <Label htmlFor="invoiceNumber">Supplier Invoice No *</Label>
              <Input
                id="invoiceNumber"
                {...register('invoiceNumber', { required: 'Invoice number is required' })}
                placeholder="Supplier's invoice number"
              />
              {errors.invoiceNumber && (
                <p className="text-sm text-red-600 mt-1">{errors.invoiceNumber.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="invoiceDate">Invoice Date</Label>
              <Controller
                name="invoiceDate"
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
              <Label htmlFor="warehouseLocation">Warehouse Location</Label>
              <Controller
                name="warehouseLocation"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    value={field.value}
                    onChange={field.onChange}
                    options={warehouseOptions}
                    placeholder="Select warehouse"
                  />
                )}
              />
            </div>

            <div>
              <Label htmlFor="receivedBy">Received By *</Label>
              <Input
                id="receivedBy"
                {...register('receivedBy', { required: 'Received by is required' })}
                placeholder="Name of person receiving"
              />
              {errors.receivedBy && (
                <p className="text-sm text-red-600 mt-1">{errors.receivedBy.message}</p>
              )}
            </div>
          </div>
        </TraditionalCard>

        {/* Vehicle Details (if linked to Vehicle Entry) */}
        {watchLinkType === 'vehicleEntry' && (
          <TraditionalCard title="Vehicle & Transport Details">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="vehicleNumber">Vehicle Number</Label>
                <Input
                  id="vehicleNumber"
                  {...register('vehicleNumber')}
                  placeholder="Vehicle registration number"
                />
              </div>

              <div>
                <Label htmlFor="driverName">Driver Name</Label>
                <Input
                  id="driverName"
                  {...register('driverName')}
                  placeholder="Driver's name"
                />
              </div>

              <div>
                <Label htmlFor="transporterId">Transporter</Label>
                <Input
                  id="transporterId"
                  {...register('transporterId')}
                  placeholder="Transporter ID/Name"
                />
              </div>
            </div>
          </TraditionalCard>
        )}

        {/* Line Items */}
        <TraditionalCard 
          title="Material Receipt Line Items"
          actions={
            <Button type="button" size="sm" onClick={addLineItem}>
              <Plus className="h-4 w-4 mr-2" />
              Add Item
            </Button>
          }
        >
          {fields.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No items added yet. Click "Add Item" to start.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border p-2 text-left text-sm">#</th>
                    <th className="border p-2 text-left text-sm">Product *</th>
                    <th className="border p-2 text-left text-sm">Description</th>
                    <th className="border p-2 text-left text-sm">Ordered Qty</th>
                    <th className="border p-2 text-left text-sm">Received Qty *</th>
                    <th className="border p-2 text-left text-sm">Accepted Qty</th>
                    <th className="border p-2 text-left text-sm">Rejected Qty</th>
                    <th className="border p-2 text-left text-sm">Unit</th>
                    <th className="border p-2 text-left text-sm">Batch No</th>
                    <th className="border p-2 text-left text-sm">Godown</th>
                    <th className="border p-2 text-center text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {fields.map((field, index) => (
                    <tr key={field.id}>
                      <td className="border p-2 text-sm">{index + 1}</td>
                      <td className="border p-2">
                        <Controller
                          name={`lineItems.${index}.productId`}
                          control={control}
                          rules={{ required: 'Product is required' }}
                          render={({ field }) => (
                            <Autocomplete
                              value={field.value}
                              onChange={(value) => {
                                field.onChange(value);
                                const product = products.find((p: any) => p.id === value);
                                if (product) {
                                  setValue(`lineItems.${index}.productName`, product.name);
                                  setValue(`lineItems.${index}.productCode`, product.code);
                                  setValue(`lineItems.${index}.unit`, product.unit || 'PCS');
                                  setValue(`lineItems.${index}.hsnCode`, product.hsnCode);
                                }
                              }}
                              options={productOptions}
                              placeholder="Select product..."
                              searchable
                            />
                          )}
                        />
                      </td>
                      <td className="border p-2">
                        <Input
                          {...register(`lineItems.${index}.description`)}
                          placeholder="Description"
                        />
                      </td>
                      <td className="border p-2">
                        <Input
                          type="number"
                          {...register(`lineItems.${index}.orderedQuantity`, { valueAsNumber: true })}
                          placeholder="0"
                          readOnly
                          className="bg-gray-50"
                        />
                      </td>
                      <td className="border p-2">
                        <Input
                          type="number"
                          step="0.01"
                          {...register(`lineItems.${index}.receivedQuantity`, { 
                            required: 'Required',
                            valueAsNumber: true,
                            min: 0
                          })}
                          placeholder="0"
                        />
                      </td>
                      <td className="border p-2">
                        <Input
                          type="number"
                          step="0.01"
                          {...register(`lineItems.${index}.acceptedQuantity`, { valueAsNumber: true })}
                          placeholder="0"
                        />
                      </td>
                      <td className="border p-2">
                        <Input
                          type="number"
                          step="0.01"
                          {...register(`lineItems.${index}.rejectedQuantity`, { valueAsNumber: true })}
                          placeholder="0"
                        />
                      </td>
                      <td className="border p-2">
                        <Input
                          {...register(`lineItems.${index}.unit`)}
                          placeholder="Unit"
                        />
                      </td>
                      <td className="border p-2">
                        <Input
                          {...register(`lineItems.${index}.batchNumber`)}
                          placeholder="Batch"
                        />
                      </td>
                      <td className="border p-2">
                        <Input
                          {...register(`lineItems.${index}.godownLocation`)}
                          placeholder="Location"
                        />
                      </td>
                      <td className="border p-2 text-center">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeLineItem(index)}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </TraditionalCard>

        {/* Remarks */}
        <TraditionalCard title="Additional Information">
          <div>
            <Label htmlFor="remarks">Remarks / Notes</Label>
            <Textarea
              id="remarks"
              {...register('remarks')}
              placeholder="Additional notes or remarks..."
              rows={3}
            />
          </div>
        </TraditionalCard>
      </form>
    </div>
  );
}