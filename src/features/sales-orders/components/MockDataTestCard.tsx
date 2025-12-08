/**
 * Mock Data Test Card Component
 * 
 * Displays a helpful reference card with mock data summary
 * Use this in development mode to quickly understand available test data
 */

import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { 
  Info, 
  Package, 
  Users, 
  FileText,
  TrendingUp,
  CheckCircle2
} from "lucide-react";
import { 
  mockSalesOrders, 
  getSalesOrdersWithPendingItems,
  getTotalPendingItemsCount 
} from "../__mocks__/salesOrdersMockData";

export function MockDataTestCard() {
  const ordersWithPending = getSalesOrdersWithPendingItems();
  const totalPendingItems = getTotalPendingItemsCount();
  
  // Calculate statistics
  const totalOrders = mockSalesOrders.length;
  const uniqueCustomers = new Set(mockSalesOrders.map(o => o.customerName)).size;
  const totalValue = mockSalesOrders.reduce((sum, order) => sum + (order.grandTotal || order.total || 0), 0);

  return (
    <Card className="border-blue-300 bg-gradient-to-r from-blue-50 to-cyan-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-blue-700">
          <Info className="h-5 w-5" />
          Mock Data Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-white p-3 rounded-lg border shadow-sm">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
              <FileText className="h-4 w-4" />
              Orders
            </div>
            <div className="font-bold text-xl">{totalOrders}</div>
            <div className="text-xs text-muted-foreground">{ordersWithPending.length} with pending</div>
          </div>
          
          <div className="bg-white p-3 rounded-lg border shadow-sm">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
              <Package className="h-4 w-4" />
              Pending Items
            </div>
            <div className="font-bold text-xl text-orange-600">{totalPendingItems}</div>
            <div className="text-xs text-muted-foreground">across all orders</div>
          </div>
          
          <div className="bg-white p-3 rounded-lg border shadow-sm">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
              <Users className="h-4 w-4" />
              Customers
            </div>
            <div className="font-bold text-xl">{uniqueCustomers}</div>
            <div className="text-xs text-muted-foreground">unique buyers</div>
          </div>
          
          <div className="bg-white p-3 rounded-lg border shadow-sm">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
              <TrendingUp className="h-4 w-4" />
              Total Value
            </div>
            <div className="font-bold text-xl text-green-600">
              ₹{(totalValue / 100000).toFixed(1)}L
            </div>
            <div className="text-xs text-muted-foreground">order value</div>
          </div>
        </div>

        {/* Order Details */}
        <div className="bg-white p-4 rounded-lg border space-y-2">
          <div className="font-semibold text-sm mb-2 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            Available Test Orders
          </div>
          <div className="space-y-1 text-sm">
            {mockSalesOrders.map(order => {
              const orderItems = order.items || order.lineItems || [];
              const pendingCount = orderItems.filter((item: any) => {
                const pending = (item.quantity || 0) - (item.billedQty || 0);
                return pending > 0;
              }).length;
              
              return (
                <div key={order.id} className="flex items-center justify-between py-1 border-b last:border-0">
                  <div className="flex items-center gap-2">
                    <Badge variant={order.status === 'confirmed' ? 'default' : 'secondary'} className="text-xs">
                      {order.orderNumber}
                    </Badge>
                    <span className="text-muted-foreground">{order.customerName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {pendingCount > 0 && (
                      <Badge variant="outline" className="bg-yellow-50 text-xs">
                        {pendingCount} pending
                      </Badge>
                    )}
                    <span className="text-muted-foreground">
                      ₹{((order.grandTotal || order.total || 0) / 100000).toFixed(2)}L
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Test Scenarios Hint */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-3 rounded-lg border border-purple-200">
          <div className="text-sm">
            <strong>💡 Quick Test Tips:</strong>
            <ul className="mt-2 space-y-1 text-xs ml-4 list-disc">
              <li>Select <strong>SO-2024-001</strong> for partial billing test (3 items)</li>
              <li>Select <strong>SO-2024-001 + SO-2024-004</strong> for same customer grouping</li>
              <li>Select <strong>SO-2024-003</strong> for fully pending order (all items)</li>
              <li>Enable "Group by Customer" to test invoice splitting</li>
              <li>Use "Fill Max Quantities" to quickly test full billing</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
