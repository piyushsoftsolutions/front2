import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { X, Plus, Trash2, Save, Calculator, Calendar as CalendarIcon, ChevronDown, Globe, Package } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { DatePicker } from '../ui/date-picker';
import { Separator } from '../ui/separator';
import { ScrollArea } from '../ui/scroll-area';
import { Badge } from '../ui/badge';
import { Autocomplete } from '../ui/autocomplete';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Card } from '../ui/card';
import { toast } from 'sonner@2.0.3';
import { useGetCustomersOptionsQuery } from '../../features/customers/api/customersApi';
import { useGetProductsOptionsQuery } from '../../features/products/api/productsApi';
import { getTodayString, addDays, formatLocalDate } from '../../utils/dateHelpers';

interface LineItem {
  id: string;
  productId: string;
  description: string;
  hsnCode: string;
  quantity: number;
  unit: string;
  rate: number;
  amount: number;
  discountPercent: number;
  discountAmount: number;
  taxableAmount: number;
  taxType: string;
  taxRate: number;
  cgst: number;
  sgst: number;
  igst: number;
  taxAmount: number;
  totalAmount: number;
  tdsPercent: number;
  tdsAmount: number;
}

interface InvoiceFormData {
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  customerId: string;
  customerName: string;
  customerGSTIN: string;
  customerState: string;
  poNumber: string;
  status: string;
  invoiceType: 'domestic' | 'export';
  gstTreatment: 'intra_state' | 'inter_state' | 'export';
  salespersonId?: string;
  commission?: number;
  brokerId?: string;
  brokerage?: number;
  // Export fields
  portOfLoading?: string;
  portOfDischarge?: string;
  countryOfDestination?: string;
  shippingTerms?: string;
  exportLicenseNumber?: string;
  currency?: string;
  exchangeRate?: number;
  lineItems: LineItem[];
  roundOff: number;
  notes: string;
  terms: string;
}

interface MobileInvoiceFormProps {
  onClose: () => void;
  onSave: (data: any) => void;
  initialData?: Partial<InvoiceFormData>;
}

const TAX_TYPES = [
  { value: 'gst_0', label: 'GST 0%', rate: 0 },
  { value: 'gst_5', label: 'GST 5%', rate: 5 },
  { value: 'gst_12', label: 'GST 12%', rate: 12 },
  { value: 'gst_18', label: 'GST 18%', rate: 18 },
  { value: 'gst_28', label: 'GST 28%', rate: 28 },
  { value: 'exempt', label: 'Exempt', rate: 0 },
];

const UNITS = ['pcs', 'kg', 'ltr', 'mtr', 'box', 'dozen', 'set'];

export function MobileInvoiceForm({ onClose, onSave, initialData }: MobileInvoiceFormProps) {
  const enableSalesperson = localStorage.getItem('enableSalesperson') === 'true';
  const enableBroker = localStorage.getItem('enableBroker') === 'true';
  const companyState = 'Maharashtra'; // Get from Redux

  // RTK Query hooks
  const { data: customerOptions = [], isLoading: customersLoading } = useGetCustomersOptionsQuery();
  const { data: productOptions = [], isLoading: productsLoading } = useGetProductsOptionsQuery();

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<InvoiceFormData>({
    defaultValues: {
      invoiceNumber: initialData?.invoiceNumber || 'INV-' + Date.now().toString().slice(-4),
      invoiceDate: initialData?.invoiceDate || getTodayString(),
      dueDate: initialData?.dueDate || formatLocalDate(addDays(new Date(), 30)),
      customerId: initialData?.customerId || '',
      customerName: initialData?.customerName || '',
      customerGSTIN: initialData?.customerGSTIN || '',
      customerState: initialData?.customerState || '',
      poNumber: initialData?.poNumber || '',
      status: initialData?.status || 'draft',
      invoiceType: initialData?.invoiceType || 'domestic',
      gstTreatment: initialData?.gstTreatment || 'intra_state',
      salespersonId: initialData?.salespersonId || '',
      commission: initialData?.commission || 0,
      brokerId: initialData?.brokerId || '',
      brokerage: initialData?.brokerage || 0,
      portOfLoading: initialData?.portOfLoading || '',
      portOfDischarge: initialData?.portOfDischarge || '',
      countryOfDestination: initialData?.countryOfDestination || '',
      shippingTerms: initialData?.shippingTerms || 'FOB',
      exportLicenseNumber: initialData?.exportLicenseNumber || '',
      currency: initialData?.currency || 'INR',
      exchangeRate: initialData?.exchangeRate || 1,
      lineItems: initialData?.lineItems || [],
      roundOff: initialData?.roundOff || 0,
      notes: initialData?.notes || '',
      terms: initialData?.terms || 'Net 30',
    },
  });

  const [lineItems, setLineItems] = useState<LineItem[]>(initialData?.lineItems || []);
  const [activeTab, setActiveTab] = useState('basic');

  const invoiceType = watch('invoiceType');
  const gstTreatment = watch('gstTreatment');
  const customerState = watch('customerState');

  // Auto-determine GST treatment based on customer state
  useEffect(() => {
    if (invoiceType === 'export') {
      setValue('gstTreatment', 'export');
    } else if (customerState) {
      if (customerState === companyState) {
        setValue('gstTreatment', 'intra_state');
      } else {
        setValue('gstTreatment', 'inter_state');
      }
    }
  }, [customerState, invoiceType, companyState, setValue]);

  const addLineItem = () => {
    const newItem: LineItem = {
      id: Date.now().toString(),
      productId: '',
      description: '',
      hsnCode: '',
      quantity: 1,
      unit: 'pcs',
      rate: 0,
      amount: 0,
      discountPercent: 0,
      discountAmount: 0,
      taxableAmount: 0,
      taxType: 'gst_18',
      taxRate: 18,
      cgst: 0,
      sgst: 0,
      igst: 0,
      taxAmount: 0,
      totalAmount: 0,
      tdsPercent: 0,
      tdsAmount: 0,
    };
    setLineItems([...lineItems, newItem]);
  };

  const removeLineItem = (id: string) => {
    setLineItems(lineItems.filter(item => item.id !== id));
  };

  const updateLineItem = (id: string, field: keyof LineItem, value: any) => {
    setLineItems(items =>
      items.map(item => {
        if (item.id === id) {
          const updated = { ...item, [field]: value };

          // Recalculate amounts
          if (field === 'quantity' || field === 'rate') {
            updated.amount = updated.quantity * updated.rate;
          }

          if (field === 'discountPercent') {
            updated.discountAmount = (updated.amount * updated.discountPercent) / 100;
          }

          updated.taxableAmount = updated.amount - updated.discountAmount;

          // Calculate tax based on GST treatment
          if (gstTreatment === 'intra_state') {
            // CGST + SGST
            updated.cgst = (updated.taxableAmount * updated.taxRate) / 200;
            updated.sgst = (updated.taxableAmount * updated.taxRate) / 200;
            updated.igst = 0;
            updated.taxAmount = updated.cgst + updated.sgst;
          } else if (gstTreatment === 'inter_state') {
            // IGST
            updated.cgst = 0;
            updated.sgst = 0;
            updated.igst = (updated.taxableAmount * updated.taxRate) / 100;
            updated.taxAmount = updated.igst;
          } else {
            // Export - no tax
            updated.cgst = 0;
            updated.sgst = 0;
            updated.igst = 0;
            updated.taxAmount = 0;
          }

          // Calculate TDS if applicable
          if (updated.tdsPercent > 0) {
            updated.tdsAmount = (updated.taxableAmount * updated.tdsPercent) / 100;
          }

          updated.totalAmount = updated.taxableAmount + updated.taxAmount - updated.tdsAmount;

          return updated;
        }
        return item;
      })
    );
  };

  const handleProductSelect = (itemId: string, productId: string) => {
    const product = productOptions.find(p => p.value === productId);
    if (product) {
      updateLineItem(itemId, 'productId', productId);
      updateLineItem(itemId, 'description', product.label);
      updateLineItem(itemId, 'hsnCode', product.hsnCode || '');
      updateLineItem(itemId, 'rate', product.salePrice || 0);
      updateLineItem(itemId, 'unit', product.unit || 'pcs');
    }
  };

  const handleCustomerSelect = (customerId: string) => {
    const customer = customerOptions.find(c => c.value === customerId);
    if (customer) {
      setValue('customerId', customerId);
      setValue('customerName', customer.label);
      setValue('customerGSTIN', customer.gstin || '');
      setValue('customerState', customer.state || '');
    }
  };

  const calculateTotals = () => {
    const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
    const totalDiscount = lineItems.reduce((sum, item) => sum + item.discountAmount, 0);
    const taxableAmount = subtotal - totalDiscount;
    const cgst = lineItems.reduce((sum, item) => sum + item.cgst, 0);
    const sgst = lineItems.reduce((sum, item) => sum + item.sgst, 0);
    const igst = lineItems.reduce((sum, item) => sum + item.igst, 0);
    const totalTax = cgst + sgst + igst;
    const totalTDS = lineItems.reduce((sum, item) => sum + item.tdsAmount, 0);
    const roundOff = watch('roundOff') || 0;
    const grandTotal = taxableAmount + totalTax - totalTDS + roundOff;

    return {
      subtotal,
      totalDiscount,
      taxableAmount,
      cgst,
      sgst,
      igst,
      totalTax,
      totalTDS,
      roundOff,
      grandTotal,
    };
  };

  const totals = calculateTotals();

  const onSubmit = (data: InvoiceFormData) => {
    if (lineItems.length === 0) {
      toast.error('Please add at least one item');
      return;
    }

    const invoiceData = {
      ...data,
      lineItems,
      totals,
    };

    onSave(invoiceData);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Header */}
      <div className="sticky top-0 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 text-white p-4 z-20">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg">Sales Invoice</h2>
            <p className="text-xs opacity-90 mt-1">{watch('invoiceNumber')}</p>
          </div>
          <Button type="button" variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-white/20">
            <X className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <TabsList className="w-full grid grid-cols-4 bg-white border-b border-orange-200 rounded-none">
          <TabsTrigger value="basic" className="text-xs">Basic</TabsTrigger>
          <TabsTrigger value="items" className="text-xs">
            Items
            {lineItems.length > 0 && <Badge variant="secondary" className="ml-1 h-4 text-[10px]">{lineItems.length}</Badge>}
          </TabsTrigger>
          <TabsTrigger value="additional" className="text-xs">Additional</TabsTrigger>
          <TabsTrigger value="summary" className="text-xs">Summary</TabsTrigger>
        </TabsList>

        <ScrollArea className="flex-1">
          {/* BASIC TAB */}
          <TabsContent value="basic" className="p-4 space-y-4 mt-0">
            {/* Invoice Details Card */}
            <Card className="p-4 border-orange-200 space-y-3">
              <div className="text-sm text-orange-600 mb-2">Invoice Details</div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="invoiceNumber" className="text-xs">Invoice Number</Label>
                  <Input
                    id="invoiceNumber"
                    {...register('invoiceNumber', { required: true })}
                    className="h-9"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="invoiceDate" className="text-xs">Invoice Date</Label>
                  <Controller
                    name="invoiceDate"
                    control={control}
                    rules={{ required: true }}
                    render={({ field }) => (
                      <DatePicker
                        date={field.value ? new Date(field.value) : undefined}
                        onDateChange={(date) => field.onChange(date ? formatLocalDate(date) : '')}
                        className="h-9"
                      />
                    )}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="dueDate" className="text-xs">Due Date</Label>
                  <Controller
                    name="dueDate"
                    control={control}
                    render={({ field }) => (
                      <DatePicker
                        date={field.value ? new Date(field.value) : undefined}
                        onDateChange={(date) => field.onChange(date ? formatLocalDate(date) : '')}
                        className="h-9"
                      />
                    )}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status" className="text-xs">Status</Label>
                  <Controller
                    name="status"
                    control={control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="h-9">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="draft">Draft</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="paid">Paid</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="poNumber" className="text-xs">PO Number (Optional)</Label>
                <Input
                  id="poNumber"
                  {...register('poNumber')}
                  placeholder="Customer PO reference"
                  className="h-9"
                />
              </div>
            </Card>

            {/* Customer Details Card */}
            <Card className="p-4 border-orange-200 space-y-3">
              <div className="text-sm text-orange-600 mb-2">Customer Details</div>

              <div className="space-y-2">
                <Label htmlFor="customerId" className="text-xs">Customer *</Label>
                <Controller
                  name="customerId"
                  control={control}
                  rules={{ required: true }}
                  render={({ field }) => (
                    <Autocomplete
                      options={customerOptions}
                      value={field.value}
                      onChange={(value) => {
                        field.onChange(value);
                        handleCustomerSelect(value);
                      }}
                      placeholder="Search customer..."
                      isLoading={customersLoading}
                      className="h-9"
                    />
                  )}
                />
                {errors.customerId && <span className="text-xs text-red-600">Customer is required</span>}
              </div>

              {watch('customerName') && (
                <div className="bg-orange-50 p-3 rounded-lg space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Name:</span>
                    <span className="font-medium">{watch('customerName')}</span>
                  </div>
                  {watch('customerGSTIN') && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">GSTIN:</span>
                      <span className="font-medium">{watch('customerGSTIN')}</span>
                    </div>
                  )}
                  {watch('customerState') && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">State:</span>
                      <span className="font-medium">{watch('customerState')}</span>
                    </div>
                  )}
                </div>
              )}
            </Card>

            {/* Invoice Type Card */}
            <Card className="p-4 border-orange-200 space-y-3">
              <div className="text-sm text-orange-600 mb-2">Invoice Type</div>

              <div className="space-y-2">
                <Label className="text-xs">Type</Label>
                <Controller
                  name="invoiceType"
                  control={control}
                  render={({ field }) => (
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        type="button"
                        variant={field.value === 'domestic' ? 'default' : 'outline'}
                        className={field.value === 'domestic' ? 'bg-orange-600' : ''}
                        onClick={() => field.onChange('domestic')}
                      >
                        Domestic
                      </Button>
                      <Button
                        type="button"
                        variant={field.value === 'export' ? 'default' : 'outline'}
                        className={field.value === 'export' ? 'bg-orange-600' : ''}
                        onClick={() => field.onChange('export')}
                      >
                        <Globe className="h-4 w-4 mr-1" />
                        Export
                      </Button>
                    </div>
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs">GST Treatment</Label>
                <Controller
                  name="gstTreatment"
                  control={control}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange} disabled={invoiceType === 'export'}>
                      <SelectTrigger className="h-9">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="intra_state">Intra-State (CGST+SGST)</SelectItem>
                        <SelectItem value="inter_state">Inter-State (IGST)</SelectItem>
                        <SelectItem value="export">Export (No Tax)</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              {gstTreatment === 'intra_state' && (
                <div className="bg-green-50 p-2 rounded text-xs text-green-700">
                  CGST + SGST will be applied
                </div>
              )}
              {gstTreatment === 'inter_state' && (
                <div className="bg-blue-50 p-2 rounded text-xs text-blue-700">
                  IGST will be applied
                </div>
              )}
              {gstTreatment === 'export' && (
                <div className="bg-purple-50 p-2 rounded text-xs text-purple-700">
                  No GST (Export invoice)
                </div>
              )}
            </Card>
          </TabsContent>

          {/* ITEMS TAB */}
          <TabsContent value="items" className="p-4 space-y-3 mt-0">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm text-orange-600">Line Items</div>
              <Button type="button" size="sm" onClick={addLineItem} className="bg-gradient-to-r from-orange-600 to-amber-600 h-8">
                <Plus className="h-4 w-4 mr-1" />
                Add Item
              </Button>
            </div>

            {lineItems.length === 0 ? (
              <Card className="p-8 border-orange-200 text-center">
                <Package className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-sm text-gray-600">No items added yet</p>
                <p className="text-xs text-gray-500 mt-1">Tap "Add Item" to start</p>
              </Card>
            ) : (
              <div className="space-y-3">
                {lineItems.map((item, index) => (
                  <Card key={item.id} className="p-3 border-orange-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">Item {index + 1}</Badge>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeLineItem(item.id)}
                        className="text-red-600 hover:bg-red-50 h-7 w-7 p-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Product Selection */}
                    <div className="space-y-2">
                      <Label className="text-xs">Product</Label>
                      <Autocomplete
                        options={productOptions}
                        value={item.productId}
                        onChange={(value) => handleProductSelect(item.id, value)}
                        placeholder="Search product..."
                        isLoading={productsLoading}
                        className="h-9"
                      />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                      <Label className="text-xs">Description</Label>
                      <Input
                        value={item.description}
                        onChange={(e) => updateLineItem(item.id, 'description', e.target.value)}
                        placeholder="Item description"
                        className="h-9"
                      />
                    </div>

                    {/* HSN Code */}
                    <div className="space-y-2">
                      <Label className="text-xs">HSN Code</Label>
                      <Input
                        value={item.hsnCode}
                        onChange={(e) => updateLineItem(item.id, 'hsnCode', e.target.value)}
                        placeholder="HSN/SAC code"
                        className="h-9"
                      />
                    </div>

                    {/* Quantity, Unit, Rate */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="space-y-2">
                        <Label className="text-xs">Qty</Label>
                        <Input
                          type="number"
                          min="0"
                          step="0.01"
                          value={item.quantity}
                          onChange={(e) => updateLineItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                          className="h-9"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs">Unit</Label>
                        <Select value={item.unit} onValueChange={(value) => updateLineItem(item.id, 'unit', value)}>
                          <SelectTrigger className="h-9">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {UNITS.map(unit => (
                              <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs">Rate</Label>
                        <Input
                          type="number"
                          min="0"
                          step="0.01"
                          value={item.rate}
                          onChange={(e) => updateLineItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
                          className="h-9"
                        />
                      </div>
                    </div>

                    {/* Amount */}
                    <div className="space-y-2">
                      <Label className="text-xs">Amount</Label>
                      <Input
                        type="number"
                        value={item.amount.toFixed(2)}
                        disabled
                        className="h-9 bg-gray-50"
                      />
                    </div>

                    {/* Discount */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label className="text-xs">Discount %</Label>
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          step="0.01"
                          value={item.discountPercent}
                          onChange={(e) => updateLineItem(item.id, 'discountPercent', parseFloat(e.target.value) || 0)}
                          className="h-9"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs">Discount Amt</Label>
                        <Input
                          type="number"
                          value={item.discountAmount.toFixed(2)}
                          disabled
                          className="h-9 bg-gray-50"
                        />
                      </div>
                    </div>

                    {/* Tax Type */}
                    <div className="space-y-2">
                      <Label className="text-xs">Tax Type</Label>
                      <Select
                        value={item.taxType}
                        onValueChange={(value) => {
                          const taxConfig = TAX_TYPES.find(t => t.value === value);
                          updateLineItem(item.id, 'taxType', value);
                          updateLineItem(item.id, 'taxRate', taxConfig?.rate || 0);
                        }}
                      >
                        <SelectTrigger className="h-9">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {TAX_TYPES.map(tax => (
                            <SelectItem key={tax.value} value={tax.value}>{tax.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Tax Breakdown */}
                    <div className="bg-blue-50 p-2 rounded space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span>Taxable Amount:</span>
                        <span>₹{item.taxableAmount.toFixed(2)}</span>
                      </div>
                      {gstTreatment === 'intra_state' && (
                        <>
                          <div className="flex justify-between">
                            <span>CGST ({item.taxRate / 2}%):</span>
                            <span>₹{item.cgst.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>SGST ({item.taxRate / 2}%):</span>
                            <span>₹{item.sgst.toFixed(2)}</span>
                          </div>
                        </>
                      )}
                      {gstTreatment === 'inter_state' && (
                        <div className="flex justify-between">
                          <span>IGST ({item.taxRate}%):</span>
                          <span>₹{item.igst.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between font-medium pt-1 border-t border-blue-200">
                        <span>Total:</span>
                        <span>₹{item.totalAmount.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* TDS (Optional) */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label className="text-xs">TDS %</Label>
                        <Input
                          type="number"
                          min="0"
                          max="30"
                          step="0.01"
                          value={item.tdsPercent}
                          onChange={(e) => updateLineItem(item.id, 'tdsPercent', parseFloat(e.target.value) || 0)}
                          className="h-9"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs">TDS Amount</Label>
                        <Input
                          type="number"
                          value={item.tdsAmount.toFixed(2)}
                          disabled
                          className="h-9 bg-gray-50"
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* ADDITIONAL TAB */}
          <TabsContent value="additional" className="p-4 space-y-4 mt-0">
            {/* Export Details (if export invoice) */}
            {invoiceType === 'export' && (
              <Card className="p-4 border-orange-200 space-y-3">
                <div className="text-sm text-orange-600 mb-2 flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Export Details
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label className="text-xs">Currency</Label>
                    <Controller
                      name="currency"
                      control={control}
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger className="h-9">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="INR">INR</SelectItem>
                            <SelectItem value="USD">USD</SelectItem>
                            <SelectItem value="EUR">EUR</SelectItem>
                            <SelectItem value="GBP">GBP</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Exchange Rate</Label>
                    <Input
                      type="number"
                      step="0.01"
                      {...register('exchangeRate')}
                      className="h-9"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs">Shipping Terms</Label>
                  <Controller
                    name="shippingTerms"
                    control={control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="h-9">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="FOB">FOB</SelectItem>
                          <SelectItem value="CIF">CIF</SelectItem>
                          <SelectItem value="CFR">CFR</SelectItem>
                          <SelectItem value="EXW">EXW</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs">Port of Loading</Label>
                  <Input {...register('portOfLoading')} placeholder="e.g., Mumbai" className="h-9" />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs">Port of Discharge</Label>
                  <Input {...register('portOfDischarge')} placeholder="e.g., Singapore" className="h-9" />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs">Country of Destination</Label>
                  <Input {...register('countryOfDestination')} placeholder="e.g., USA" className="h-9" />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs">Export License Number</Label>
                  <Input {...register('exportLicenseNumber')} className="h-9" />
                </div>
              </Card>
            )}

            {/* Salesperson (if enabled) */}
            {enableSalesperson && (
              <Card className="p-4 border-orange-200 space-y-3">
                <div className="text-sm text-orange-600 mb-2">Salesperson</div>
                <div className="space-y-2">
                  <Label className="text-xs">Salesperson</Label>
                  <Input {...register('salespersonId')} placeholder="Select salesperson" className="h-9" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Commission %</Label>
                  <Input
                    type="number"
                    min="0"
                    step="0.01"
                    {...register('commission')}
                    className="h-9"
                  />
                </div>
              </Card>
            )}

            {/* Broker (if enabled) */}
            {enableBroker && (
              <Card className="p-4 border-orange-200 space-y-3">
                <div className="text-sm text-orange-600 mb-2">Broker</div>
                <div className="space-y-2">
                  <Label className="text-xs">Broker</Label>
                  <Input {...register('brokerId')} placeholder="Select broker" className="h-9" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Brokerage</Label>
                  <Input
                    type="number"
                    min="0"
                    step="0.01"
                    {...register('brokerage')}
                    className="h-9"
                  />
                </div>
              </Card>
            )}

            {/* Terms & Notes */}
            <Card className="p-4 border-orange-200 space-y-3">
              <div className="text-sm text-orange-600 mb-2">Terms & Notes</div>
              <div className="space-y-2">
                <Label className="text-xs">Payment Terms</Label>
                <Input {...register('terms')} placeholder="e.g., Net 30" className="h-9" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Notes</Label>
                <textarea
                  {...register('notes')}
                  placeholder="Additional notes..."
                  className="w-full min-h-[80px] px-3 py-2 border border-orange-200 rounded-md text-sm resize-none focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </Card>
          </TabsContent>

          {/* SUMMARY TAB */}
          <TabsContent value="summary" className="p-4 space-y-4 mt-0">
            <Card className="p-4 border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50">
              <div className="flex items-center gap-2 mb-4">
                <Calculator className="h-5 w-5 text-green-600" />
                <div className="text-sm text-green-600 font-medium">Invoice Summary</div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-medium">₹{totals.subtotal.toFixed(2)}</span>
                </div>

                {totals.totalDiscount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Discount:</span>
                    <span className="text-red-600">-₹{totals.totalDiscount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-gray-600">Taxable Amount:</span>
                  <span className="font-medium">₹{totals.taxableAmount.toFixed(2)}</span>
                </div>

                <Separator />

                {gstTreatment === 'intra_state' && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-600">CGST:</span>
                      <span>₹{totals.cgst.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">SGST:</span>
                      <span>₹{totals.sgst.toFixed(2)}</span>
                    </div>
                  </>
                )}

                {gstTreatment === 'inter_state' && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">IGST:</span>
                    <span>₹{totals.igst.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-gray-600">Total Tax:</span>
                  <span className="font-medium">₹{totals.totalTax.toFixed(2)}</span>
                </div>

                {totals.totalTDS > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">TDS Deducted:</span>
                    <span className="text-red-600">-₹{totals.totalTDS.toFixed(2)}</span>
                  </div>
                )}

                <Separator />

                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Round Off:</span>
                  <Input
                    type="number"
                    step="0.01"
                    {...register('roundOff')}
                    className="w-24 h-8 text-right"
                  />
                </div>

                <Separator className="bg-green-300" />

                <div className="flex justify-between text-lg text-green-600 font-semibold pt-2">
                  <span>Grand Total:</span>
                  <span>₹{totals.grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </Card>

            {/* Items Summary */}
            <Card className="p-4 border-orange-200">
              <div className="text-sm text-orange-600 mb-3">Items Summary</div>
              <div className="space-y-2">
                {lineItems.map((item, index) => (
                  <div key={item.id} className="flex justify-between text-sm py-2 border-b border-orange-100 last:border-0">
                    <div className="flex-1">
                      <div className="font-medium">{index + 1}. {item.description || 'Untitled'}</div>
                      <div className="text-xs text-gray-600">
                        {item.quantity} {item.unit} × ₹{item.rate.toFixed(2)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">₹{item.totalAmount.toFixed(2)}</div>
                      {item.discountAmount > 0 && (
                        <div className="text-xs text-red-600">-₹{item.discountAmount.toFixed(2)} disc</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </ScrollArea>
      </Tabs>

      {/* Footer Actions */}
      <div className="sticky bottom-0 bg-white border-t-2 border-orange-200 p-4 space-y-2">
        <Button
          type="submit"
          className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700"
          disabled={lineItems.length === 0}
        >
          <Save className="h-4 w-4 mr-2" />
          Save Invoice
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={onClose}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}