import { useState, useEffect } from 'react';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select';
import { Badge } from '../../../components/ui/badge';
import { ProductionOperation, OperationStep, SizeBreakdown } from '../types/garmentTypes';
import { useGetCuttingPlansQuery } from '../api/garmentProductionApi';
import { Plus, Trash2, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Textarea } from '../../../components/ui/textarea';

interface ProductionOperationFormProps {
  initialData?: ProductionOperation;
  onSubmit: (data: ProductionOperation) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const OPERATION_TYPES = [
  { value: 'front-cutting', label: 'Front Cutting', category: 'Cutting' },
  { value: 'back-cutting', label: 'Back Cutting', category: 'Cutting' },
  { value: 'pocket-cutting', label: 'Pocket Cutting', category: 'Cutting' },
  { value: 'waistband-cutting', label: 'Waistband Cutting', category: 'Cutting' },
  { value: 'front-sewing', label: 'Front Sewing', category: 'Sewing' },
  { value: 'back-sewing', label: 'Back Sewing', category: 'Sewing' },
  { value: 'pocket-sewing', label: 'Pocket Sewing', category: 'Sewing' },
  { value: 'zipper-attachment', label: 'Zipper Attachment', category: 'Sewing' },
  { value: 'waistband-attachment', label: 'Waistband Attachment', category: 'Sewing' },
  { value: 'hem-stitching', label: 'Hem Stitching', category: 'Sewing' },
  { value: 'button-hole', label: 'Button Hole', category: 'Finishing' },
  { value: 'button-attachment', label: 'Button Attachment', category: 'Finishing' },
  { value: 'finishing', label: 'Finishing', category: 'Finishing' },
  { value: 'ironing', label: 'Ironing', category: 'Finishing' },
  { value: 'checking', label: 'Quality Checking', category: 'QC' },
  { value: 'packing', label: 'Packing', category: 'Packing' },
];

const REQUIRED_OPERATIONS_FOR_TROUSER = [
  'front-cutting', 'back-cutting', 'pocket-cutting', 'waistband-cutting',
  'front-sewing', 'back-sewing', 'pocket-sewing', 'zipper-attachment',
  'waistband-attachment', 'hem-stitching', 'button-hole', 'button-attachment',
  'finishing', 'checking', 'packing'
];

const COMMON_SIZES = ['28', '30', '32', '34', '36', '38', '40', '42'];

const SAMPLE_WORKERS = [
  { id: 'W001', name: 'Ram Kumar', code: 'W001' },
  { id: 'W002', name: 'Shyam Singh', code: 'W002' },
  { id: 'W003', name: 'Mohan Das', code: 'W003' },
  { id: 'W004', name: 'Sohan Lal', code: 'W004' },
  { id: 'W005', name: 'Kiran Sharma', code: 'W005' },
  { id: 'W006', name: 'Neha Verma', code: 'W006' },
  { id: 'W007', name: 'Priya Patel', code: 'W007' },
  { id: 'W008', name: 'Rajesh Yadav', code: 'W008' },
];

export function ProductionOperationForm({
  initialData,
  onSubmit,
  onCancel,
  isLoading,
}: ProductionOperationFormProps) {
  const { data: cuttingPlans = [] } = useGetCuttingPlansQuery();

  const [formData, setFormData] = useState<Partial<ProductionOperation>>({
    operationNo: '',
    operationDate: new Date().toISOString().split('T')[0],
    cuttingPlanId: '',
    cuttingPlanNo: '',
    styleId: '',
    styleName: '',
    fabricId: '',
    fabricName: '',
    color: '',
    orderNo: '',
    batchNo: '',
    operations: [],
    totalOperations: 0,
    totalWorkers: 0,
    totalQuantityProcessed: 0,
    totalLaborCost: 0,
    requiredOperations: REQUIRED_OPERATIONS_FOR_TROUSER,
    completedOperations: [],
    progressPercentage: 0,
    isComplete: false,
    averageCostPerPiece: 0,
    remarks: '',
    status: 'draft',
  });

  const [currentOperation, setCurrentOperation] = useState<Partial<OperationStep>>({
    id: '',
    operation: 'front-cutting' as any,
    operationName: 'Front Cutting',
    workerId: '',
    workerName: '',
    workerCode: '',
    completedDate: new Date().toISOString().split('T')[0],
    completedTime: new Date().toTimeString().slice(0, 5),
    sizeBreakdown: COMMON_SIZES.map(size => ({ size, quantity: 0 })),
    totalQuantity: 0,
    rate: 0,
    amount: 0,
    qualityRating: 'Good' as any,
    remarks: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleCuttingPlanChange = (cuttingPlanId: string) => {
    const plan = cuttingPlans.find(p => p.id === cuttingPlanId);
    if (plan) {
      setFormData(prev => ({
        ...prev,
        cuttingPlanId: plan.id,
        cuttingPlanNo: plan.planNo,
        styleId: plan.styleId,
        styleName: plan.styleName,
        fabricId: plan.fabricId,
        fabricName: plan.fabricName,
        color: plan.color,
        orderNo: plan.orderNo || '',
      }));
      
      // Initialize size breakdown based on cutting plan
      setCurrentOperation(prev => ({
        ...prev,
        sizeBreakdown: plan.sizeBreakdown.map(sb => ({ ...sb, quantity: 0 })),
      }));
    }
  };

  const handleOperationTypeChange = (operation: string) => {
    const opType = OPERATION_TYPES.find(o => o.value === operation);
    setCurrentOperation(prev => ({
      ...prev,
      operation: operation as any,
      operationName: opType?.label || '',
    }));
  };

  const handleWorkerChange = (workerId: string) => {
    const worker = SAMPLE_WORKERS.find(w => w.id === workerId);
    if (worker) {
      setCurrentOperation(prev => ({
        ...prev,
        workerId: worker.id,
        workerName: worker.name,
        workerCode: worker.code,
      }));
    }
  };

  const handleSizeQuantityChange = (index: number, quantity: number) => {
    setCurrentOperation(prev => {
      const newSizeBreakdown = [...(prev.sizeBreakdown || [])];
      newSizeBreakdown[index] = { ...newSizeBreakdown[index], quantity };
      const totalQuantity = newSizeBreakdown.reduce((sum, sb) => sum + sb.quantity, 0);
      const amount = totalQuantity * (prev.rate || 0);
      
      return {
        ...prev,
        sizeBreakdown: newSizeBreakdown,
        totalQuantity,
        amount,
      };
    });
  };

  const handleRateChange = (rate: number) => {
    setCurrentOperation(prev => ({
      ...prev,
      rate,
      amount: (prev.totalQuantity || 0) * rate,
    }));
  };

  const addOperation = () => {
    if (!currentOperation.workerId || !currentOperation.operation || currentOperation.totalQuantity === 0) {
      alert('Please fill all operation details including worker, operation type, and quantities');
      return;
    }

    const newOperation: OperationStep = {
      id: Date.now().toString(),
      operation: currentOperation.operation!,
      operationName: currentOperation.operationName!,
      workerId: currentOperation.workerId!,
      workerName: currentOperation.workerName!,
      workerCode: currentOperation.workerCode,
      completedDate: currentOperation.completedDate!,
      completedTime: currentOperation.completedTime!,
      sizeBreakdown: currentOperation.sizeBreakdown!,
      totalQuantity: currentOperation.totalQuantity!,
      rate: currentOperation.rate!,
      amount: currentOperation.amount!,
      qualityRating: currentOperation.qualityRating,
      remarks: currentOperation.remarks,
    };

    const updatedOperations = [...(formData.operations || []), newOperation];
    const completedOps = Array.from(new Set(updatedOperations.map(op => op.operation)));
    const uniqueWorkers = Array.from(new Set(updatedOperations.map(op => op.workerId)));
    const totalQty = updatedOperations.reduce((sum, op) => sum + op.totalQuantity, 0);
    const totalCost = updatedOperations.reduce((sum, op) => sum + op.amount, 0);
    const progress = (completedOps.length / REQUIRED_OPERATIONS_FOR_TROUSER.length) * 100;

    setFormData(prev => ({
      ...prev,
      operations: updatedOperations,
      totalOperations: updatedOperations.length,
      totalWorkers: uniqueWorkers.length,
      totalQuantityProcessed: totalQty,
      totalLaborCost: totalCost,
      completedOperations: completedOps,
      progressPercentage: progress,
      isComplete: completedOps.length === REQUIRED_OPERATIONS_FOR_TROUSER.length,
      averageCostPerPiece: totalQty > 0 ? totalCost / totalQty : 0,
      status: progress === 100 ? 'completed' : progress > 0 ? 'in-progress' : 'draft',
    }));

    // Reset current operation
    setCurrentOperation({
      id: '',
      operation: 'front-cutting' as any,
      operationName: 'Front Cutting',
      workerId: '',
      workerName: '',
      workerCode: '',
      completedDate: new Date().toISOString().split('T')[0],
      completedTime: new Date().toTimeString().slice(0, 5),
      sizeBreakdown: currentOperation.sizeBreakdown?.map(sb => ({ ...sb, quantity: 0 })) || [],
      totalQuantity: 0,
      rate: 0,
      amount: 0,
      qualityRating: 'Good' as any,
      remarks: '',
    });
  };

  const removeOperation = (index: number) => {
    const updatedOperations = formData.operations?.filter((_, i) => i !== index) || [];
    const completedOps = Array.from(new Set(updatedOperations.map(op => op.operation)));
    const uniqueWorkers = Array.from(new Set(updatedOperations.map(op => op.workerId)));
    const totalQty = updatedOperations.reduce((sum, op) => sum + op.totalQuantity, 0);
    const totalCost = updatedOperations.reduce((sum, op) => sum + op.amount, 0);
    const progress = (completedOps.length / REQUIRED_OPERATIONS_FOR_TROUSER.length) * 100;

    setFormData(prev => ({
      ...prev,
      operations: updatedOperations,
      totalOperations: updatedOperations.length,
      totalWorkers: uniqueWorkers.length,
      totalQuantityProcessed: totalQty,
      totalLaborCost: totalCost,
      completedOperations: completedOps,
      progressPercentage: progress,
      isComplete: completedOps.length === REQUIRED_OPERATIONS_FOR_TROUSER.length,
      averageCostPerPiece: totalQty > 0 ? totalCost / totalQty : 0,
      status: progress === 100 ? 'completed' : progress > 0 ? 'in-progress' : 'draft',
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.cuttingPlanId) {
      alert('Please select a cutting plan');
      return;
    }

    if (!formData.operations || formData.operations.length === 0) {
      alert('Please add at least one operation');
      return;
    }

    onSubmit(formData as ProductionOperation);
  };

  const getOperationStatus = (opType: string) => {
    const completed = formData.completedOperations?.includes(opType);
    return completed;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header Info */}
      <Card>
        <CardHeader>
          <CardTitle>Production Operation Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>Operation No</Label>
            <Input
              value={formData.operationNo}
              onChange={(e) => setFormData({ ...formData, operationNo: e.target.value })}
              placeholder="Auto-generated"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label>Operation Date</Label>
            <Input
              type="date"
              value={formData.operationDate}
              onChange={(e) => setFormData({ ...formData, operationDate: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Cutting Plan *</Label>
            <Select value={formData.cuttingPlanId} onValueChange={handleCuttingPlanChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select cutting plan" />
              </SelectTrigger>
              <SelectContent>
                {cuttingPlans.map((plan) => (
                  <SelectItem key={plan.id} value={plan.id}>
                    {plan.planNo} - {plan.styleName} ({plan.color})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {formData.cuttingPlanId && (
            <>
              <div className="space-y-2">
                <Label>Style</Label>
                <Input value={formData.styleName} disabled />
              </div>

              <div className="space-y-2">
                <Label>Fabric</Label>
                <Input value={formData.fabricName} disabled />
              </div>

              <div className="space-y-2">
                <Label>Color</Label>
                <Badge variant="outline" className="mt-2">
                  {formData.color}
                </Badge>
              </div>
            </>
          )}

          <div className="space-y-2">
            <Label>Batch No</Label>
            <Input
              value={formData.batchNo}
              onChange={(e) => setFormData({ ...formData, batchNo: e.target.value })}
              placeholder="Enter batch number"
            />
          </div>
        </CardContent>
      </Card>

      {/* Progress Tracker */}
      {formData.cuttingPlanId && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Production Progress</CardTitle>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-blue-600">
                  {formData.progressPercentage?.toFixed(0)}%
                </span>
                {formData.isComplete && <CheckCircle className="h-6 w-6 text-green-600" />}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-2 mb-4">
              {REQUIRED_OPERATIONS_FOR_TROUSER.map((op) => {
                const opDetails = OPERATION_TYPES.find(o => o.value === op);
                const isCompleted = getOperationStatus(op);
                return (
                  <div
                    key={op}
                    className={`p-2 rounded text-center text-xs ${
                      isCompleted ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                    }`}
                    title={opDetails?.label}
                  >
                    {isCompleted ? <CheckCircle className="h-4 w-4 mx-auto" /> : <Clock className="h-4 w-4 mx-auto" />}
                    <div className="mt-1 truncate">{opDetails?.label}</div>
                  </div>
                );
              })}
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-blue-600 h-3 rounded-full transition-all"
                style={{ width: `${formData.progressPercentage}%` }}
              />
            </div>

            <div className="grid grid-cols-4 gap-4 mt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{formData.totalOperations}</div>
                <div className="text-sm text-gray-500">Total Operations</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{formData.totalWorkers}</div>
                <div className="text-sm text-gray-500">Workers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{formData.totalQuantityProcessed}</div>
                <div className="text-sm text-gray-500">Pieces Processed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">₹{formData.totalLaborCost?.toFixed(2)}</div>
                <div className="text-sm text-gray-500">Labor Cost</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Add New Operation */}
      {formData.cuttingPlanId && (
        <Card className="border-2 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Add New Operation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>Operation Type *</Label>
                <Select
                  value={currentOperation.operation}
                  onValueChange={handleOperationTypeChange}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {OPERATION_TYPES.map((op) => (
                      <SelectItem key={op.value} value={op.value}>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">{op.category}</Badge>
                          {op.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Worker *</Label>
                <Select
                  value={currentOperation.workerId}
                  onValueChange={handleWorkerChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select worker" />
                  </SelectTrigger>
                  <SelectContent>
                    {SAMPLE_WORKERS.map((worker) => (
                      <SelectItem key={worker.id} value={worker.id}>
                        {worker.name} ({worker.code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Completed Date</Label>
                <Input
                  type="date"
                  value={currentOperation.completedDate}
                  onChange={(e) => setCurrentOperation({ ...currentOperation, completedDate: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Completed Time</Label>
                <Input
                  type="time"
                  value={currentOperation.completedTime}
                  onChange={(e) => setCurrentOperation({ ...currentOperation, completedTime: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Size-wise Quantity Breakdown</Label>
              <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
                {currentOperation.sizeBreakdown?.map((sb, index) => (
                  <div key={sb.size} className="space-y-1">
                    <Label className="text-xs text-center block">Size {sb.size}</Label>
                    <Input
                      type="number"
                      min="0"
                      value={sb.quantity}
                      onChange={(e) => handleSizeQuantityChange(index, parseInt(e.target.value) || 0)}
                      className="text-center"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="space-y-2">
                <Label>Total Quantity</Label>
                <Input
                  type="number"
                  value={currentOperation.totalQuantity}
                  disabled
                  className="font-bold"
                />
              </div>

              <div className="space-y-2">
                <Label>Rate per Piece (₹)</Label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  value={currentOperation.rate}
                  onChange={(e) => handleRateChange(parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-2">
                <Label>Amount (₹)</Label>
                <Input
                  type="number"
                  value={currentOperation.amount?.toFixed(2)}
                  disabled
                  className="font-bold"
                />
              </div>

              <div className="space-y-2">
                <Label>Quality Rating</Label>
                <Select
                  value={currentOperation.qualityRating}
                  onValueChange={(value) => setCurrentOperation({ ...currentOperation, qualityRating: value as any })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Excellent">Excellent</SelectItem>
                    <SelectItem value="Good">Good</SelectItem>
                    <SelectItem value="Average">Average</SelectItem>
                    <SelectItem value="Poor">Poor</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button type="button" onClick={addOperation} className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Operation
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Operation Remarks</Label>
              <Input
                value={currentOperation.remarks}
                onChange={(e) => setCurrentOperation({ ...currentOperation, remarks: e.target.value })}
                placeholder="Any notes for this operation"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Operations List */}
      {formData.operations && formData.operations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recorded Operations ({formData.operations.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {formData.operations.map((op, index) => (
                <div key={op.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1 grid grid-cols-6 gap-4">
                    <div>
                      <div className="text-xs text-gray-500">Operation</div>
                      <div className="font-medium">{op.operationName}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Worker</div>
                      <div className="font-medium">{op.workerName}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Date & Time</div>
                      <div className="text-sm">
                        {new Date(op.completedDate).toLocaleDateString()} {op.completedTime}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Quantity</div>
                      <div className="font-medium text-blue-600">{op.totalQuantity} pcs</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Amount</div>
                      <div className="font-medium text-green-600">₹{op.amount.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Quality</div>
                      <Badge
                        variant={
                          op.qualityRating === 'Excellent' ? 'default' :
                          op.qualityRating === 'Good' ? 'secondary' :
                          'outline'
                        }
                      >
                        {op.qualityRating}
                      </Badge>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeOperation(index)}
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Remarks */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2">
            <Label>Overall Remarks</Label>
            <Textarea
              value={formData.remarks}
              onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
              placeholder="Any additional notes or comments"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : initialData ? 'Update Operation' : 'Create Operation'}
        </Button>
      </div>
    </form>
  );
}
