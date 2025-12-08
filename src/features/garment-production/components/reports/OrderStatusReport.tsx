import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../../components/ui/table';
import { Badge } from '../../../../components/ui/badge';
import { Progress } from '../../../../components/ui/progress';
import { 
  Calendar, 
  Download, 
  ClipboardList, 
  Scissors, 
  CircleDot, 
  Shield, 
  Truck, 
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface OrderStatus {
  orderNo: string;
  orderDate: string;
  styleName: string;
  color: string;
  totalQty: number;
  customer: string;
  deliveryDate: string;
  departments: {
    cutting: { completed: number; percentage: number; status: string };
    sewing: { completed: number; percentage: number; status: string };
    finishing: { completed: number; percentage: number; status: string };
    qc: { completed: number; percentage: number; status: string };
    dispatch: { completed: number; percentage: number; status: string };
  };
  overallProgress: number;
  status: 'On Time' | 'Delayed' | 'Critical' | 'Completed';
  daysRemaining: number;
}

export function OrderStatusReport() {
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCustomer, setFilterCustomer] = useState('all');
  const [searchOrder, setSearchOrder] = useState('');

  // Load data from localStorage
  const cuttingPlans = useMemo(() => {
    const stored = localStorage.getItem('cutting_plans');
    return stored ? JSON.parse(stored) : [];
  }, []);

  const productionEntries = useMemo(() => {
    const stored = localStorage.getItem('garment_productions');
    return stored ? JSON.parse(stored) : [];
  }, []);

  const productionOperations = useMemo(() => {
    const stored = localStorage.getItem('production_operations');
    return stored ? JSON.parse(stored) : [];
  }, []);

  // Calculate order status with department tracking
  const orderStatusData = useMemo<OrderStatus[]>(() => {
    const orderMap = new Map<string, OrderStatus>();

    // Initialize from cutting plans
    cuttingPlans.forEach((plan: any) => {
      if (!orderMap.has(plan.orderNo)) {
        const deliveryDate = new Date(plan.planDate);
        deliveryDate.setDate(deliveryDate.getDate() + 30); // Assume 30 days delivery
        
        const today = new Date();
        const daysRemaining = Math.ceil((deliveryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

        orderMap.set(plan.orderNo, {
          orderNo: plan.orderNo,
          orderDate: plan.planDate,
          styleName: plan.styleName,
          color: plan.color,
          totalQty: plan.totalPieces,
          customer: 'Customer ' + plan.orderNo.split('-')[2],
          deliveryDate: deliveryDate.toISOString().split('T')[0],
          departments: {
            cutting: { completed: 0, percentage: 0, status: 'Pending' },
            sewing: { completed: 0, percentage: 0, status: 'Pending' },
            finishing: { completed: 0, percentage: 0, status: 'Pending' },
            qc: { completed: 0, percentage: 0, status: 'Pending' },
            dispatch: { completed: 0, percentage: 0, status: 'Pending' },
          },
          overallProgress: 0,
          status: 'On Time',
          daysRemaining,
        });
      }
    });

    // Update cutting status from production entries
    productionEntries.forEach((entry: any) => {
      const order = orderMap.get(entry.orderNo);
      if (order) {
        const cuttingQty = entry.totalProduced || 0;
        order.departments.cutting.completed += cuttingQty;
        order.departments.cutting.percentage = (order.departments.cutting.completed / order.totalQty) * 100;
        order.departments.cutting.status = order.departments.cutting.percentage >= 100 ? 'Completed' : 
                                           order.departments.cutting.percentage > 0 ? 'In Progress' : 'Pending';
      }
    });

    // Update sewing, finishing, QC from production operations
    productionOperations.forEach((op: any) => {
      const orderNo = op.orderNo || 'ORD-2024-001'; // Fallback
      const order = orderMap.get(orderNo);
      if (order) {
        const totalQty = op.workers?.reduce((sum: number, w: any) => 
          sum + (w.totalQuantity || 0), 0) || 0;

        const opType = (op.operationType || op.operation || '').toLowerCase();
        
        if (opType.includes('sew') || opType.includes('stitch')) {
          order.departments.sewing.completed += totalQty;
        } else if (opType.includes('finish') || opType.includes('iron') || opType.includes('press')) {
          order.departments.finishing.completed += totalQty;
        } else if (opType.includes('qc') || opType.includes('quality') || opType.includes('inspect')) {
          order.departments.qc.completed += totalQty;
        }
      }
    });

    // Calculate percentages and overall progress
    orderMap.forEach((order) => {
      ['sewing', 'finishing', 'qc', 'dispatch'].forEach((dept) => {
        const department = order.departments[dept as keyof typeof order.departments];
        department.percentage = (department.completed / order.totalQty) * 100;
        department.status = department.percentage >= 100 ? 'Completed' : 
                           department.percentage > 0 ? 'In Progress' : 'Pending';
      });

      // Calculate overall progress (weighted average)
      order.overallProgress = (
        order.departments.cutting.percentage * 0.15 +
        order.departments.sewing.percentage * 0.35 +
        order.departments.finishing.percentage * 0.20 +
        order.departments.qc.percentage * 0.20 +
        order.departments.dispatch.percentage * 0.10
      );

      // Determine status based on days remaining and progress
      if (order.overallProgress >= 100) {
        order.status = 'Completed';
      } else if (order.daysRemaining < 0) {
        order.status = 'Critical';
      } else if (order.daysRemaining < 7 && order.overallProgress < 70) {
        order.status = 'Delayed';
      } else {
        order.status = 'On Time';
      }
    });

    return Array.from(orderMap.values()).sort((a, b) => 
      new Date(a.orderDate).getTime() - new Date(b.orderDate).getTime()
    );
  }, [cuttingPlans, productionEntries, productionOperations]);

  // Filter data
  const filteredOrders = useMemo(() => {
    return orderStatusData.filter(order => {
      const statusMatch = filterStatus === 'all' || order.status === filterStatus;
      const customerMatch = filterCustomer === 'all' || order.customer === filterCustomer;
      const searchMatch = searchOrder === '' || 
        order.orderNo.toLowerCase().includes(searchOrder.toLowerCase()) ||
        order.styleName.toLowerCase().includes(searchOrder.toLowerCase());

      return statusMatch && customerMatch && searchMatch;
    });
  }, [orderStatusData, filterStatus, filterCustomer, searchOrder]);

  // Get unique customers
  const uniqueCustomers = useMemo(() => {
    return Array.from(new Set(orderStatusData.map(o => o.customer))).sort();
  }, [orderStatusData]);

  // Summary statistics
  const summary = useMemo(() => {
    return {
      total: orderStatusData.length,
      onTime: orderStatusData.filter(o => o.status === 'On Time').length,
      delayed: orderStatusData.filter(o => o.status === 'Delayed').length,
      critical: orderStatusData.filter(o => o.status === 'Critical').length,
      completed: orderStatusData.filter(o => o.status === 'Completed').length,
    };
  }, [orderStatusData]);

  const getStatusBadge = (status: string) => {
    const styles = {
      'On Time': 'bg-green-100 text-green-700 border-green-300',
      'Delayed': 'bg-orange-100 text-orange-700 border-orange-300',
      'Critical': 'bg-red-100 text-red-700 border-red-300',
      'Completed': 'bg-blue-100 text-blue-700 border-blue-300',
    };
    return <Badge className={styles[status as keyof typeof styles] || ''}>{status}</Badge>;
  };

  const getDepartmentIcon = (dept: string) => {
    const icons = {
      cutting: Scissors,
      sewing: CircleDot,
      finishing: CheckCircle2,
      qc: Shield,
      dispatch: Truck,
    };
    const Icon = icons[dept as keyof typeof icons];
    return Icon ? <Icon className="h-4 w-4" /> : null;
  };

  const getDepartmentStatusColor = (status: string) => {
    if (status === 'Completed') return 'text-green-600';
    if (status === 'In Progress') return 'text-blue-600';
    return 'text-neutral-400';
  };

  const handleExport = () => {
    const csvContent = [
      ['Order No', 'Order Date', 'Style', 'Color', 'Quantity', 'Customer', 'Delivery Date', 
       'Cutting %', 'Sewing %', 'Finishing %', 'QC %', 'Dispatch %', 'Overall %', 'Status', 'Days Remaining'],
      ...filteredOrders.map(order => [
        order.orderNo,
        order.orderDate,
        order.styleName,
        order.color,
        order.totalQty,
        order.customer,
        order.deliveryDate,
        order.departments.cutting.percentage.toFixed(1),
        order.departments.sewing.percentage.toFixed(1),
        order.departments.finishing.percentage.toFixed(1),
        order.departments.qc.percentage.toFixed(1),
        order.departments.dispatch.percentage.toFixed(1),
        order.overallProgress.toFixed(1),
        order.status,
        order.daysRemaining,
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `order_status_report_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700 flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Report Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label>Search Order/Style</Label>
              <Input
                placeholder="Enter order number or style..."
                value={searchOrder}
                onChange={(e) => setSearchOrder(e.target.value)}
                className="border-saffron-200"
              />
            </div>
            <div>
              <Label>Status</Label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="border-saffron-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="On Time">On Time</SelectItem>
                  <SelectItem value="Delayed">Delayed</SelectItem>
                  <SelectItem value="Critical">Critical</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Customer</Label>
              <Select value={filterCustomer} onValueChange={setFilterCustomer}>
                <SelectTrigger className="border-saffron-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Customers</SelectItem>
                  {uniqueCustomers.map(customer => (
                    <SelectItem key={customer} value={customer}>{customer}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button onClick={handleExport} className="bg-emerald-600 hover:bg-emerald-700 w-full">
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="border-saffron-200 bg-gradient-to-br from-neutral-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Total Orders</p>
                <p className="text-2xl text-neutral-700">{summary.total}</p>
              </div>
              <ClipboardList className="h-8 w-8 text-neutral-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200 bg-gradient-to-br from-green-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">On Time</p>
                <p className="text-2xl text-green-600">{summary.onTime}</p>
              </div>
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200 bg-gradient-to-br from-orange-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Delayed</p>
                <p className="text-2xl text-orange-600">{summary.delayed}</p>
              </div>
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200 bg-gradient-to-br from-red-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Critical</p>
                <p className="text-2xl text-red-600">{summary.critical}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200 bg-gradient-to-br from-blue-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Completed</p>
                <p className="text-2xl text-blue-600">{summary.completed}</p>
              </div>
              <Truck className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Orders Table with Department Progress */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Order Status by Department</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order Details</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Delivery</TableHead>
                  <TableHead className="text-center">Cutting</TableHead>
                  <TableHead className="text-center">Sewing</TableHead>
                  <TableHead className="text-center">Finishing</TableHead>
                  <TableHead className="text-center">QC</TableHead>
                  <TableHead className="text-center">Dispatch</TableHead>
                  <TableHead>Overall</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.orderNo}>
                    <TableCell>
                      <div>
                        <p className="text-saffron-600">{order.orderNo}</p>
                        <p className="text-sm text-neutral-600">{order.styleName}</p>
                        <p className="text-xs text-neutral-500">{order.color} | Qty: {order.totalQty}</p>
                      </div>
                    </TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm">{order.deliveryDate}</p>
                        <p className={`text-xs ${order.daysRemaining < 0 ? 'text-red-600' : 'text-neutral-600'}`}>
                          {order.daysRemaining < 0 ? `${Math.abs(order.daysRemaining)} days overdue` : `${order.daysRemaining} days left`}
                        </p>
                      </div>
                    </TableCell>
                    {['cutting', 'sewing', 'finishing', 'qc', 'dispatch'].map((dept) => {
                      const deptData = order.departments[dept as keyof typeof order.departments];
                      return (
                        <TableCell key={dept} className="text-center">
                          <div className="flex flex-col items-center gap-1">
                            <div className={getDepartmentStatusColor(deptData.status)}>
                              {getDepartmentIcon(dept)}
                            </div>
                            <span className="text-xs">{deptData.percentage.toFixed(0)}%</span>
                            <span className="text-xs text-neutral-500">{deptData.completed}/{order.totalQty}</span>
                          </div>
                        </TableCell>
                      );
                    })}
                    <TableCell>
                      <div className="w-32">
                        <Progress value={order.overallProgress} className="h-2" />
                        <p className="text-xs text-center mt-1">{order.overallProgress.toFixed(0)}%</p>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(order.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Department Bottleneck Analysis */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Department Bottleneck Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-4">
            {['cutting', 'sewing', 'finishing', 'qc', 'dispatch'].map((dept) => {
              const avgProgress = filteredOrders.length > 0
                ? filteredOrders.reduce((sum, o) => sum + o.departments[dept as keyof typeof o.departments].percentage, 0) / filteredOrders.length
                : 0;
              const pending = filteredOrders.filter(o => o.departments[dept as keyof typeof o.departments].status === 'Pending').length;
              const inProgress = filteredOrders.filter(o => o.departments[dept as keyof typeof o.departments].status === 'In Progress').length;
              const completed = filteredOrders.filter(o => o.departments[dept as keyof typeof o.departments].status === 'Completed').length;

              return (
                <div key={dept} className="border border-saffron-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    {getDepartmentIcon(dept)}
                    <h4 className="text-emerald-700 capitalize">{dept}</h4>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-neutral-600">Avg Progress:</span>
                      <span className="text-saffron-600">{avgProgress.toFixed(0)}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-neutral-600">Pending:</span>
                      <span className="text-red-600">{pending}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-neutral-600">In Progress:</span>
                      <span className="text-blue-600">{inProgress}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-neutral-600">Completed:</span>
                      <span className="text-green-600">{completed}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
