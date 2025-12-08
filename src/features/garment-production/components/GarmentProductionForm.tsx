import { useForm } from 'react-hook-form@7.55.0';
import { useState, useEffect } from 'react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Textarea } from '../../../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { Badge } from '../../../components/ui/badge';
import { useGetProductsQuery } from '../../../features/products/api/productsApi';
import { useGetFabricTypesQuery, useGetCuttingPlansQuery } from '../api/garmentProductionApi';
import { GarmentProductionEntry, SizeBreakdown, WorkerProduction } from '../types/garmentTypes';
import { Plus, Trash2, Users, Package, DollarSign, AlertCircle, CheckCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface GarmentProductionFormProps {
  initialData?: Partial<GarmentProductionEntry>;
  onSubmit: (data: GarmentProductionEntry) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const TROUSER_SIZES = ['28', '30', '32', '34', '36', '38', '40', '42', 'S', 'M', 'L', 'XL', 'XXL'];
const OPERATIONS = ['cutting', 'sewing', 'finishing', 'checking', 'packing'];

export function GarmentProductionForm({ initialData, onSubmit, onCancel, isLoading }: GarmentProductionFormProps) {
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<GarmentProductionEntry>({
    defaultValues: {
      productionNo: initialData?.productionNo || '',
      productionDate: initialData?.productionDate || new Date().toISOString().split('T')[0],
      operation: initialData?.operation || 'sewing',
      shift: initialData?.shift || 'Day',
      supervisorName: initialData?.supervisorName || '',
      color: initialData?.color || '',
      orderNo: initialData?.orderNo || '',
      batchNo: initialData?.batchNo || '',
      status: initialData?.status || 'draft',
    },
  });

  const { data: products = [] } = useGetProductsQuery();
  const { data: fabricTypes = [] } = useGetFabricTypesQuery();
  const { data: cuttingPlans = [] } = useGetCuttingPlansQuery();
  
  const [sizeBreakdown, setSizeBreakdown] = useState<SizeBreakdown[]>(
    initialData?.sizeBreakdown || []
  );
  const [workerProduction, setWorkerProduction] = useState<WorkerProduction[]>(
    initialData?.workerProduction || []
  );
  const [approved, setApproved] = useState(initialData?.approved || 0);
  const [rejected, setRejected] = useState(initialData?.rejected || 0);
  const [reworkRequired, setReworkRequired] = useState(initialData?.reworkRequired || 0);

  const selectedStyleId = watch('styleId');
  const selectedFabricTypeId = watch('fabricTypeId');
  const selectedCuttingPlanId = watch('cuttingPlanId');

  // Map products to style options (products are used as styles)
  const styleOptions = products.map(s => ({
    value: s.id,
    label: `${s.code || s.id} - ${s.name}`,
    description: s.category || 'Trouser',
  }));

  const fabricTypeOptions = fabricTypes.map(f => ({
    value: f.id,
    label: `${f.fabricCode} - ${f.fabricName}`,
    description: `${f.color}`,
  }));

  const cuttingPlanOptions = cuttingPlans.map(cp => ({
    value: cp.id,
    label: `${cp.planNo} - ${cp.styleName}`,
    description: `${cp.color} | ${cp.totalPieces} pcs`,
  }));

  // Load cutting plan data when selected
  useEffect(() => {
    if (selectedCuttingPlanId) {
      const plan = cuttingPlans.find(cp => cp.id === selectedCuttingPlanId);
      if (plan) {
        setValue('styleId', plan.styleId);
        setValue('fabricTypeId', plan.fabricTypeId);
        setValue('color', plan.color);
        setSizeBreakdown(plan.sizeBreakdown.map(sb => ({ ...sb, quantity: 0 })));
      }
    }
  }, [selectedCuttingPlanId]);

  // Size Breakdown Management
  const [newSize, setNewSize] = useState('');
  const [newSizeQty, setNewSizeQty] = useState(0);

  const handleAddSize = () => {
    if (!newSize) {
      toast.error('Please select a size');
      return;
    }
    if (newSizeQty <= 0) {
      toast.error('Please enter valid quantity');
      return;
    }
    
    const exists = sizeBreakdown.find(s => s.size === newSize);
    if (exists) {
      toast.error('Size already added');
      return;
    }

    setSizeBreakdown([...sizeBreakdown, { size: newSize, quantity: newSizeQty }]);
    setNewSize('');
    setNewSizeQty(0);
  };

  const handleRemoveSize = (size: string) => {
    setSizeBreakdown(sizeBreakdown.filter(s => s.size !== size));
  };

  const handleUpdateSizeQty = (size: string, quantity: number) => {
    setSizeBreakdown(sizeBreakdown.map(s => 
      s.size === size ? { ...s, quantity } : s
    ));
  };

  // Worker Production Management
  const [workerName, setWorkerName] = useState('');
  const [workerCode, setWorkerCode] = useState('');
  const [workerOperation, setWorkerOperation] = useState('sewing');
  const [workerRate, setWorkerRate] = useState(0);
  const [workerSizes, setWorkerSizes] = useState<SizeBreakdown[]>([]);

  const handleAddWorker = () => {
    if (!workerName) {
      toast.error('Please enter worker name');
      return;
    }
    if (workerSizes.length === 0) {
      toast.error('Please add size-wise production for the worker');
      return;
    }

    const totalPieces = workerSizes.reduce((sum, s) => sum + s.quantity, 0);
    const amount = totalPieces * workerRate;

    const newWorker: WorkerProduction = {
      workerId: Date.now().toString(),
      workerName,
      workerCode,
      operation: workerOperation,
      sizeBreakdown: workerSizes,
      totalPieces,
      rate: workerRate,
      amount,
    };

    setWorkerProduction([...workerProduction, newWorker]);
    setWorkerName('');
    setWorkerCode('');
    setWorkerOperation('sewing');
    setWorkerRate(0);
    setWorkerSizes([]);
    toast.success('Worker added successfully');
  };

  const handleRemoveWorker = (workerId: string) => {
    setWorkerProduction(workerProduction.filter(w => w.workerId !== workerId));
  };

  const handleAddWorkerSize = (size: string, qty: number) => {
    const exists = workerSizes.find(s => s.size === size);
    if (exists) {
      setWorkerSizes(workerSizes.map(s => s.size === size ? { ...s, quantity: qty } : s));
    } else {
      setWorkerSizes([...workerSizes, { size, quantity: qty }]);
    }
  };

  const calculateTotals = () => {
    const totalProduced = sizeBreakdown.reduce((sum, s) => sum + s.quantity, 0);
    const totalWorkerCost = workerProduction.reduce((sum, w) => sum + w.amount, 0);
    const rejectionPercentage = totalProduced > 0 ? (rejected / totalProduced) * 100 : 0;
    
    return {
      totalProduced,
      totalWorkerCost,
      rejectionPercentage: rejectionPercentage.toFixed(2),
    };
  };

  const totals = calculateTotals();

  const handleFormSubmit = (data: GarmentProductionEntry) => {
    if (!data.styleId) {
      toast.error('Please select a style');
      return;
    }
    if (sizeBreakdown.length === 0) {
      toast.error('Please add size breakdown');
      return;
    }

    const selectedStyle = products.find(s => s.id === data.styleId);
    const selectedFabricType = fabricTypes.find(f => f.id === data.fabricTypeId);

    const formData: GarmentProductionEntry = {
      ...data,
      styleNo: selectedStyle?.code || '',
      styleName: selectedStyle?.name || '',
      fabricName: selectedFabricType?.fabricName || '',
      sizeBreakdown,
      totalProduced: totals.totalProduced,
      workerProduction,
      totalWorkerCost: totals.totalWorkerCost,
      approved,
      rejected,
      reworkRequired,
      rejectionPercentage: parseFloat(totals.rejectionPercentage),
      fabricCost: 0, // Calculate based on fabric consumption
      laborCost: totals.totalWorkerCost,
      overheadCost: 0,
      totalCost: totals.totalWorkerCost,
      costPerPiece: totals.totalProduced > 0 ? totals.totalWorkerCost / totals.totalProduced : 0,
    };

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Basic Details */}
      <Card>
        <CardHeader>
          <CardTitle>Production Entry Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="productionNo">Production No *</Label>
              <Input
                id="productionNo"
                {...register('productionNo', { required: 'Production number is required' })}
                placeholder="PROD-001"
              />
              {errors.productionNo && (
                <p className="text-sm text-red-600 mt-1">{errors.productionNo.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="productionDate">Date *</Label>
              <Input
                id="productionDate"
                type="date"
                {...register('productionDate', { required: 'Date is required' })}
              />
            </div>

            <div>
              <Label htmlFor="operation">Operation *</Label>
              <Select
                value={watch('operation')}
                onValueChange={(value: any) => setValue('operation', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cutting">Cutting</SelectItem>
                  <SelectItem value="sewing">Sewing</SelectItem>
                  <SelectItem value="finishing">Finishing</SelectItem>
                  <SelectItem value="checking">Checking</SelectItem>
                  <SelectItem value="packing">Packing</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="shift">Shift</Label>
              <Select
                value={watch('shift')}
                onValueChange={(value: any) => setValue('shift', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Day">Day</SelectItem>
                  <SelectItem value="Night">Night</SelectItem>
                  <SelectItem value="General">General</SelectItem>
                  <SelectItem value="Morning">Morning</SelectItem>
                  <SelectItem value="Evening">Evening</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="cuttingPlanId">Cutting Plan (Optional)</Label>
              <Autocomplete
                options={cuttingPlanOptions}
                value={selectedCuttingPlanId}
                onChange={(value) => setValue('cuttingPlanId', value || undefined)}
                placeholder="Select cutting plan..."
              />
            </div>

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
              <Label htmlFor="fabricTypeId">Fabric</Label>
              <Autocomplete
                options={fabricTypeOptions}
                value={selectedFabricTypeId}
                onChange={(value) => setValue('fabricTypeId', value || '')}
                placeholder="Select fabric..."
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="color">Color *</Label>
              <Input
                id="color"
                {...register('color', { required: 'Color is required' })}
                placeholder="Navy Blue"
              />
            </div>

            <div>
              <Label htmlFor="orderNo">Order No</Label>
              <Input
                id="orderNo"
                {...register('orderNo')}
                placeholder="ORD-001"
              />
            </div>

            <div>
              <Label htmlFor="batchNo">Batch No</Label>
              <Input
                id="batchNo"
                {...register('batchNo')}
                placeholder="BATCH-001"
              />
            </div>

            <div>
              <Label htmlFor="supervisorName">Supervisor *</Label>
              <Input
                id="supervisorName"
                {...register('supervisorName', { required: 'Supervisor is required' })}
                placeholder="John Doe"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for Size Breakdown and Worker Production */}
      <Card>
        <CardContent className="pt-6">
          <Tabs defaultValue="sizes" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="sizes">
                <Package className="h-4 w-4 mr-2" />
                Size Breakdown ({sizeBreakdown.length})
              </TabsTrigger>
              <TabsTrigger value="workers">
                <Users className="h-4 w-4 mr-2" />
                Worker Production ({workerProduction.length})
              </TabsTrigger>
              <TabsTrigger value="quality">
                <CheckCircle className="h-4 w-4 mr-2" />
                Quality Check
              </TabsTrigger>
            </TabsList>

            {/* Size Breakdown Tab */}
            <TabsContent value="sizes" className="space-y-4">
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
                    value={newSizeQty || ''}
                    onChange={(e) => setNewSizeQty(parseInt(e.target.value) || 0)}
                    placeholder="0"
                  />
                </div>
                <Button type="button" onClick={handleAddSize}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Size
                </Button>
              </div>

              {sizeBreakdown.length > 0 ? (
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
                        <td className="px-4 py-2">Total:</td>
                        <td className="px-4 py-2 text-right text-lg">{totals.totalProduced}</td>
                        <td></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Package className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No sizes added yet</p>
                </div>
              )}
            </TabsContent>

            {/* Worker Production Tab */}
            <TabsContent value="workers" className="space-y-4">
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="pt-6 space-y-4">
                  <h4 className="font-medium">Add Worker Production</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Worker Name *</Label>
                      <Input
                        value={workerName}
                        onChange={(e) => setWorkerName(e.target.value)}
                        placeholder="Worker name"
                      />
                    </div>
                    <div>
                      <Label>Worker Code</Label>
                      <Input
                        value={workerCode}
                        onChange={(e) => setWorkerCode(e.target.value)}
                        placeholder="EMP-001"
                      />
                    </div>
                    <div>
                      <Label>Operation</Label>
                      <Select value={workerOperation} onValueChange={setWorkerOperation}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cutting">Cutting</SelectItem>
                          <SelectItem value="sewing">Sewing</SelectItem>
                          <SelectItem value="finishing">Finishing</SelectItem>
                          <SelectItem value="checking">Checking</SelectItem>
                          <SelectItem value="packing">Packing</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Rate per Piece (₹)</Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={workerRate || ''}
                        onChange={(e) => setWorkerRate(parseFloat(e.target.value) || 0)}
                        placeholder="0.00"
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Size-wise Production</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                      {sizeBreakdown.map(sb => (
                        <div key={sb.size} className="flex items-center gap-2">
                          <Label className="w-12">{sb.size}:</Label>
                          <Input
                            type="number"
                            className="h-8"
                            placeholder="0"
                            onChange={(e) => handleAddWorkerSize(sb.size, parseInt(e.target.value) || 0)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button type="button" onClick={handleAddWorker} className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Worker
                  </Button>
                </CardContent>
              </Card>

              {workerProduction.length > 0 ? (
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left">Worker</th>
                        <th className="px-4 py-2 text-left">Operation</th>
                        <th className="px-4 py-2 text-right">Total Pieces</th>
                        <th className="px-4 py-2 text-right">Rate</th>
                        <th className="px-4 py-2 text-right">Amount</th>
                        <th className="px-4 py-2 text-center w-20">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {workerProduction.map((worker) => (
                        <tr key={worker.workerId} className="hover:bg-gray-50">
                          <td className="px-4 py-2">
                            <div>
                              <p className="font-medium">{worker.workerName}</p>
                              <p className="text-xs text-muted-foreground">{worker.workerCode}</p>
                            </div>
                          </td>
                          <td className="px-4 py-2">
                            <Badge variant="outline">{worker.operation}</Badge>
                          </td>
                          <td className="px-4 py-2 text-right">{worker.totalPieces}</td>
                          <td className="px-4 py-2 text-right">₹{worker.rate.toFixed(2)}</td>
                          <td className="px-4 py-2 text-right font-medium">₹{worker.amount.toFixed(2)}</td>
                          <td className="px-4 py-2 text-center">
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemoveWorker(worker.workerId)}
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
                        <td colSpan={4} className="px-4 py-2 text-right">Total Labor Cost:</td>
                        <td className="px-4 py-2 text-right text-lg">₹{totals.totalWorkerCost.toFixed(2)}</td>
                        <td></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Users className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No workers added yet</p>
                </div>
              )}
            </TabsContent>

            {/* Quality Check Tab */}
            <TabsContent value="quality" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="approved">Approved Quantity</Label>
                  <Input
                    id="approved"
                    type="number"
                    value={approved || ''}
                    onChange={(e) => setApproved(parseInt(e.target.value) || 0)}
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label htmlFor="rejected">Rejected Quantity</Label>
                  <Input
                    id="rejected"
                    type="number"
                    value={rejected || ''}
                    onChange={(e) => setRejected(parseInt(e.target.value) || 0)}
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label htmlFor="reworkRequired">Rework Required</Label>
                  <Input
                    id="reworkRequired"
                    type="number"
                    value={reworkRequired || ''}
                    onChange={(e) => setReworkRequired(parseInt(e.target.value) || 0)}
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-green-50 border-green-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Approved</p>
                        <p className="text-2xl font-bold text-green-600">{approved}</p>
                      </div>
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-red-50 border-red-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Rejection %</p>
                        <p className="text-2xl font-bold text-red-600">{totals.rejectionPercentage}%</p>
                      </div>
                      <AlertCircle className="h-8 w-8 text-red-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Remarks & Status */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="remarks">Remarks</Label>
              <Textarea
                id="remarks"
                {...register('remarks')}
                placeholder="Additional notes..."
                rows={3}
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
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="quality-check">Quality Check</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                </SelectContent>
              </Select>
            </div>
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