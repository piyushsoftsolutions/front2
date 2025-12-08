import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '../../../components/ui/dialog';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Card, CardContent } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { SalesOrder, GarmentOrderDetail } from '../types/salesOrderTypes';
import { CuttingPlan, SizeBreakdown } from '../../../features/garment-production/types/garmentTypes';
import { useGetFabricTypesQuery } from '../../../features/garment-production/api/garmentProductionApi';
import { useGetProductsQuery } from '../../../features/products/api/productsApi';
import { Plus, Scissors, Package, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';
import { Checkbox } from '../../../components/ui/checkbox';

interface GenerateProductionDialogProps {
  open: boolean;
  onClose: () => void;
  salesOrder: SalesOrder;
  onGenerate: (cuttingPlans: Partial<CuttingPlan>[], garmentDetails: GarmentOrderDetail[]) => void;
}

const TROUSER_SIZES = ['28', '30', '32', '34', '36', '38', '40', '42'];

export function GenerateProductionDialog({
  open,
  onClose,
  salesOrder,
  onGenerate,
}: GenerateProductionDialogProps) {
  const { data: products = [] } = useGetProductsQuery();
  const { data: fabrics = [] } = useGetFabricTypesQuery();

  const [garmentDetails, setGarmentDetails] = useState<GarmentOrderDetail[]>([]);
  const [selectedItemIndex, setSelectedItemIndex] = useState(0);
  const [currentDetail, setCurrentDetail] = useState<Partial<GarmentOrderDetail>>({
    styleId: '',
    fabricId: '',
    color: '',
    sizeBreakdown: TROUSER_SIZES.map(size => ({ size, quantity: 0 })),
    totalQuantity: 0,
  });

  const currentItem = salesOrder.items[selectedItemIndex];

  const handleStyleChange = (styleId: string) => {
    const style = products.find(p => p.id === styleId);
    setCurrentDetail(prev => ({
      ...prev,
      styleId,
      styleName: style?.name || '',
    }));
  };

  const handleFabricChange = (fabricId: string) => {
    const fabric = fabrics.find(f => f.id === fabricId);
    setCurrentDetail(prev => ({
      ...prev,
      fabricId,
      fabricName: fabric?.fabricName || '',
    }));
  };

  const handleSizeQuantityChange = (size: string, quantity: number) => {
    setCurrentDetail(prev => {
      const newSizeBreakdown = prev.sizeBreakdown?.map(sb =>
        sb.size === size ? { ...sb, quantity } : sb
      ) || [];
      const totalQuantity = newSizeBreakdown.reduce((sum, sb) => sum + sb.quantity, 0);
      
      return {
        ...prev,
        sizeBreakdown: newSizeBreakdown,
        totalQuantity,
      };
    });
  };

  const handleAddGarmentDetail = () => {
    if (!currentDetail.styleId || !currentDetail.fabricId || !currentDetail.color) {
      toast.error('Please fill all required fields');
      return;
    }

    if (currentDetail.totalQuantity === 0) {
      toast.error('Please enter size quantities');
      return;
    }

    const detail: GarmentOrderDetail = {
      itemId: currentItem.id,
      styleId: currentDetail.styleId!,
      styleName: currentDetail.styleName!,
      fabricId: currentDetail.fabricId!,
      fabricName: currentDetail.fabricName!,
      color: currentDetail.color!,
      sizeBreakdown: currentDetail.sizeBreakdown!.filter(sb => sb.quantity > 0),
      totalQuantity: currentDetail.totalQuantity!,
      unitPrice: currentItem.unitPrice,
      totalPrice: currentDetail.totalQuantity! * currentItem.unitPrice,
    };

    setGarmentDetails(prev => [...prev, detail]);
    
    // Reset for next item
    setCurrentDetail({
      styleId: '',
      fabricId: '',
      color: '',
      sizeBreakdown: TROUSER_SIZES.map(size => ({ size, quantity: 0 })),
      totalQuantity: 0,
    });
    
    toast.success('Garment detail added');
  };

  const handleGenerateProduction = () => {
    if (garmentDetails.length === 0) {
      toast.error('Please add at least one garment detail');
      return;
    }

    // Generate cutting plans for each garment detail
    const cuttingPlans: Partial<CuttingPlan>[] = garmentDetails.map((detail, index) => ({
      planNo: `CP-SO-${salesOrder.orderNumber}-${index + 1}`,
      planDate: new Date().toISOString().split('T')[0],
      styleId: detail.styleId!,
      styleName: detail.styleName!,
      fabricId: detail.fabricId!,
      fabricName: detail.fabricName!,
      color: detail.color!,
      salesOrderId: salesOrder.id,
      salesOrderNo: salesOrder.orderNumber,
      orderNo: salesOrder.orderNumber,
      orderQty: detail.totalQuantity,
      sizeBreakdown: detail.sizeBreakdown!,
      totalPieces: detail.totalQuantity,
      requiredFabric: detail.totalQuantity * 1.5, // Approximate fabric calculation
      fabricUnit: 'meters',
      status: 'draft',
      remarks: `Generated from Sales Order ${salesOrder.orderNumber}`,
    }));

    onGenerate(cuttingPlans, garmentDetails);
    onClose();
  };

  const getItemGarmentDetails = (itemId: string) => {
    return garmentDetails.filter(gd => gd.itemId === itemId);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Scissors className="h-5 w-5 text-blue-600" />
            Generate Garment Production from Sales Order
          </DialogTitle>
          <DialogDescription>
            Sales Order: <strong>{salesOrder.orderNumber}</strong> | Customer: <strong>{salesOrder.customerName}</strong>
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="configure" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="configure">
              <Package className="h-4 w-4 mr-2" />
              Configure Items ({salesOrder.items.length})
            </TabsTrigger>
            <TabsTrigger value="review">
              <Scissors className="h-4 w-4 mr-2" />
              Review Cutting Plans ({garmentDetails.length})
            </TabsTrigger>
          </TabsList>

          {/* Configure Items Tab */}
          <TabsContent value="configure" className="space-y-4">
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <AlertCircle className="h-5 w-5 text-blue-600 mt-1" />
                  <div className="text-sm">
                    <p className="font-medium text-blue-900">Configure production details for each order item</p>
                    <p className="text-blue-700 mt-1">
                      Select style, fabric, color, and enter size-wise quantities for production planning
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Order Items Selection */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
              {salesOrder.items.map((item, index) => {
                const details = getItemGarmentDetails(item.id);
                return (
                  <Card
                    key={item.id}
                    className={`cursor-pointer transition-all ${
                      selectedItemIndex === index
                        ? 'border-blue-600 bg-blue-50'
                        : 'hover:border-gray-400'
                    }`}
                    onClick={() => setSelectedItemIndex(index)}
                  >
                    <CardContent className="pt-4">
                      <div className="text-sm font-medium truncate">{item.productName}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Qty: {item.quantity} | ₹{item.unitPrice}
                      </div>
                      {details.length > 0 && (
                        <Badge variant="default" className="mt-2 text-xs">
                          {details.length} plan{details.length > 1 ? 's' : ''}
                        </Badge>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Current Item Configuration */}
            {currentItem && (
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">
                      Configure: {currentItem.productName}
                    </h4>
                    <Badge variant="outline">
                      Qty: {currentItem.quantity}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Style *</Label>
                      <Select value={currentDetail.styleId} onValueChange={handleStyleChange}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select style" />
                        </SelectTrigger>
                        <SelectContent>
                          {products.filter(p => p.category === 'Trouser' || p.type === 'Garment').map(product => (
                            <SelectItem key={product.id} value={product.id}>
                              {product.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Fabric *</Label>
                      <Select value={currentDetail.fabricId} onValueChange={handleFabricChange}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select fabric" />
                        </SelectTrigger>
                        <SelectContent>
                          {fabrics.map(fabric => (
                            <SelectItem key={fabric.id} value={fabric.id}>
                              {fabric.fabricName} - {fabric.color}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Color *</Label>
                      <Input
                        value={currentDetail.color}
                        onChange={(e) => setCurrentDetail({ ...currentDetail, color: e.target.value })}
                        placeholder="e.g., Navy Blue"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Size-wise Quantity Breakdown</Label>
                    <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
                      {currentDetail.sizeBreakdown?.map((sb) => (
                        <div key={sb.size} className="space-y-1">
                          <Label className="text-xs text-center block">Size {sb.size}</Label>
                          <Input
                            type="number"
                            min="0"
                            value={sb.quantity || ''}
                            onChange={(e) => handleSizeQuantityChange(sb.size, parseInt(e.target.value) || 0)}
                            className="text-center h-9"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between mt-2 p-3 bg-gray-50 rounded">
                      <span className="text-sm font-medium">Total Quantity:</span>
                      <span className="text-lg font-bold text-blue-600">{currentDetail.totalQuantity}</span>
                    </div>
                  </div>

                  <Button type="button" onClick={handleAddGarmentDetail} className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Garment Production Detail
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Added Details for Current Item */}
            {getItemGarmentDetails(currentItem?.id).length > 0 && (
              <Card>
                <CardContent className="pt-6">
                  <h4 className="font-medium mb-3">Added Details ({getItemGarmentDetails(currentItem?.id).length})</h4>
                  <div className="space-y-2">
                    {getItemGarmentDetails(currentItem?.id).map((detail, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-green-50 rounded border border-green-200">
                        <div className="flex-1">
                          <div className="font-medium">{detail.styleName}</div>
                          <div className="text-sm text-muted-foreground">
                            {detail.fabricName} | {detail.color} | {detail.totalQuantity} pcs
                          </div>
                        </div>
                        <Badge variant="default">Added</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Review Tab */}
          <TabsContent value="review" className="space-y-4">
            {garmentDetails.length > 0 ? (
              <div className="space-y-3">
                {garmentDetails.map((detail, index) => (
                  <Card key={index}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline">CP-SO-{salesOrder.orderNumber}-{index + 1}</Badge>
                            <h4 className="font-medium">{detail.styleName}</h4>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">Fabric:</span>
                              <p className="font-medium">{detail.fabricName}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Color:</span>
                              <p className="font-medium">{detail.color}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Total Pieces:</span>
                              <p className="font-medium text-blue-600">{detail.totalQuantity}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Order Value:</span>
                              <p className="font-medium text-green-600">₹{detail.totalPrice.toFixed(2)}</p>
                            </div>
                          </div>
                          <div className="mt-3">
                            <span className="text-xs text-muted-foreground">Size Breakdown:</span>
                            <div className="flex flex-wrap gap-2 mt-1">
                              {detail.sizeBreakdown?.map(sb => (
                                <Badge key={sb.size} variant="secondary" className="text-xs">
                                  {sb.size}: {sb.quantity}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                        <Scissors className="h-8 w-8 text-blue-600 ml-4" />
                      </div>
                    </CardContent>
                  </Card>
                ))}

                <Card className="bg-green-50 border-green-200">
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-green-600">{garmentDetails.length}</div>
                        <div className="text-sm text-muted-foreground">Cutting Plans</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-600">
                          {garmentDetails.reduce((sum, d) => sum + d.totalQuantity, 0)}
                        </div>
                        <div className="text-sm text-muted-foreground">Total Pieces</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-orange-600">
                          ₹{garmentDetails.reduce((sum, d) => sum + d.totalPrice, 0).toFixed(2)}
                        </div>
                        <div className="text-sm text-muted-foreground">Total Value</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Scissors className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No cutting plans configured yet</p>
                <p className="text-sm mt-1">Go to Configure Items tab to add garment details</p>
              </div>
            )}
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleGenerateProduction} disabled={garmentDetails.length === 0}>
            <Scissors className="h-4 w-4 mr-2" />
            Generate {garmentDetails.length} Cutting Plan{garmentDetails.length !== 1 ? 's' : ''}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}