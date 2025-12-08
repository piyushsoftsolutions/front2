import { useForm } from 'react-hook-form@7.55.0';
import { useEffect, useState } from 'react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Card, CardContent } from '../../../components/ui/card';
import { Separator } from '../../../components/ui/separator';
import { Badge } from '../../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { ProductionFormData, ProductionLineItem, BOMComponent } from '../types/productionTypes';
import { useGetProductBOMQuery } from '../api/productionApi';
import { useGetProductsQuery } from '../../products/api/productsApi';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { Package, Wrench, DollarSign, AlertCircle, Plus, Trash2, Calculator } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ProductionFormProps {
  initialData?: Partial<ProductionFormData>;
  onSubmit: (data: ProductionFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function ProductionForm({ initialData, onSubmit, onCancel, isLoading }: ProductionFormProps) {
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<ProductionFormData>({
    defaultValues: {
      productionNo: initialData?.productionNo || '',
      productionDate: initialData?.productionDate || new Date().toISOString().split('T')[0],
      batchNo: initialData?.batchNo || '',
      supervisorName: initialData?.supervisorName || '',
      shiftName: initialData?.shiftName || 'Day',
      finishedProducts: initialData?.finishedProducts || [],
      rawMaterialsConsumed: initialData?.rawMaterialsConsumed || [],
      additionalItems: initialData?.additionalItems || [],
      remarks: initialData?.remarks || '',
      status: initialData?.status || 'draft',
    },
  });

  const { data: products = [] } = useGetProductsQuery();
  const [finishedProducts, setFinishedProducts] = useState<ProductionLineItem[]>(initialData?.finishedProducts || []);
  const [rawMaterials, setRawMaterials] = useState<ProductionLineItem[]>(initialData?.rawMaterialsConsumed || []);
  const [additionalItems, setAdditionalItems] = useState<ProductionLineItem[]>(initialData?.additionalItems || []);

  // Auto-calculate BOM when finished product is added
  const handleAddFinishedProduct = (product: any, quantity: number) => {
    const newItem: ProductionLineItem = {
      id: Date.now().toString(),
      productId: product.id,
      productCode: product.code,
      productName: product.name,
      quantity: quantity,
      unit: product.unit || 'PCS',
      rate: product.sellingPrice || 0,
      amount: quantity * (product.sellingPrice || 0),
    };

    const updatedFinished = [...finishedProducts, newItem];
    setFinishedProducts(updatedFinished);

    // Calculate BOM and add raw materials
    if (product.bom && product.bom.length > 0) {
      calculateRawMaterialsFromBOM(product.bom, quantity);
    }
  };

  const calculateRawMaterialsFromBOM = (bom: BOMComponent[], finishedQuantity: number) => {
    const newRawMaterials: ProductionLineItem[] = bom.map((component) => {
      const requiredQty = component.quantityRequired * finishedQuantity;
      const wastage = component.wastagePercentage || 0;
      const totalQty = requiredQty * (1 + wastage / 100);

      const rawProduct = products.find(p => p.id === component.rawMaterialId);
      const rate = rawProduct?.purchasePrice || 0;

      return {
        id: Date.now().toString() + Math.random(),
        productId: component.rawMaterialId,
        productCode: component.rawMaterialCode,
        productName: component.rawMaterialName,
        quantity: totalQty,
        unit: component.unit,
        rate: rate,
        amount: totalQty * rate,
      };
    });

    setRawMaterials([...rawMaterials, ...newRawMaterials]);
    toast.success(`Added ${newRawMaterials.length} raw materials based on BOM`);
  };

  const handleRemoveFinishedProduct = (id: string) => {
    setFinishedProducts(finishedProducts.filter(item => item.id !== id));
  };

  const handleRemoveRawMaterial = (id: string) => {
    setRawMaterials(rawMaterials.filter(item => item.id !== id));
  };

  const handleRemoveAdditionalItem = (id: string) => {
    setAdditionalItems(additionalItems.filter(item => item.id !== id));
  };

  const handleUpdateLineItem = (
    id: string,
    field: keyof ProductionLineItem,
    value: any,
    type: 'finished' | 'raw' | 'additional'
  ) => {
    const updateItem = (item: ProductionLineItem) => {
      if (item.id !== id) return item;
      const updated = { ...item, [field]: value };
      if (field === 'quantity' || field === 'rate') {
        updated.amount = updated.quantity * updated.rate;
      }
      return updated;
    };

    if (type === 'finished') {
      setFinishedProducts(finishedProducts.map(updateItem));
    } else if (type === 'raw') {
      setRawMaterials(rawMaterials.map(updateItem));
    } else {
      setAdditionalItems(additionalItems.map(updateItem));
    }
  };

  const calculateTotals = () => {
    const finishedTotal = finishedProducts.reduce((sum, item) => sum + item.amount, 0);
    const rawTotal = rawMaterials.reduce((sum, item) => sum + item.amount, 0);
    const additionalTotal = additionalItems.reduce((sum, item) => sum + item.amount, 0);
    const productionCost = rawTotal + additionalTotal;

    return { finishedTotal, rawTotal, additionalTotal, productionCost };
  };

  const totals = calculateTotals();

  const handleFormSubmit = (data: ProductionFormData) => {
    if (finishedProducts.length === 0) {
      toast.error('Please add at least one finished product');
      return;
    }

    if (rawMaterials.length === 0) {
      toast.error('Please add raw materials consumed');
      return;
    }

    const formData: ProductionFormData = {
      ...data,
      finishedProducts,
      rawMaterialsConsumed: rawMaterials,
      additionalItems,
    };

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Basic Details */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="productionNo">Production No *</Label>
              <Input
                id="productionNo"
                {...register('productionNo', { required: 'Production number is required' })}
                placeholder="PROD/001"
              />
              {errors.productionNo && (
                <p className="text-sm text-red-600 mt-1">{errors.productionNo.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="productionDate">Production Date *</Label>
              <Input
                id="productionDate"
                type="date"
                {...register('productionDate', { required: 'Production date is required' })}
              />
              {errors.productionDate && (
                <p className="text-sm text-red-600 mt-1">{errors.productionDate.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="batchNo">Batch No *</Label>
              <Input
                id="batchNo"
                {...register('batchNo', { required: 'Batch number is required' })}
                placeholder="BATCH-2024-001"
              />
              {errors.batchNo && (
                <p className="text-sm text-red-600 mt-1">{errors.batchNo.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="supervisorName">Supervisor Name *</Label>
              <Input
                id="supervisorName"
                {...register('supervisorName', { required: 'Supervisor name is required' })}
                placeholder="John Doe"
              />
              {errors.supervisorName && (
                <p className="text-sm text-red-600 mt-1">{errors.supervisorName.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="shiftName">Shift *</Label>
              <Select
                value={watch('shiftName')}
                onValueChange={(value) => setValue('shiftName', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Day">Day Shift</SelectItem>
                  <SelectItem value="Night">Night Shift</SelectItem>
                  <SelectItem value="General">General Shift</SelectItem>
                  <SelectItem value="Morning">Morning Shift</SelectItem>
                  <SelectItem value="Evening">Evening Shift</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="status">Status</Label>
              <Select
                value={watch('status')}
                onValueChange={(value: any) => setValue('status', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Production Details Tabs */}
      <Card>
        <CardContent className="pt-6">
          <Tabs defaultValue="finished" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="finished">
                <Package className="h-4 w-4 mr-2" />
                Finished Products ({finishedProducts.length})
              </TabsTrigger>
              <TabsTrigger value="raw">
                <Wrench className="h-4 w-4 mr-2" />
                Raw Materials ({rawMaterials.length})
              </TabsTrigger>
              <TabsTrigger value="additional">
                <DollarSign className="h-4 w-4 mr-2" />
                Additional Items ({additionalItems.length})
              </TabsTrigger>
            </TabsList>

            {/* Finished Products Tab */}
            <TabsContent value="finished" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Finished Products Produced</h3>
                <AddProductButton
                  products={products}
                  onAdd={(product, qty) => handleAddFinishedProduct(product, qty)}
                  label="Add Finished Product"
                  filterType="FG"
                />
              </div>

              {finishedProducts.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Package className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No finished products added yet</p>
                </div>
              ) : (
                <ProductionLineItemsTable
                  items={finishedProducts}
                  onRemove={handleRemoveFinishedProduct}
                  onUpdate={(id, field, value) => handleUpdateLineItem(id, field, value, 'finished')}
                  type="finished"
                />
              )}
            </TabsContent>

            {/* Raw Materials Tab */}
            <TabsContent value="raw" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Raw Materials Consumed</h3>
                <AddProductButton
                  products={products}
                  onAdd={(product, qty) => {
                    const newItem: ProductionLineItem = {
                      id: Date.now().toString(),
                      productId: product.id,
                      productCode: product.code,
                      productName: product.name,
                      quantity: qty,
                      unit: product.unit || 'PCS',
                      rate: product.purchasePrice || 0,
                      amount: qty * (product.purchasePrice || 0),
                    };
                    setRawMaterials([...rawMaterials, newItem]);
                  }}
                  label="Add Raw Material"
                  filterType="RM"
                />
              </div>

              {rawMaterials.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Wrench className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No raw materials added yet</p>
                  <p className="text-sm mt-1">Add finished products with BOM to auto-populate</p>
                </div>
              ) : (
                <ProductionLineItemsTable
                  items={rawMaterials}
                  onRemove={handleRemoveRawMaterial}
                  onUpdate={(id, field, value) => handleUpdateLineItem(id, field, value, 'raw')}
                  type="raw"
                />
              )}
            </TabsContent>

            {/* Additional Items Tab */}
            <TabsContent value="additional" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Additional Costs (Utilities, Labor, etc.)</h3>
                <AddProductButton
                  products={products}
                  onAdd={(product, qty) => {
                    const newItem: ProductionLineItem = {
                      id: Date.now().toString(),
                      productId: product.id,
                      productCode: product.code,
                      productName: product.name,
                      quantity: qty,
                      unit: product.unit || 'PCS',
                      rate: product.purchasePrice || 0,
                      amount: qty * (product.purchasePrice || 0),
                    };
                    setAdditionalItems([...additionalItems, newItem]);
                  }}
                  label="Add Additional Item"
                  filterType="all"
                />
              </div>

              {additionalItems.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <DollarSign className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No additional items added yet</p>
                </div>
              ) : (
                <ProductionLineItemsTable
                  items={additionalItems}
                  onRemove={handleRemoveAdditionalItem}
                  onUpdate={(id, field, value) => handleUpdateLineItem(id, field, value, 'additional')}
                  type="additional"
                />
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-3">
            <h3 className="font-medium flex items-center gap-2">
              <Calculator className="h-4 w-4" />
              Production Summary
            </h3>
            <Separator />
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <Label className="text-xs text-muted-foreground">Finished Products Value</Label>
                <p className="text-lg font-bold text-green-600">₹{totals.finishedTotal.toFixed(2)}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Raw Materials Cost</Label>
                <p className="text-lg font-bold text-red-600">₹{totals.rawTotal.toFixed(2)}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Additional Costs</Label>
                <p className="text-lg font-bold text-orange-600">₹{totals.additionalTotal.toFixed(2)}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Total Production Cost</Label>
                <p className="text-lg font-bold text-blue-600">₹{totals.productionCost.toFixed(2)}</p>
              </div>
            </div>

            {totals.finishedTotal < totals.productionCost && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-amber-800">
                  <p className="font-medium">Production Cost Exceeds Output Value</p>
                  <p>Cost: ₹{totals.productionCost.toFixed(2)} | Output: ₹{totals.finishedTotal.toFixed(2)} | Loss: ₹{(totals.productionCost - totals.finishedTotal).toFixed(2)}</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Remarks */}
      <Card>
        <CardContent className="pt-6">
          <div>
            <Label htmlFor="remarks">Remarks</Label>
            <Textarea
              id="remarks"
              {...register('remarks')}
              placeholder="Add any additional notes about this production..."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Form Actions */}
      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : initialData ? 'Update Production' : 'Save Production'}
        </Button>
      </div>
    </form>
  );
}

// Helper Components
interface AddProductButtonProps {
  products: any[];
  onAdd: (product: any, quantity: number) => void;
  label: string;
}

function AddProductButton({ products, onAdd, label, filterType }: AddProductButtonProps & { filterType?: 'RM' | 'FG' | 'all' }) {
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState<number>(1);

  // Filter products based on type
  const filteredProducts = filterType && filterType !== 'all'
    ? products.filter(p => p.productType === filterType)
    : products;

  // Transform products to AutocompleteOption format
  const productOptions = filteredProducts.map(p => ({
    value: p.id,
    label: `${p.code} - ${p.name}${p.productType ? ` [${p.productType}]` : ''}`,
    ...p, // Include all product data for later use
  }));

  const handleAdd = () => {
    if (!selectedProductId) {
      toast.error('Please select a product');
      return;
    }
    if (quantity <= 0) {
      toast.error('Please enter a valid quantity');
      return;
    }
    // Find the selected product from the options
    const selectedOption = productOptions.find(opt => opt.value === selectedProductId);
    if (selectedOption) {
      onAdd(selectedOption, quantity);
    }
    setSelectedProductId(null);
    setQuantity(1);
  };

  return (
    <div className="flex items-end gap-2">
      <div className="w-64">
        <Autocomplete
          options={productOptions}
          value={selectedProductId}
          onChange={(value) => setSelectedProductId(value)}
          placeholder="Select product..."
        />
      </div>
      <Input
        type="number"
        value={quantity}
        onChange={(e) => setQuantity(parseFloat(e.target.value) || 0)}
        placeholder="Qty"
        className="w-24"
        step="0.01"
      />
      <Button type="button" onClick={handleAdd}>
        <Plus className="h-4 w-4 mr-1" />
        {label}
      </Button>
    </div>
  );
}

interface ProductionLineItemsTableProps {
  items: ProductionLineItem[];
  onRemove: (id: string) => void;
  onUpdate: (id: string, field: keyof ProductionLineItem, value: any) => void;
  type: 'finished' | 'raw' | 'additional';
}

function ProductionLineItemsTable({ items, onRemove, onUpdate, type }: ProductionLineItemsTableProps) {
  return (
    <div className="border rounded-lg overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-3 py-2 text-left text-xs font-medium">Product</th>
            <th className="px-3 py-2 text-right text-xs font-medium">Quantity</th>
            <th className="px-3 py-2 text-left text-xs font-medium">Unit</th>
            <th className="px-3 py-2 text-right text-xs font-medium">Rate</th>
            <th className="px-3 py-2 text-right text-xs font-medium">Amount</th>
            <th className="px-3 py-2 text-center text-xs font-medium w-20">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-gray-50">
              <td className="px-3 py-2">
                <div>
                  <p className="font-medium text-sm">{item.productName}</p>
                  <p className="text-xs text-muted-foreground">{item.productCode}</p>
                </div>
              </td>
              <td className="px-3 py-2">
                <Input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => onUpdate(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                  className="h-8 text-right"
                  step="0.01"
                />
              </td>
              <td className="px-3 py-2 text-sm">{item.unit}</td>
              <td className="px-3 py-2">
                <Input
                  type="number"
                  value={item.rate}
                  onChange={(e) => onUpdate(item.id, 'rate', parseFloat(e.target.value) || 0)}
                  className="h-8 text-right"
                  step="0.01"
                />
              </td>
              <td className="px-3 py-2 text-right font-medium">
                ₹{item.amount.toFixed(2)}
              </td>
              <td className="px-3 py-2 text-center">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemove(item.id)}
                  className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot className="bg-gray-50 font-medium">
          <tr>
            <td colSpan={4} className="px-3 py-2 text-right">Total:</td>
            <td className="px-3 py-2 text-right">
              ₹{items.reduce((sum, item) => sum + item.amount, 0).toFixed(2)}
            </td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}