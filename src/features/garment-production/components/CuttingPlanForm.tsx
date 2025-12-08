import { useForm } from 'react-hook-form@7.55.0';
import { useState } from 'react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { useGetProductsQuery } from '../../../features/products/api/productsApi';
import { useGetFabricTypesQuery } from '../api/garmentProductionApi';
import { useGetSalesOrdersQuery } from '../../../features/sales-orders/api/salesOrdersApi';
import { CuttingPlan, SizeBreakdown } from '../types/garmentTypes';
import { Plus, Trash2, Scissors, Package, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface CuttingPlanFormProps {
  initialData?: Partial<CuttingPlan>;
  onSubmit: (data: CuttingPlan) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const TROUSER_SIZES = ['28', '30', '32', '34', '36', '38', '40', '42', 'S', 'M', 'L', 'XL', 'XXL'];

export function CuttingPlanForm({ initialData, onSubmit, onCancel, isLoading }: CuttingPlanFormProps) {
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<CuttingPlan>({
    defaultValues: {
      planNo: initialData?.planNo || '',
      planDate: initialData?.planDate || new Date().toISOString().split('T')[0],
      styleId: initialData?.styleId || '',
      color: initialData?.color || '',
      orderNo: initialData?.orderNo || '',
      salesOrderId: initialData?.salesOrderId || '',
      salesOrderNo: initialData?.salesOrderNo || '',
      orderQty: initialData?.orderQty || 0,
      sizeBreakdown: initialData?.sizeBreakdown || [],
      requiredFabric: initialData?.requiredFabric || 0,
      fabricUnit: initialData?.fabricUnit || 'meters',
      remarks: initialData?.remarks || '',
      status: initialData?.status || 'draft',
    },
  });

  const { data: products = [] } = useGetProductsQuery();
  const { data: fabricTypes = [] } = useGetFabricTypesQuery();
  const { data: salesOrders = [] } = useGetSalesOrdersQuery();
  
  const [sizeBreakdown, setSizeBreakdown] = useState<SizeBreakdown[]>(
    initialData?.sizeBreakdown || []
  );
  const [newSize, setNewSize] = useState('');
  const [newQty, setNewQty] = useState(0);

  const selectedStyleId = watch('styleId');
  const selectedFabricId = watch('fabricId');
  const selectedSalesOrderId = watch('salesOrderId');

  // Map products to style options (products are used as styles)
  const styleOptions = products.map(p => ({
    value: p.id,
    label: `${p.code || p.id} - ${p.name}`,
    description: p.category || 'Trouser',
  }));

  const fabricOptions = fabricTypes.map(f => ({
    value: f.id,
    label: `${f.fabricCode} - ${f.fabricName}`,
    description: `${f.color} | ${f.width}${f.widthUnit}`,
  }));

  // Map sales orders to options
  const salesOrderOptions = salesOrders
    .filter(so => so.status !== 'cancelled' && so.status !== 'fulfilled')
    .map(so => ({
      value: so.id,
      label: so.orderNumber,
      description: `${so.customerName || 'N/A'} | ${so.items?.length || 0} items | ₹${so.total?.toLocaleString('en-IN') || 0}`,
    }));

  // Auto-populate Order No when Sales Order is selected
  const handleSalesOrderChange = (value: string | null) => {
    setValue('salesOrderId', value || '');
    if (value) {
      const selectedOrder = salesOrders.find(so => so.id === value);
      if (selectedOrder) {
        setValue('salesOrderNo', selectedOrder.orderNumber);
        if (!watch('orderNo')) {
          setValue('orderNo', selectedOrder.orderNumber);
        }
      }
    } else {
      setValue('salesOrderNo', '');
    }
  };

  const handleAddSize = () => {
    if (!newSize) {
      toast.error('Please select a size');
      return;
    }
    if (newQty <= 0) {
      toast.error('Please enter valid quantity');
      return;
    }
    
    const exists = sizeBreakdown.find(s => s.size === newSize);
    if (exists) {
      toast.error('Size already added');
      return;
    }

    setSizeBreakdown([...sizeBreakdown, { size: newSize, quantity: newQty }]);
    setNewSize('');
    setNewQty(0);
  };

  const handleRemoveSize = (size: string) => {
    setSizeBreakdown(sizeBreakdown.filter(s => s.size !== size));
  };

  const handleUpdateSizeQty = (size: string, quantity: number) => {
    setSizeBreakdown(sizeBreakdown.map(s => 
      s.size === size ? { ...s, quantity } : s
    ));
  };

  const calculateTotals = () => {
    const totalPieces = sizeBreakdown.reduce((sum, s) => sum + s.quantity, 0);
    return { totalPieces };
  };

  const totals = calculateTotals();

  const handleFormSubmit = (data: CuttingPlan) => {
    if (!data.styleId) {
      toast.error('Please select a style');
      return;
    }
    if (!data.fabricId) {
      toast.error('Please select a fabric');
      return;
    }
    if (sizeBreakdown.length === 0) {
      toast.error('Please add size breakdown');
      return;
    }

    const selectedStyle = products.find(p => p.id === data.styleId);
    const selectedFabric = fabricTypes.find(f => f.id === data.fabricId);

    const formData: CuttingPlan = {
      ...data,
      styleName: selectedStyle?.name || '',
      fabricName: selectedFabric?.fabricName || '',
      sizeBreakdown,
      totalPieces: totals.totalPieces,
    };

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Basic Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Scissors className="h-5 w-5" />
            Cutting Plan Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="planNo">Plan No *</Label>
              <Input
                id="planNo"
                {...register('planNo', { required: 'Plan number is required' })}
                placeholder="CP-001"
              />
              {errors.planNo && (
                <p className="text-sm text-red-600 mt-1">{errors.planNo.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="planDate">Plan Date *</Label>
              <Input
                id="planDate"
                type="date"
                {...register('planDate', { required: 'Plan date is required' })}
              />
              {errors.planDate && (
                <p className="text-sm text-red-600 mt-1">{errors.planDate.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="orderNo">Order No</Label>
              <Input
                id="orderNo"
                {...register('orderNo')}
                placeholder="ORD-001"
              />
            </div>
          </div>

          {/* Sales Order Linking */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-3">
              <ShoppingCart className="h-5 w-5 text-blue-600 mt-0.5" />
              <div className="flex-1">
                <Label htmlFor="salesOrderId" className="text-blue-900">Link to Sales Order (Optional)</Label>
                <p className="text-xs text-blue-700 mb-2">Connect this cutting plan to an existing sales order</p>
                <Autocomplete
                  options={salesOrderOptions}
                  value={selectedSalesOrderId}
                  onChange={handleSalesOrderChange}
                  placeholder="Search sales order..."
                  emptyMessage="No active sales orders found"
                />
                {selectedSalesOrderId && (
                  <p className="text-xs text-green-700 mt-2 flex items-center gap-1">
                    ✓ Linked to sales order: <strong>{watch('salesOrderNo')}</strong>
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="styleId">Style *</Label>
              <Autocomplete
                options={styleOptions}
                value={selectedStyleId}
                onChange={(value) => setValue('styleId', value || '')}
                placeholder="Select style..."
              />
              {errors.styleId && (
                <p className="text-sm text-red-600 mt-1">{errors.styleId.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="fabricId">Fabric *</Label>
              <Autocomplete
                options={fabricOptions}
                value={selectedFabricId}
                onChange={(value) => setValue('fabricId', value || '')}
                placeholder="Select fabric..."
              />
              {errors.fabricId && (
                <p className="text-sm text-red-600 mt-1">{errors.fabricId.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="color">Color *</Label>
              <Input
                id="color"
                {...register('color', { required: 'Color is required' })}
                placeholder="Navy Blue"
              />
              {errors.color && (
                <p className="text-sm text-red-600 mt-1">{errors.color.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="orderQty">Order Quantity</Label>
              <Input
                id="orderQty"
                type="number"
                {...register('orderQty', { valueAsNumber: true })}
                placeholder="1000"
              />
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
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="in-cutting">In Cutting</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Size Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Size-wise Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add Size */}
          <div className="flex items-end gap-2">
            <div className="w-40">
              <Label>Size</Label>
              <Select value={newSize} onValueChange={setNewSize}>
                <SelectTrigger>
                  <SelectValue placeholder="Select size" />
                </SelectTrigger>
                <SelectContent>
                  {TROUSER_SIZES.map(size => (
                    <SelectItem key={size} value={size}>{size}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="w-32">
              <Label>Quantity</Label>
              <Input
                type="number"
                value={newQty || ''}
                onChange={(e) => setNewQty(parseInt(e.target.value) || 0)}
                placeholder="0"
              />
            </div>
            <Button type="button" onClick={handleAddSize}>
              <Plus className="h-4 w-4 mr-1" />
              Add Size
            </Button>
          </div>

          {/* Size Table */}
          {sizeBreakdown.length > 0 && (
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left">Size</th>
                    <th className="px-4 py-2 text-right">Quantity</th>
                    <th className="px-4 py-2 text-center w-20">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {sizeBreakdown.map((item) => (
                    <tr key={item.size} className="hover:bg-gray-50">
                      <td className="px-4 py-2 font-medium">{item.size}</td>
                      <td className="px-4 py-2">
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => handleUpdateSizeQty(item.size, parseInt(e.target.value) || 0)}
                          className="h-8 text-right"
                        />
                      </td>
                      <td className="px-4 py-2 text-center">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveSize(item.size)}
                          className="h-8 w-8 p-0 text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gray-50 font-medium">
                  <tr>
                    <td className="px-4 py-2">Total Pieces:</td>
                    <td className="px-4 py-2 text-right text-lg">{totals.totalPieces}</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}

          {sizeBreakdown.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Package className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No sizes added yet</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Fabric Requirements */}
      <Card>
        <CardHeader>
          <CardTitle>Fabric Requirements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="requiredFabric">Required Fabric</Label>
              <Input
                id="requiredFabric"
                type="number"
                step="0.01"
                {...register('requiredFabric', { valueAsNumber: true })}
                placeholder="1500.50"
              />
            </div>
            <div>
              <Label htmlFor="fabricUnit">Unit</Label>
              <Select
                value={watch('fabricUnit')}
                onValueChange={(value) => setValue('fabricUnit', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="meters">Meters</SelectItem>
                  <SelectItem value="yards">Yards</SelectItem>
                  <SelectItem value="kg">Kilograms</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4">
            <Label htmlFor="remarks">Remarks</Label>
            <Textarea
              id="remarks"
              {...register('remarks')}
              placeholder="Additional notes..."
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
          {isLoading ? 'Saving...' : initialData ? 'Update Plan' : 'Save Plan'}
        </Button>
      </div>
    </form>
  );
}