import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card, CardContent } from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Autocomplete, AutocompleteOption } from "./ui/autocomplete";
import { LineItemsFieldConfig } from "../utils/lineItemsConfig";
import { ProductForm } from "../features/products/components/ProductForm";
import { toast } from "sonner@2.0.3";
import { 
  Plus, 
  Minus, 
  Calculator, 
  Package, 
  Weight, 
  Percent,
  Tag,
  DollarSign,
  FileText,
  Building2,
  CalendarDays
} from "lucide-react";

interface Product {
  id: string;
  code: string;
  name: string;
  description: string;
  category: string;
  unit: string;
  purchaseRate: number;
  saleRate: number;
  mrp: number;
  gstRate: number;
  hsnCode: string;
  stockQuantity: number;
  reorderLevel: number;
  stockValue: number;
  isActive: boolean;
  lastPurchase: string;
  lastSale: string;
  supplier?: string;
  barcode?: string;
  weight?: number;
  weightUnit?: string;
  packingUnit?: string;
  moq?: number;
}

// Delivery Schedule for line items
export interface DeliverySchedule {
  id: string;
  deliveryDate: string;
  quantity: number;
  status?: 'pending' | 'partial' | 'delivered';
  deliveredQuantity?: number;
}

export interface EnhancedLineItem {
  id: string;
  description: string;
  quantity: number;
  unit: string;
  rate: number;
  amount: number;
  
  // Tax Information
  taxType: string;
  taxRate: number;
  taxAmount: number;
  
  // Discount Information
  discountPercent: number;
  discountAmount: number;
  
  // Product Details
  moq: number; // Minimum Order Quantity
  packing: string;
  weight: number;
  weightUnit: string;
  
  // Accounting
  postingAccount: string;
  
  // Additional Product Info
  hsnCode?: string;
  productCode?: string;
  
  // Delivery Schedule
  deliverySchedules?: DeliverySchedule[];
}

interface EnhancedLineItemsProps {
  items: EnhancedLineItem[];
  onItemsChange?: (items: EnhancedLineItem[]) => void;
  onChange?: (items: EnhancedLineItem[]) => void; // Support both names
  showAdvancedFields?: boolean;
  accountOptions?: Array<{ value: string; label: string }>;
  products?: Product[] | AutocompleteOption[]; // Support both formats
  onCreateProduct?: () => void;
  fieldConfig?: LineItemsFieldConfig;
  onDeliveryScheduleClick?: (data: { index: number; item: EnhancedLineItem }) => void;
}

export function EnhancedLineItems({ 
  items, 
  onItemsChange,
  onChange,
  showAdvancedFields = true,
  accountOptions = [],
  products = [],
  onCreateProduct,
  fieldConfig = {
    quantityRequired: true,
    quantityVisible: true,
    unitRequired: false,
    unitVisible: true,
    rateRequired: true,
    rateVisible: true,
    hsnCodeRequired: false,
    hsnCodeVisible: true,
    productCodeRequired: false,
    productCodeVisible: true,
    discountRequired: false,
    discountVisible: true,
    taxRequired: false,
    taxVisible: true,
    moqRequired: false,
    moqVisible: true,
    packingRequired: false,
    packingVisible: true,
    weightRequired: false,
    weightVisible: true,
    weightUnitRequired: false,
    weightUnitVisible: true,
    postingAccountRequired: false,
    postingAccountVisible: true
  },
  onDeliveryScheduleClick
}: EnhancedLineItemsProps) {
  
  // Support both onChange and onItemsChange prop names
  const handleItemsChange = (updatedItems: EnhancedLineItem[]) => {
    if (onChange) {
      onChange(updatedItems);
    }
    if (onItemsChange) {
      onItemsChange(updatedItems);
    }
  };
  
  // Normalize products to AutocompleteOption format
  const productOptions: AutocompleteOption[] = products && products.length > 0
    ? (products[0] as any).value !== undefined && (products[0] as any).label !== undefined
      ? products as AutocompleteOption[] // Already in correct format
      : (products as Product[]).map(p => ({ // Convert from Product[]
          value: p.id,
          label: p.name,
          description: `${p.code} - ${p.category} - Stock: ${p.stockQuantity} ${p.unit}`,
          group: p.category,
          productData: p // Embed full product for selection handler
        }))
    : [];
  
  // Common units for quantity
  const quantityUnits = [
    { value: 'pcs', label: 'Pieces' },
    { value: 'kg', label: 'Kilograms' },
    { value: 'g', label: 'Grams' },
    { value: 'ltr', label: 'Liters' },
    { value: 'ml', label: 'Milliliters' },
    { value: 'm', label: 'Meters' },
    { value: 'cm', label: 'Centimeters' },
    { value: 'sqft', label: 'Square Feet' },
    { value: 'sqm', label: 'Square Meters' },
    { value: 'box', label: 'Box' },
    { value: 'carton', label: 'Carton' },
    { value: 'dozen', label: 'Dozen' },
    { value: 'pair', label: 'Pair' },
    { value: 'set', label: 'Set' }
  ];

  // Weight units
  const weightUnits = [
    { value: 'kg', label: 'Kg' },
    { value: 'g', label: 'Grams' },
    { value: 'tons', label: 'Tons' },
    { value: 'lbs', label: 'Pounds' }
  ];

  // GST Tax types
  const taxTypes = [
    { value: 'gst_0', label: 'GST 0%', rate: 0 },
    { value: 'gst_5', label: 'GST 5%', rate: 5 },
    { value: 'gst_12', label: 'GST 12%', rate: 12 },
    { value: 'gst_18', label: 'GST 18%', rate: 18 },
    { value: 'gst_28', label: 'GST 28%', rate: 28 },
    { value: 'igst_5', label: 'IGST 5%', rate: 5 },
    { value: 'igst_12', label: 'IGST 12%', rate: 12 },
    { value: 'igst_18', label: 'IGST 18%', rate: 18 },
    { value: 'igst_28', label: 'IGST 28%', rate: 28 },
    { value: 'exempt', label: 'Tax Exempt', rate: 0 }
  ];

  const calculateItemAmounts = (item: EnhancedLineItem) => {
    const baseAmount = item.quantity * item.rate;
    const discountAmount = (baseAmount * item.discountPercent) / 100;
    const afterDiscount = baseAmount - discountAmount;
    const taxAmount = (afterDiscount * item.taxRate) / 100;
    const totalAmount = afterDiscount + taxAmount;
    
    return {
      baseAmount,
      discountAmount,
      taxAmount,
      totalAmount
    };
  };

  const updateItem = (index: number, field: keyof EnhancedLineItem, value: any) => {
    const updatedItems = [...items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    
    // Auto-calculate amounts when relevant fields change
    if (['quantity', 'rate', 'discountPercent', 'taxRate'].includes(field)) {
      const calculations = calculateItemAmounts(updatedItems[index]);
      updatedItems[index].discountAmount = calculations.discountAmount;
      updatedItems[index].taxAmount = calculations.taxAmount;
      updatedItems[index].amount = calculations.totalAmount;
    }

    // Update tax rate when tax type changes
    if (field === 'taxType') {
      const selectedTax = taxTypes.find(tax => tax.value === value);
      if (selectedTax) {
        updatedItems[index].taxRate = selectedTax.rate;
        const calculations = calculateItemAmounts(updatedItems[index]);
        updatedItems[index].taxAmount = calculations.taxAmount;
        updatedItems[index].amount = calculations.totalAmount;
      }
    }
    
    handleItemsChange(updatedItems);
  };

  const addItem = () => {
    const newItem: EnhancedLineItem = {
      id: (items.length + 1).toString(),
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
      productCode: ""
    };
    handleItemsChange([...items, newItem]);
  };

  const removeItem = (index: number) => {
    if (items.length > 1) {
      const updatedItems = items.filter((_, i) => i !== index);
      handleItemsChange(updatedItems);
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Package className="h-5 w-5 text-orange-600" />
            <h3 className="text-lg font-medium">Line Items</h3>
            <Badge variant="secondary">{items.length} items</Badge>
          </div>
          <Button onClick={addItem} variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Item
          </Button>
        </div>

        <div className="space-y-6">
          {items.map((item, index) => (
            <div key={item.id} className="border-2 border-orange-100 rounded-lg p-4 bg-gradient-to-r from-orange-50/30 to-amber-50/30">
              {/* Product Selection */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-4">
                <div className="md:col-span-6">
                  <Label className="flex items-center space-x-1">
                    <Package className="h-3 w-3" />
                    <span>Product</span>
                  </Label>
                  <Autocomplete
                    options={productOptions}
                    value={productOptions.find(p => (p.productData as Product)?.code === item.productCode)?.value || ""}
                    onChange={(value, option) => {
                      if (value && option?.productData) {
                        const product = option.productData as Product;
                        updateItem(index, 'productCode', product.code);
                        updateItem(index, 'description', product.description);
                        updateItem(index, 'hsnCode', product.hsnCode);
                        updateItem(index, 'unit', product.unit);
                        updateItem(index, 'rate', product.saleRate);
                        updateItem(index, 'weight', product.weight || 0);
                        updateItem(index, 'weightUnit', product.weightUnit || 'kg');
                        updateItem(index, 'packing', product.packingUnit || '');
                        updateItem(index, 'moq', product.moq || 1);
                        
                        // Set tax type based on GST rate
                        const taxType = product.gstRate === 5 ? 'gst_5' : 
                                       product.gstRate === 12 ? 'gst_12' : 
                                       product.gstRate === 18 ? 'gst_18' : 
                                       product.gstRate === 28 ? 'gst_28' : 'gst_18';
                        updateItem(index, 'taxType', taxType);
                        updateItem(index, 'taxRate', product.gstRate);
                      } else {
                        updateItem(index, 'productCode', '');
                        updateItem(index, 'description', '');
                        updateItem(index, 'hsnCode', '');
                      }
                    }}
                    placeholder={productOptions.length === 0 ? "No products available. Add products first." : "Search products..."}
                    searchable={true}
                    groupBy="group"
                    allowCreate={true}
                    createLabel="Add New Product"
                    onCreateRender={() => (
                      <ProductForm
                        onSuccess={() => {
                          toast.success("Product created! Select from dropdown.");
                        }}
                        onCancel={() => {}}
                      />
                    )}
                    renderOption={(option, isActive) => (
                      <div className="flex items-start justify-between w-full">
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate">{option.label}</div>
                          <div className="text-xs text-muted-foreground truncate mt-0.5">
                            {option.description}
                          </div>
                        </div>
                        {option.productData && (option.productData as Product).stockQuantity < (option.productData as Product).reorderLevel && (
                          <Badge variant="destructive" className="ml-2 shrink-0 text-xs">
                            Low Stock
                          </Badge>
                        )}
                      </div>
                    )}
                  />
                </div>

                <div className="md:col-span-6">
                  <Label className="flex items-center space-x-1">
                    <FileText className="h-3 w-3" />
                    <span>Description *</span>
                  </Label>
                  <Textarea
                    value={item.description}
                    onChange={(e) => updateItem(index, 'description', e.target.value)}
                    placeholder="Enter or edit item description"
                    rows={2}
                    className="mt-1"
                  />
                </div>

                {fieldConfig.productCodeVisible && (
                  <div className="md:col-span-2">
                    <Label>
                      Product Code{fieldConfig.productCodeRequired && ' *'}
                    </Label>
                    <Input
                      value={item.productCode || ''}
                      onChange={(e) => updateItem(index, 'productCode', e.target.value)}
                      placeholder="Product Code"
                      className="mt-1"
                      required={fieldConfig.productCodeRequired}
                    />
                  </div>
                )}

                {fieldConfig.hsnCodeVisible && (
                  <div className="md:col-span-2">
                    <Label>
                      HSN Code{fieldConfig.hsnCodeRequired && ' *'}
                    </Label>
                    <Input
                      value={item.hsnCode || ''}
                      onChange={(e) => updateItem(index, 'hsnCode', e.target.value)}
                      placeholder="HSN Code"
                      className="mt-1"
                      required={fieldConfig.hsnCodeRequired}
                    />
                  </div>
                )}

                {fieldConfig.quantityVisible && (
                  <div className="md:col-span-2">
                    <Label>
                      Quantity{fieldConfig.quantityRequired && ' *'}
                    </Label>
                    <Input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value) || 0)}
                      min="0"
                      step="0.01"
                      className="mt-1"
                      required={fieldConfig.quantityRequired}
                    />
                  </div>
                )}

                {fieldConfig.unitVisible && (
                  <div className="md:col-span-2">
                    <Label>
                      Unit{fieldConfig.unitRequired && ' *'}
                    </Label>
                    <Select value={item.unit} onValueChange={(value) => updateItem(index, 'unit', value)}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {quantityUnits.map(unit => (
                          <SelectItem key={unit.value} value={unit.value}>
                            {unit.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>

              {/* Pricing and Tax Information */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-4">
                {fieldConfig.rateVisible && (
                  <div className="md:col-span-2">
                    <Label className="flex items-center space-x-1">
                      <DollarSign className="h-3 w-3" />
                      <span>Rate{fieldConfig.rateRequired && ' *'}</span>
                    </Label>
                    <Input
                      type="number"
                      value={item.rate}
                      onChange={(e) => updateItem(index, 'rate', parseFloat(e.target.value) || 0)}
                      min="0"
                      step="0.01"
                      className="mt-1"
                      required={fieldConfig.rateRequired}
                    />
                  </div>
                )}

                {fieldConfig.discountVisible && (
                  <>
                    <div className="md:col-span-2">
                      <Label className="flex items-center space-x-1">
                        <Percent className="h-3 w-3" />
                        <span>Discount %{fieldConfig.discountRequired && ' *'}</span>
                      </Label>
                      <Input
                        type="number"
                        value={item.discountPercent}
                        onChange={(e) => updateItem(index, 'discountPercent', parseFloat(e.target.value) || 0)}
                        min="0"
                        max="100"
                        step="0.01"
                        className="mt-1"
                        required={fieldConfig.discountRequired}
                      />
                    </div>

                    <div className="md:col-span-2">
                      <Label>Discount ₹</Label>
                      <Input
                        type="number"
                        value={(item.discountAmount || 0).toFixed(2)}
                        readOnly
                        className="mt-1 bg-gray-50"
                      />
                    </div>
                  </>
                )}

                {fieldConfig.taxVisible && (
                  <>
                    <div className="md:col-span-3">
                      <Label className="flex items-center space-x-1">
                        <Tag className="h-3 w-3" />
                        <span>Tax Type{fieldConfig.taxRequired && ' *'}</span>
                      </Label>
                      <Select value={item.taxType} onValueChange={(value) => updateItem(index, 'taxType', value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {taxTypes.map(tax => (
                            <SelectItem key={tax.value} value={tax.value}>
                              <div className="flex items-center justify-between w-full">
                                <span>{tax.label}</span>
                                <Badge variant="outline" className="ml-2">{tax.rate}%</Badge>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="md:col-span-1">
                      <Label>Tax ₹</Label>
                      <Input
                        type="number"
                        value={(item.taxAmount || 0).toFixed(2)}
                        readOnly
                        className="mt-1 bg-gray-50"
                      />
                    </div>
                  </>
                )}

                <div className="md:col-span-2">
                  <Label className="flex items-center space-x-1">
                    <Calculator className="h-3 w-3" />
                    <span>Amount</span>
                  </Label>
                  <Input
                    type="number"
                    value={(item.amount || 0).toFixed(2)}
                    readOnly
                    className="mt-1 bg-green-50 border-green-200 text-green-800 font-medium"
                  />
                </div>
              </div>

              {/* Advanced Fields - Conditional Display */}
              {showAdvancedFields && (
                <div className="border-t pt-4 mt-4">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    {fieldConfig.moqVisible && (
                      <div className="md:col-span-2">
                        <Label>
                          MOQ{fieldConfig.moqRequired && ' *'}
                        </Label>
                        <Input
                          type="number"
                          value={item.moq}
                          onChange={(e) => updateItem(index, 'moq', parseInt(e.target.value) || 1)}
                          min="1"
                          className="mt-1"
                          placeholder="Min order qty"
                          required={fieldConfig.moqRequired}
                        />
                      </div>
                    )}

                    {fieldConfig.packingVisible && (
                      <div className="md:col-span-2">
                        <Label>
                          Packing{fieldConfig.packingRequired && ' *'}
                        </Label>
                        <Input
                          value={item.packing}
                          onChange={(e) => updateItem(index, 'packing', e.target.value)}
                          className="mt-1"
                          placeholder="Box, Carton, etc."
                          required={fieldConfig.packingRequired}
                        />
                      </div>
                    )}

                    {fieldConfig.weightVisible && (
                      <div className="md:col-span-2">
                        <Label className="flex items-center space-x-1">
                          <Weight className="h-3 w-3" />
                          <span>Weight{fieldConfig.weightRequired && ' *'}</span>
                        </Label>
                        <Input
                          type="number"
                          value={item.weight}
                          onChange={(e) => updateItem(index, 'weight', parseFloat(e.target.value) || 0)}
                          min="0"
                          step="0.01"
                          className="mt-1"
                          required={fieldConfig.weightRequired}
                        />
                      </div>
                    )}

                    {fieldConfig.weightUnitVisible && (
                      <div className="md:col-span-2">
                        <Label>
                          Weight Unit{fieldConfig.weightUnitRequired && ' *'}
                        </Label>
                        <Select value={item.weightUnit} onValueChange={(value) => updateItem(index, 'weightUnit', value)}>
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {weightUnits.map(unit => (
                              <SelectItem key={unit.value} value={unit.value}>
                                {unit.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {fieldConfig.postingAccountVisible && (
                      <div className="md:col-span-4">
                        <Label className="flex items-center space-x-1">
                          <Building2 className="h-3 w-3" />
                          <span>Posting Account{fieldConfig.postingAccountRequired && ' *'}</span>
                        </Label>
                        <Select value={item.postingAccount} onValueChange={(value) => updateItem(index, 'postingAccount', value)}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select account" />
                          </SelectTrigger>
                          <SelectContent>
                            {accountOptions.map(account => (
                              <SelectItem key={account.value} value={account.value}>
                                {account.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Item Actions */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t">
                <div className="text-sm text-muted-foreground space-x-4">
                  <span>Base: ₹{(item.quantity * item.rate).toFixed(2)}</span>
                  <span>After Discount: ₹{((item.quantity * item.rate) - (item.discountAmount || 0)).toFixed(2)}</span>
                  <span>Tax: ₹{(item.taxAmount || 0).toFixed(2)}</span>
                  {item.deliverySchedules && item.deliverySchedules.length > 0 && (
                    <span className="text-blue-600 font-medium">
                      📅 {item.deliverySchedules.length} schedule{item.deliverySchedules.length > 1 ? 's' : ''}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const selectedItem = { index, item };
                      if (onDeliveryScheduleClick) {
                        onDeliveryScheduleClick(selectedItem);
                      }
                    }}
                    className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                  >
                    <CalendarDays className="h-4 w-4 mr-1" />
                    Delivery Schedule
                    {item.deliverySchedules && item.deliverySchedules.length > 0 && (
                      <Badge variant="secondary" className="ml-2">
                        {item.deliverySchedules.length}
                      </Badge>
                    )}
                  </Button>
                  
                  {items.length > 1 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeItem(index)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Minus className="h-4 w-4 mr-1" />
                      Remove
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Information */}
        <div className="mt-6 p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg border border-orange-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="text-center">
              <div className="text-muted-foreground">Total Items</div>
              <div className="font-medium">{items.length}</div>
            </div>
            <div className="text-center">
              <div className="text-muted-foreground">Total Qty</div>
              <div className="font-medium">{items.reduce((sum, item) => sum + (item.quantity || 0), 0)}</div>
            </div>
            <div className="text-center">
              <div className="text-muted-foreground">Total Discount</div>
              <div className="font-medium">₹{items.reduce((sum, item) => sum + (item.discountAmount || 0), 0).toFixed(2)}</div>
            </div>
            <div className="text-center">
              <div className="text-muted-foreground">Total Tax</div>
              <div className="font-medium">₹{items.reduce((sum, item) => sum + (item.taxAmount || 0), 0).toFixed(2)}</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}