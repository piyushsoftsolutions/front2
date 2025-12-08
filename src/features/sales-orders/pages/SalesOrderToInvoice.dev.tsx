/**
 * Development Version of Sales Order to Invoice
 * 
 * This version includes mock data toggle for testing without backend dependencies
 * 
 * Usage:
 * 1. Import this component instead of the regular one in your routes for development
 * 2. Use the "Use Mock Data" toggle to switch between real API and mock data
 * 3. Test various scenarios using the mock data
 */

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Badge } from "../../../components/ui/badge";
import { Separator } from "../../../components/ui/separator";
import { ScrollArea } from "../../../components/ui/scroll-area";
import { Alert, AlertDescription } from "../../../components/ui/alert";
import { Switch } from "../../../components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { useGetSalesOrdersQuery } from "../api/salesOrdersApi";
import { useNumberingSeries } from "../../../hooks/useNumberingSeries";
import { useCreateInvoiceMutation } from "../../../features/invoices/api/invoicesApi";
import { 
  FileText, 
  Package, 
  CheckCircle, 
  AlertTriangle, 
  ArrowRight,
  Calendar,
  Hash,
  User,
  Calculator,
  Plus,
  Minus,
  X,
  Database,
  TestTube2,
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { 
  mockSalesOrders, 
  mockNumberingSeries,
  testScenarios,
  getSalesOrdersWithPendingItems,
  getTotalPendingItemsCount 
} from "../__mocks__/salesOrdersMockData";
import { MockDataTestCard } from "../components/MockDataTestCard";

interface PendingProduct {
  id: string;
  salesOrderId: string;
  salesOrderNumber: string;
  productId: string;
  productName: string;
  hsnCode?: string;
  unit: string;
  orderedQty: number;
  billedQty: number;
  pendingQty: number;
  rate: number;
  gstRate: number;
  discount?: number;
  customerName: string;
  customerGstin?: string;
  orderDate: string;
  toBillQty: number;
}

interface InvoiceLineItem {
  productId: string;
  productName: string;
  hsnCode?: string;
  quantity: number;
  unit: string;
  rate: number;
  discount?: number;
  gstRate: number;
  amount: number;
}

export function SalesOrderToInvoiceDev() {
  const navigate = useNavigate();
  const [useMockData, setUseMockData] = useState(true); // Default to mock data for dev
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [pendingProducts, setPendingProducts] = useState<PendingProduct[]>([]);
  const [selectedBook, setSelectedBook] = useState<string>("");
  const [groupByCustomer, setGroupByCustomer] = useState(false);
  
  // Real API calls (only used when useMockData is false)
  const { data: apiSalesOrders, isLoading: loadingApiOrders } = useGetSalesOrdersQuery(undefined, {
    skip: useMockData,
  });
  const { series: apiNumberingSeries, isLoading: loadingApiSeries } = useNumberingSeries({ 
    moduleType: 'invoice' 
  }, {
    skip: useMockData,
  });
  const [createInvoice, { isLoading: creatingInvoice }] = useCreateInvoiceMutation();

  // Use mock or real data based on toggle
  const salesOrders = useMockData ? mockSalesOrders : apiSalesOrders;
  const numberingSeries = useMockData ? mockNumberingSeries : apiNumberingSeries;
  const isLoading = useMockData ? false : (loadingApiOrders || loadingApiSeries);

  // Filter to get confirmed sales orders with pending items
  const confirmedOrders = salesOrders?.filter(
    (order: any) => order.status === 'confirmed' || order.status === 'pending'
  ) || [];

  // Extract pending products from selected orders
  useEffect(() => {
    if (!salesOrders || selectedOrders.length === 0) {
      setPendingProducts([]);
      return;
    }

    const products: PendingProduct[] = [];
    
    selectedOrders.forEach(orderId => {
      const order = salesOrders.find((o: any) => o.id === orderId);
      if (!order) return;

      // Handle both 'items' and 'lineItems' property names
      const orderItems = order.items || order.lineItems || [];
      
      orderItems.forEach((item: any) => {
        const billedQty = item.billedQty || 0;
        const orderedQty = item.quantity || 0;
        const pendingQty = orderedQty - billedQty;

        if (pendingQty > 0) {
          products.push({
            id: `${order.id}-${item.productId}`,
            salesOrderId: order.id,
            salesOrderNumber: order.orderNumber,
            productId: item.productId,
            productName: item.productName || item.description,
            hsnCode: item.hsnCode,
            unit: item.unit || 'Nos',
            orderedQty,
            billedQty,
            pendingQty,
            rate: item.rate,
            gstRate: item.gstRate || item.taxRate || 18,
            discount: item.discountPercent || item.discount,
            customerName: order.customerName,
            customerGstin: order.customerGstin,
            orderDate: order.orderDate || order.date,
            toBillQty: 0,
          });
        }
      });
    });

    setPendingProducts(products);
  }, [salesOrders, selectedOrders]);

  // Handle order selection
  const toggleOrderSelection = (orderId: string) => {
    setSelectedOrders(prev => 
      prev.includes(orderId) 
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  const selectAllOrders = () => {
    setSelectedOrders(confirmedOrders.map((o: any) => o.id));
  };

  const clearAllSelections = () => {
    setSelectedOrders([]);
    setPendingProducts([]);
  };

  // Load test scenario
  const loadTestScenario = (scenarioKey: keyof typeof testScenarios) => {
    const scenario = testScenarios[scenarioKey];
    setSelectedOrders(scenario.orderIds);
    toast.info(`Loaded: ${scenario.name}`, {
      description: scenario.description,
      duration: 4000,
    });
  };

  // Handle quantity input
  const updateToBillQty = (productId: string, qty: number) => {
    setPendingProducts(prev => 
      prev.map(p => 
        p.id === productId 
          ? { ...p, toBillQty: Math.max(0, Math.min(qty, p.pendingQty)) }
          : p
      )
    );
  };

  const setMaxQty = (productId: string) => {
    setPendingProducts(prev => 
      prev.map(p => p.id === productId ? { ...p, toBillQty: p.pendingQty } : p)
    );
  };

  const setAllMaxQty = () => {
    setPendingProducts(prev => 
      prev.map(p => ({ ...p, toBillQty: p.pendingQty }))
    );
  };

  // Calculate totals
  const calculateTotals = () => {
    const itemsToInvoice = pendingProducts.filter(p => p.toBillQty > 0);
    
    let subtotal = 0;
    let totalGst = 0;
    
    itemsToInvoice.forEach(item => {
      const amount = item.toBillQty * item.rate;
      const discountAmount = item.discount ? (amount * item.discount / 100) : 0;
      const taxableAmount = amount - discountAmount;
      const gstAmount = taxableAmount * item.gstRate / 100;
      
      subtotal += taxableAmount;
      totalGst += gstAmount;
    });
    
    return {
      count: itemsToInvoice.length,
      subtotal,
      totalGst,
      grandTotal: subtotal + totalGst,
    };
  };

  const totals = calculateTotals();

  // Generate invoices
  const handleGenerateInvoice = async () => {
    if (!selectedBook) {
      toast.error("Please select a numbering series");
      return;
    }

    const itemsToInvoice = pendingProducts.filter(p => p.toBillQty > 0);
    
    if (itemsToInvoice.length === 0) {
      toast.error("Please enter quantities to bill");
      return;
    }

    // In mock mode, just show success without actual API call
    if (useMockData) {
      const customerGroups: Record<string, PendingProduct[]> = {};
      
      if (groupByCustomer) {
        itemsToInvoice.forEach(item => {
          if (!customerGroups[item.customerName]) {
            customerGroups[item.customerName] = [];
          }
          customerGroups[item.customerName].push(item);
        });
      } else {
        customerGroups['all'] = itemsToInvoice;
      }

      const invoiceCount = Object.keys(customerGroups).length;
      const series = numberingSeries?.find((s: any) => s.id === selectedBook);
      const prefix = series?.prefix || 'INV';
      
      toast.success(
        `[MOCK] Would generate ${invoiceCount} invoice(s)`,
        { 
          description: `Using series: ${prefix} | ${itemsToInvoice.length} items | Total: ₹${totals.grandTotal.toLocaleString('en-IN')}`,
          duration: 5000 
        }
      );

      // Log to console for inspection
      console.log('Mock Invoice Generation:', {
        invoiceCount,
        series: series?.description,
        itemsToInvoice,
        groupByCustomer,
        customerGroups,
        totals,
      });

      return;
    }

    // Real API call
    try {
      const customerGroups: Record<string, PendingProduct[]> = {};
      
      if (groupByCustomer) {
        itemsToInvoice.forEach(item => {
          if (!customerGroups[item.customerName]) {
            customerGroups[item.customerName] = [];
          }
          customerGroups[item.customerName].push(item);
        });
      } else {
        customerGroups['all'] = itemsToInvoice;
      }

      const invoicePromises = Object.entries(customerGroups).map(async ([customer, items]) => {
        const series = numberingSeries?.find((s: any) => s.id === selectedBook);
        const lastNumber = series?.lastNumber || 0;
        const prefix = series?.prefix || 'INV';
        const nextNumber = lastNumber + 1;
        const invoiceNumber = `${prefix}${String(nextNumber).padStart(4, '0')}`;

        const lineItems = items.map(item => ({
          productId: item.productId,
          productName: item.productName,
          hsnCode: item.hsnCode,
          quantity: item.toBillQty,
          unit: item.unit,
          rate: item.rate,
          discount: item.discount,
          gstRate: item.gstRate,
          amount: item.toBillQty * item.rate * (1 - (item.discount || 0) / 100),
        }));

        const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
        const totalGst = lineItems.reduce((sum, item) => 
          sum + (item.amount * item.gstRate / 100), 0
        );

        const firstItem = items[0];

        const invoiceData = {
          invoiceNumber,
          date: new Date().toISOString().split('T')[0],
          customerName: firstItem.customerName,
          customerGstin: firstItem.customerGstin,
          lineItems,
          subtotal,
          totalGst,
          grandTotal: subtotal + totalGst,
          status: 'pending',
          salesOrderReferences: [...new Set(items.map(i => i.salesOrderNumber))],
          numberingSeries: selectedBook,
        };

        return createInvoice(invoiceData).unwrap();
      });

      await Promise.all(invoicePromises);

      toast.success(
        `Successfully generated ${Object.keys(customerGroups).length} invoice(s)`,
        { duration: 3000 }
      );

      clearAllSelections();
      navigate('/invoices');
      
    } catch (error: any) {
      console.error('Error generating invoice:', error);
      toast.error(error?.message || "Failed to generate invoice");
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto py-8">
        <Card>
          <CardContent className="py-12 text-center">
            <div className="animate-spin h-8 w-8 border-4 border-orange-600 border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-muted-foreground">Loading sales orders...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Development Controls */}
      <Card className="border-purple-300 bg-gradient-to-r from-purple-50 to-pink-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-purple-700">
            <TestTube2 className="h-5 w-5" />
            Development Mode
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white rounded-lg border">
            <div className="flex items-center gap-3">
              <Database className={`h-5 w-5 ${useMockData ? 'text-green-600' : 'text-blue-600'}`} />
              <div>
                <Label className="font-semibold">
                  {useMockData ? 'Using Mock Data' : 'Using Real API'}
                </Label>
                <p className="text-sm text-muted-foreground">
                  {useMockData 
                    ? `${mockSalesOrders.length} mock orders | ${getTotalPendingItemsCount()} pending items`
                    : 'Connected to backend API'
                  }
                </p>
              </div>
            </div>
            <Switch
              checked={useMockData}
              onCheckedChange={setUseMockData}
              className="data-[state=checked]:bg-green-600"
            />
          </div>

          {useMockData && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => loadTestScenario('singleOrder')}
                className="justify-start"
              >
                <FileText className="h-4 w-4 mr-2" />
                Single Order
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => loadTestScenario('multipleOrdersSameCustomer')}
                className="justify-start"
              >
                <User className="h-4 w-4 mr-2" />
                Same Customer
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => loadTestScenario('multipleOrdersDifferentCustomers')}
                className="justify-start"
              >
                <Package className="h-4 w-4 mr-2" />
                Multi Customer
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Sales Order to Invoice</h1>
          <p className="text-muted-foreground">
            Select sales orders and enter quantities to generate invoices
          </p>
        </div>
        <Badge variant="outline" className="text-lg px-4 py-2">
          <Package className="h-4 w-4 mr-2" />
          {confirmedOrders.length} Pending Orders
        </Badge>
      </div>

      {/* Mock Data Test Card - Show when using mock data */}
      {useMockData && <MockDataTestCard />}

      {/* Sales Orders Selection */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-orange-600" />
              Select Sales Orders
            </CardTitle>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={selectAllOrders}
                disabled={confirmedOrders.length === 0}
              >
                Select All
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={clearAllSelections}
                disabled={selectedOrders.length === 0}
              >
                <X className="h-4 w-4 mr-2" />
                Clear
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {confirmedOrders.length === 0 ? (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                No pending sales orders found. {useMockData && 'Try toggling mock data or '}Create a sales order first.
              </AlertDescription>
            </Alert>
          ) : (
            <ScrollArea className="h-[300px]">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {confirmedOrders.map((order: any) => {
                  const orderItems = order.items || order.lineItems || [];
                  const orderDate = order.orderDate || order.date;
                  
                  return (
                    <Card
                      key={order.id}
                      className={`cursor-pointer transition-all ${
                        selectedOrders.includes(order.id)
                          ? 'border-orange-600 bg-orange-50'
                          : 'hover:border-orange-300'
                      }`}
                      onClick={() => toggleOrderSelection(order.id)}
                    >
                      <CardContent className="p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {selectedOrders.includes(order.id) ? (
                              <CheckCircle className="h-5 w-5 text-orange-600" />
                            ) : (
                              <div className="h-5 w-5 rounded-full border-2 border-gray-300" />
                            )}
                            <span className="font-semibold">{order.orderNumber}</span>
                          </div>
                          <Badge variant={order.status === 'confirmed' ? 'default' : 'secondary'}>
                            {order.status}
                          </Badge>
                        </div>
                        <div className="text-sm space-y-1">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <User className="h-3 w-3" />
                            {order.customerName}
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            {new Date(orderDate).toLocaleDateString('en-IN')}
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Package className="h-3 w-3" />
                            {orderItems.length || 0} items
                          </div>
                        </div>
                        <div className="pt-2 border-t">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-muted-foreground">Total</span>
                            <span className="font-semibold">
                              ₹{((order.grandTotal || order.total || 0)).toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>

      {/* Pending Products Table */}
      {pendingProducts.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5 text-green-600" />
                Pending Products ({pendingProducts.length})
              </CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={setAllMaxQty}
              >
                <Calculator className="h-4 w-4 mr-2" />
                Fill Max Quantities
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px]">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>SO Number</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Product Name</TableHead>
                    <TableHead>HSN</TableHead>
                    <TableHead className="text-right">Ordered</TableHead>
                    <TableHead className="text-right">Billed</TableHead>
                    <TableHead className="text-right">Pending</TableHead>
                    <TableHead className="text-right">Rate</TableHead>
                    <TableHead className="text-center">To Bill</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">
                        {product.salesOrderNumber}
                      </TableCell>
                      <TableCell>{product.customerName}</TableCell>
                      <TableCell>{product.productName}</TableCell>
                      <TableCell>{product.hsnCode || '-'}</TableCell>
                      <TableCell className="text-right">
                        {product.orderedQty} {product.unit}
                      </TableCell>
                      <TableCell className="text-right">
                        {product.billedQty} {product.unit}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant="outline" className="bg-yellow-50">
                          {product.pendingQty} {product.unit}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        ₹{product.rate.toLocaleString('en-IN')}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => updateToBillQty(product.id, product.toBillQty - 1)}
                            disabled={product.toBillQty === 0}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <Input
                            type="number"
                            className="w-20 h-8 text-center"
                            value={product.toBillQty || ''}
                            onChange={(e) => 
                              updateToBillQty(product.id, parseFloat(e.target.value) || 0)
                            }
                            min={0}
                            max={product.pendingQty}
                            step={0.01}
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => updateToBillQty(product.id, product.toBillQty + 1)}
                            disabled={product.toBillQty >= product.pendingQty}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2"
                            onClick={() => setMaxQty(product.id)}
                          >
                            Max
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-semibold">
                        ₹{(product.toBillQty * product.rate).toLocaleString('en-IN', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>

            {/* Totals Summary */}
            <div className="mt-4 border-t pt-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-blue-50">
                  <CardContent className="p-4">
                    <div className="text-sm text-muted-foreground">Items to Bill</div>
                    <div className="text-2xl font-bold text-blue-600">{totals.count}</div>
                  </CardContent>
                </Card>
                <Card className="bg-green-50">
                  <CardContent className="p-4">
                    <div className="text-sm text-muted-foreground">Subtotal</div>
                    <div className="text-2xl font-bold text-green-600">
                      ₹{totals.subtotal.toLocaleString('en-IN', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-orange-50">
                  <CardContent className="p-4">
                    <div className="text-sm text-muted-foreground">GST</div>
                    <div className="text-2xl font-bold text-orange-600">
                      ₹{totals.totalGst.toLocaleString('en-IN', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-purple-50">
                  <CardContent className="p-4">
                    <div className="text-sm text-muted-foreground">Grand Total</div>
                    <div className="text-2xl font-bold text-purple-600">
                      ₹{totals.grandTotal.toLocaleString('en-IN', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Invoice Generation Settings */}
      {pendingProducts.length > 0 && totals.count > 0 && (
        <Card className="border-orange-300 bg-gradient-to-r from-orange-50 to-amber-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-orange-600" />
              Generate Invoice {useMockData && '(Mock Mode)'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="numberingSeries">
                  <Hash className="h-4 w-4 inline mr-2" />
                  Numbering Series *
                </Label>
                <Select value={selectedBook} onValueChange={setSelectedBook}>
                  <SelectTrigger id="numberingSeries">
                    <SelectValue placeholder="Select numbering series" />
                  </SelectTrigger>
                  <SelectContent>
                    {(!numberingSeries || numberingSeries.length === 0) ? (
                      <SelectItem value="default" disabled>
                        No numbering series configured
                      </SelectItem>
                    ) : (
                      numberingSeries.map((series: any) => (
                        <SelectItem key={series.id} value={series.id}>
                          {series.description || series.book} ({series.type})
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="groupByCustomer"
                    checked={groupByCustomer}
                    onChange={(e) => setGroupByCustomer(e.target.checked)}
                    className="h-4 w-4"
                  />
                  <Label htmlFor="groupByCustomer" className="cursor-pointer">
                    Create separate invoices per customer
                  </Label>
                </div>
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {totals.count} item(s) • Grand Total: ₹{totals.grandTotal.toLocaleString('en-IN')}
                </p>
              </div>
              <Button
                size="lg"
                onClick={handleGenerateInvoice}
                disabled={!selectedBook || totals.count === 0 || creatingInvoice}
                className="bg-orange-600 hover:bg-orange-700"
              >
                {creatingInvoice ? (
                  <>
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    <FileText className="h-4 w-4 mr-2" />
                    {useMockData ? 'Preview Invoice' : 'Generate Invoice'}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {selectedOrders.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              Select sales orders above to view pending products
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}