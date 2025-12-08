import { useState, useEffect, useRef } from "react";
import { useForm, Controller, useFieldArray } from "react-hook-form@7.55.0";
import { Button } from "../../../components/ui/button";
import { Card } from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { Autocomplete } from "../../../components/ui/autocomplete";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select";
import { DatePicker } from "../../../components/ui/date-picker";
import { Separator } from "../../../components/ui/separator";
import { Badge } from "../../../components/ui/badge";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "../../../components/ui/dialog";
import { EnhancedLineItems, EnhancedLineItem } from "../../../components/EnhancedLineItems";
import { ExportInvoiceDocumentation } from "../../../components/ExportInvoiceDocumentation";
import { InvoicePrint } from "../../../components/InvoicePrint";
import { ExportInvoicePrint } from "../../../components/ExportInvoicePrint";
import { HelpTooltip, FieldLabel, InlineHelp } from "../../../components/HelpTooltip";
import { getLineItemsConfig } from "../../../utils/lineItemsConfig";
import { toast } from "sonner@2.0.3";
import { useGetCustomersOptionsQuery } from "../../customers/api/customersApi";
import { useGetProductsOptionsQuery } from "../../products/api/productsApi";
import { useGetFabricTypesQuery } from "../../garment-production/api/garmentProductionApi";
import { CustomerForm } from "../../customers/components/CustomerForm";
import { ProductForm } from "../../products/components/ProductForm";
import { useFormNavigation } from "../../../hooks/useModuleShortcuts";
import { useNumberingSeries } from "../../../hooks/useNumberingSeries";
import { useTerminology } from "../../../hooks/useIndustryConfig";
import { useIndustryConfig } from "../../../hooks/useIndustryConfig";
import {
  ArrowLeft,
  Save,
  Send,
  Plus,
  Trash2,
  Calculator,
  Calendar as CalendarIcon,
  User,
  FileText,
  DollarSign,
  HelpCircle,
  Globe,
  Printer,
  Package,
} from "lucide-react";

interface SizeBreakdown {
  size: string;
  quantity: number;
}

interface InvoiceFormData {
  invoiceNumber: string;
  invoiceDate: Date;
  dueDate: Date;
  customerId: string;
  poNumber: string;
  status: string;
  invoiceType: "domestic" | "export";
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
  countryOfOrigin?: string;
  exportDeclarationNumber?: string;
  bankDetails?: string;
  vesselFlightNumber?: string;
  lineItems: EnhancedLineItem[];
  notes: string;
  terms: string;
  // Garment-specific fields
  styleId?: string;
  styleName?: string;
  fabricId?: string;
  fabricName?: string;
  color?: string;
  sizeBreakdown?: SizeBreakdown[];
  totalPieces?: number;
}

interface InvoiceFormProps {
  invoiceId?: string | null;
  onSave: (data: InvoiceFormData) => void;
  onCancel: () => void;
}

export function InvoiceForm({ invoiceId, onSave, onCancel }: InvoiceFormProps) {
  const enableSalesperson = localStorage.getItem("enableSalesperson") === "true";
  const enableBroker = localStorage.getItem("enableBroker") === "true";
  const terminology = useTerminology();
  const [fieldConfig, setFieldConfig] = useState(getLineItemsConfig());
  const [showDomesticPrint, setShowDomesticPrint] = useState(false);
  const [showExportPrint, setShowExportPrint] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const isEditMode = !!invoiceId;
  const [selectedSeriesId, setSelectedSeriesId] = useState<string | null>(null);
  
  // RTK Query hooks
  const { data: customerOptions = [], isLoading: customersLoading } = useGetCustomersOptionsQuery();
  const { data: productOptions = [], isLoading: productsLoading } = useGetProductsOptionsQuery();
  const { data: fabricOptions = [], isLoading: fabricsLoading } = useGetFabricTypesQuery();

  // Fetch numbering series for this module
  const { series, getNextNumber, isLoading: seriesLoading } = useNumberingSeries({
    moduleType: 'invoice', // Changed from 'sales-invoice' to match backend
    enabled: !isEditMode, // Only fetch for new invoices
  });

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<InvoiceFormData>({
    defaultValues: {
      invoiceNumber: "INV-006",
      invoiceDate: new Date(),
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      customerId: "",
      poNumber: "",
      status: "draft",
      invoiceType: "domestic",
      salespersonId: "",
      commission: 0,
      brokerId: "",
      brokerage: 0,
      portOfLoading: "",
      portOfDischarge: "",
      countryOfDestination: "",
      shippingTerms: "FOB",
      exportLicenseNumber: "",
      currency: "INR",
      exchangeRate: 1,
      countryOfOrigin: "India",
      exportDeclarationNumber: "",
      bankDetails: "",
      vesselFlightNumber: "",
      lineItems: [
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
      notes: "",
      terms: "Net 30",
    },
  });

  const invoiceType = watch("invoiceType");
  const lineItems = watch("lineItems");

  // Load field configuration
  useEffect(() => {
    setFieldConfig(getLineItemsConfig('sales'));
  }, []);

  // Auto-select first series if available
  useEffect(() => {
    if (!isEditMode && series.length > 0 && !selectedSeriesId) {
      console.log('📚 Auto-selecting first series:', series[0]);
      setSelectedSeriesId(series[0].id);
    }
  }, [series, isEditMode, selectedSeriesId]);

  // Generate number when series is selected
  useEffect(() => {
    const generateNumber = async () => {
      if (!isEditMode && selectedSeriesId) {
        const selectedSeries = series.find(s => s.id === selectedSeriesId);
        console.log('🔢 Generating number for series:', selectedSeries);
        if (selectedSeries) {
          if (selectedSeries.type === 'Auto') {
            try {
              const number = await getNextNumber(selectedSeriesId);
              console.log('✅ Generated number:', number);
              if (number) {
                setValue('invoiceNumber', number);
              }
            } catch (error: any) {
              console.error('❌ Failed to generate number:', error);
              toast.error('Failed to generate auto number');
            }
          } else {
            // Manual entry - clear the field
            console.log('✏️ Manual entry mode - clearing field');
            setValue('invoiceNumber', '');
          }
        }
      }
    };
    generateNumber();
  }, [selectedSeriesId, isEditMode, series, getNextNumber, setValue]);

  // Handle invoice type change
  useEffect(() => {
    const currentLineItems = watch("lineItems");
    const updatedLineItems = currentLineItems.map((item) => ({
      ...item,
      taxType: invoiceType === "export" ? "export_0" : "gst_18",
      taxRate: invoiceType === "export" ? 0 : 18,
      taxAmount: invoiceType === "export" ? 0 : item.quantity * item.rate * 0.18,
    }));
    setValue("lineItems", updatedLineItems);

    // Reset export fields when switching to domestic
    if (invoiceType === "domestic") {
      setValue("portOfLoading", "");
      setValue("portOfDischarge", "");
      setValue("countryOfDestination", "");
      setValue("shippingTerms", "FOB");
      setValue("exportLicenseNumber", "");
      setValue("currency", "INR");
      setValue("exchangeRate", 1);
      setValue("exportDeclarationNumber", "");
      setValue("bankDetails", "");
      setValue("vesselFlightNumber", "");
    }
  }, [invoiceType, watch, setValue]);

  const handleFormSubmit = async (data: InvoiceFormData) => {
    try {
      await onSave(data);
      toast.success("Invoice saved successfully!");
    } catch (error) {
      toast.error("Failed to save invoice");
      console.error(error);
    }
  };

  // Mock data
  const customers = [
    { id: "CUST-001", name: "Acme Corporation" },
    { id: "CUST-002", name: "Tech Solutions Ltd" },
    { id: "CUST-003", name: "Global Industries Inc" },
    { id: "CUST-004", name: "Digital Agency Pro" },
    { id: "CUST-005", name: "Startup Ventures" },
  ];

  const salespersons = [
    { id: "SP-001", name: "John Doe" },
    { id: "SP-002", name: "Jane Smith" },
  ];

  const brokers = [
    { id: "BR-001", name: "ABC Brokers" },
    { id: "BR-002", name: "XYZ Trading" },
  ];

  const accountOptions = [
    { value: "SALES_001", label: "Sales Revenue - Products" },
    { value: "SALES_002", label: "Sales Revenue - Services" },
    { value: "SALES_003", label: "Export Sales" },
    { value: "INCOME_001", label: "Other Income" },
    { value: "CONS_001", label: "Consultancy Income" },
    { value: "FREIGHT_001", label: "Freight Income" },
  ];

  const countries = [
    "United States",
    "United Kingdom",
    "Germany",
    "France",
    "Japan",
    "Singapore",
    "Australia",
    "Canada",
    "Netherlands",
    "UAE",
    "Saudi Arabia",
    "China",
    "South Korea",
  ];

  const indianPorts = [
    "Mumbai (INNSA)",
    "Chennai (INMAA)",
    "Kolkata (INCCU)",
    "Kochi (INCOK)",
    "Visakhapatnam (INVTZ)",
    "Kandla (INKDL)",
    "Goa (INGOA)",
    "Tuticorin (INTUT)",
    "Ennore (INENN)",
    "Paradip (INPRD)",
    "Mangalore (INMNG)",
    "Haldia (INHLD)",
  ];

  const shippingTermsOptions = [
    "FOB",
    "CIF",
    "CFR",
    "CPT",
    "CIP",
    "DAP",
    "DDP",
    "EXW",
    "FAS",
    "FCA",
  ];

  const currencies = ["INR", "USD", "EUR", "GBP", "JPY", "AUD", "CAD", "SGD", "AED"];

  const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
  const totalTax = lineItems.reduce((sum, item) => sum + item.taxAmount, 0);
  const totalDiscount = lineItems.reduce((sum, item) => sum + item.discountAmount, 0);
  const total = subtotal + totalTax - totalDiscount;

  // Enable Enter key navigation
  useFormNavigation(formRef);

  return (
    <form ref={formRef} onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button type="button" variant="ghost" size="icon" onClick={onCancel}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1>{invoiceId ? "Edit Invoice" : "Create New Invoice"}</h1>
            <p className="text-sm text-muted-foreground">
              {invoiceType === "export" ? "Export Invoice" : "Domestic Invoice"}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            <Save className="mr-2 h-4 w-4" />
            {isSubmitting ? "Saving..." : "Save Invoice"}
          </Button>
        </div>
      </div>

      <Card className="p-6">
        <div className="space-y-6">
          {/* Invoice Type Toggle */}
          <div className="flex gap-2">
            <Button
              type="button"
              variant={invoiceType === "domestic" ? "default" : "outline"}
              onClick={() => setValue("invoiceType", "domestic")}
            >
              <FileText className="mr-2 h-4 w-4" />
              Domestic Invoice
            </Button>
            <Button
              type="button"
              variant={invoiceType === "export" ? "default" : "outline"}
              onClick={() => setValue("invoiceType", "export")}
            >
              <Globe className="mr-2 h-4 w-4" />
              Export Invoice
            </Button>
          </div>

          <Separator />

          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Book Selection - Always show for new invoices */}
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
              <Label htmlFor="invoiceNumber">Invoice Number</Label>
              <Input 
                id="invoiceNumber" 
                {...register("invoiceNumber")} 
                placeholder={
                  isEditMode 
                    ? "Invoice number" 
                    : series.find(s => s.id === selectedSeriesId)?.type === 'Manual' 
                      ? "Enter manually" 
                      : series.length > 0 
                        ? "Auto-generated" 
                        : "Enter invoice number"
                }
                readOnly={!isEditMode && series.length > 0 && series.find(s => s.id === selectedSeriesId)?.type === 'Auto'}
                className={
                  !isEditMode && series.length > 0 && series.find(s => s.id === selectedSeriesId)?.type === 'Auto'
                    ? "bg-gray-50 cursor-not-allowed"
                    : ""
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="invoiceDate">Invoice Date</Label>
              <Controller
                control={control}
                name="invoiceDate"
                render={({ field }) => (
                  <DatePicker
                    value={field.value}
                    onChange={(date) => field.onChange(date || new Date())}
                    placeholder="Select date..."
                  />
                )}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dueDate">Due Date</Label>
              <Controller
                control={control}
                name="dueDate"
                render={({ field }) => (
                  <DatePicker
                    value={field.value}
                    onChange={(date) => field.onChange(date || new Date())}
                    placeholder="Select date..."
                  />
                )}
              />
            </div>
          </div>

          {/* Customer and PO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="customerId">{terminology.customerLabel} *</Label>
              <Controller
                control={control}
                name="customerId"
                rules={{ required: `${terminology.customerLabel} is required` }}
                render={({ field }) => (
                  <Autocomplete
                    options={customerOptions}
                    value={field.value}
                    onValueChange={field.onChange}
                    placeholder={`Select ${terminology.customerLabel.toLowerCase()}...`}
                    loading={customersLoading}
                    allowCreate={true}
                    createLabel={`Add New ${terminology.customerLabel}`}
                    onCreateRender={() => (
                      <CustomerForm
                        onSuccess={() => {
                          toast.success(`${terminology.customerLabel} created successfully! Select from dropdown.`);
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
              <Label htmlFor="poNumber">PO Number</Label>
              <Input id="poNumber" {...register("poNumber")} placeholder="Enter PO number" />
            </div>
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
                          options={salespersons.map((s) => ({ value: s.id, label: s.name }))}
                          value={field.value || ""}
                          onValueChange={field.onChange}
                          placeholder="Select salesperson..."
                          searchPlaceholder="Search salesperson..."
                          emptyText="No salesperson found"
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
                          options={brokers.map((b) => ({ value: b.id, label: b.name }))}
                          value={field.value || ""}
                          onValueChange={field.onChange}
                          placeholder="Select broker..."
                          searchPlaceholder="Search broker..."
                          emptyText="No broker found"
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
                    />
                  </div>
                </>
              )}
            </div>
          )}

          {/* Export-specific fields */}
          {invoiceType === "export" && (
            <>
              <Separator />
              <h3 className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Export Details
                <Dialog>
                  <DialogTrigger asChild>
                    <Button type="button" variant="ghost" size="icon">
                      <HelpCircle className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                    <DialogTitle>Export Invoice Documentation</DialogTitle>
                    <DialogDescription>
                      Complete guide for export invoice fields
                    </DialogDescription>
                    <ExportInvoiceDocumentation />
                  </DialogContent>
                </Dialog>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Controller
                    control={control}
                    name="currency"
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select currency" />
                        </SelectTrigger>
                        <SelectContent>
                          {currencies.map((curr) => (
                            <SelectItem key={curr} value={curr}>
                              {curr}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="exchangeRate">Exchange Rate</Label>
                  <Input
                    id="exchangeRate"
                    type="number"
                    step="0.01"
                    {...register("exchangeRate", { valueAsNumber: true })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="portOfLoading">Port of Loading</Label>
                  <Controller
                    control={control}
                    name="portOfLoading"
                    render={({ field }) => (
                      <Autocomplete
                        options={indianPorts.map((p) => ({ value: p, label: p }))}
                        value={field.value || ""}
                        onValueChange={field.onChange}
                        placeholder="Select port..."
                        searchPlaceholder="Search ports..."
                        emptyText="No port found"
                      />
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="portOfDischarge">Port of Discharge</Label>
                  <Input
                    id="portOfDischarge"
                    {...register("portOfDischarge")}
                    placeholder="Enter port of discharge"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="countryOfDestination">Country of Destination</Label>
                  <Controller
                    control={control}
                    name="countryOfDestination"
                    render={({ field }) => (
                      <Autocomplete
                        options={countries.map((c) => ({ value: c, label: c }))}
                        value={field.value || ""}
                        onValueChange={field.onChange}
                        placeholder="Select country..."
                        searchPlaceholder="Search countries..."
                        emptyText="No country found"
                      />
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="shippingTerms">Shipping Terms</Label>
                  <Controller
                    control={control}
                    name="shippingTerms"
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select terms" />
                        </SelectTrigger>
                        <SelectContent>
                          {shippingTermsOptions.map((term) => (
                            <SelectItem key={term} value={term}>
                              {term}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="exportLicenseNumber">Export License Number</Label>
                  <Input id="exportLicenseNumber" {...register("exportLicenseNumber")} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="exportDeclarationNumber">Export Declaration Number</Label>
                  <Input id="exportDeclarationNumber" {...register("exportDeclarationNumber")} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="vesselFlightNumber">Vessel/Flight Number</Label>
                  <Input id="vesselFlightNumber" {...register("vesselFlightNumber")} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="countryOfOrigin">Country of Origin</Label>
                  <Input id="countryOfOrigin" {...register("countryOfOrigin")} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bankDetails">Bank Details for Payment</Label>
                <Textarea id="bankDetails" {...register("bankDetails")} rows={3} />
              </div>
            </>
          )}

          <Separator />

          {/* Garment-specific fields (conditional) */}
          {useIndustryConfig().isGarmentIndustry && (
            <>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="flex items-center gap-2 text-blue-900 mb-4">
                  <Package className="h-5 w-5" />
                  Garment Details
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="styleId">Style/Design</Label>
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ field }) => (
                        <Autocomplete
                          options={productOptions}
                          value={field.value || ""}
                          onValueChange={field.onChange}
                          placeholder="Select style..."
                          loading={productsLoading}
                        />
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fabricId">Fabric Type</Label>
                    <Controller
                      control={control}
                      name="fabricId"
                      render={({ field }) => (
                        <Autocomplete
                          options={fabricOptions.map((f: any) => ({
                            value: f.id,
                            label: f.fabricName || f.name,
                            description: f.fabricCode || f.code,
                          }))}
                          value={field.value || ""}
                          onValueChange={field.onChange}
                          placeholder="Select fabric..."
                          loading={fabricsLoading}
                        />
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="color">Color</Label>
                    <Input
                      id="color"
                      {...register("color")}
                      placeholder="Enter color"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="totalPieces">Total Pieces</Label>
                    <Input
                      id="totalPieces"
                      type="number"
                      {...register("totalPieces", { valueAsNumber: true })}
                      placeholder="Total quantity"
                    />
                  </div>
                </div>

                <div className="mt-3 text-xs text-blue-700">
                  ℹ️ Garment-specific fields for trouser/apparel manufacturing
                </div>
              </div>
              <Separator />
            </>
          )}

          {/* Line Items */}
          <div className="space-y-4">
            <h3>Line Items</h3>
            <Controller
              control={control}
              name="lineItems"
              render={({ field }) => (
                <EnhancedLineItems
                  items={field.value}
                  onChange={field.onChange}
                  invoiceType={invoiceType}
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
                <span>Total:</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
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
              <Label htmlFor="terms">Terms & Conditions</Label>
              <Textarea id="terms" {...register("terms")} rows={4} />
            </div>
          </div>

          <Separator />

          {/* Print Buttons */}
          <div className="flex justify-center gap-4">
            {invoiceType === "domestic" ? (
              <Button
                type="button"
                variant="outline"
                className="saffron-gradient text-white hover:opacity-90"
                onClick={() => setShowDomesticPrint(true)}
              >
                <Printer className="mr-2 h-4 w-4" />
                Print Domestic Invoice with GST Breakdown
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                className="saffron-gradient text-white hover:opacity-90"
                onClick={() => setShowExportPrint(true)}
              >
                <Printer className="mr-2 h-4 w-4" />
                Print Export Invoice & Documentation
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Print Dialogs */}
      {showDomesticPrint && (
        <InvoicePrint
          invoice={{
            number: watch("invoiceNumber"),
            date: watch("invoiceDate"),
            dueDate: watch("dueDate"),
            poNumber: watch("poNumber"),
            customer: customerOptions.find(c => c.value === watch("customerId")),
            lineItems: watch("lineItems"),
            notes: watch("notes"),
            terms: watch("terms"),
          }}
          onClose={() => setShowDomesticPrint(false)}
        />
      )}

      {showExportPrint && (
        <ExportInvoicePrint
          invoice={{
            number: watch("invoiceNumber"),
            date: watch("invoiceDate"),
            dueDate: watch("dueDate"),
            poNumber: watch("poNumber"),
            customer: customerOptions.find(c => c.value === watch("customerId")),
            lineItems: watch("lineItems"),
            notes: watch("notes"),
            terms: watch("terms"),
            currency: watch("currency"),
            exchangeRate: watch("exchangeRate"),
            portOfLoading: watch("portOfLoading"),
            portOfDischarge: watch("portOfDischarge"),
            countryOfDestination: watch("countryOfDestination"),
            shippingTerms: watch("shippingTerms"),
            exportLicenseNumber: watch("exportLicenseNumber"),
            exportDeclarationNumber: watch("exportDeclarationNumber"),
            vesselFlightNumber: watch("vesselFlightNumber"),
            countryOfOrigin: watch("countryOfOrigin"),
            bankDetails: watch("bankDetails"),
          }}
          onClose={() => setShowExportPrint(false)}
        />
      )}
    </form>
  );
}