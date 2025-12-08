import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../../components/ui/table';
import { Badge } from '../../../../components/ui/badge';
import { 
  Calendar, 
  Download, 
  Truck, 
  Package, 
  MapPin, 
  FileText,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DispatchRecord {
  challanNo: string;
  dispatchDate: string;
  orderNo: string;
  styleName: string;
  color: string;
  customer: string;
  destination: string;
  sizeBreakdown: { size: string; quantity: number }[];
  totalQty: number;
  invoiceNo: string;
  transportMode: string;
  vehicleNo: string;
  courierName: string;
  trackingNo: string;
  status: 'Dispatched' | 'In Transit' | 'Delivered' | 'Pending';
}

const COLORS = ['#f97316', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

export function DispatchReport() {
  const [dateFrom, setDateFrom] = useState('2024-11-01');
  const [dateTo, setDateTo] = useState('2024-11-30');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCustomer, setFilterCustomer] = useState('all');
  const [searchOrder, setSearchOrder] = useState('');

  // Load data from localStorage and generate dispatch records
  const productionEntries = useMemo(() => {
    const stored = localStorage.getItem('garment_productions');
    return stored ? JSON.parse(stored) : [];
  }, []);

  const cuttingPlans = useMemo(() => {
    const stored = localStorage.getItem('cutting_plans');
    return stored ? JSON.parse(stored) : [];
  }, []);

  // Generate dispatch records from production data
  const dispatchRecords = useMemo<DispatchRecord[]>(() => {
    const records: DispatchRecord[] = [];
    
    // Simulate dispatch records from production entries
    productionEntries.forEach((entry: any, index: number) => {
      // Only create dispatch for entries that are completed (simulate QC passed)
      if (entry.totalProduced > 0 && entry.sizeBreakdown && Array.isArray(entry.sizeBreakdown)) {
        const dispatchDate = new Date(entry.productionDate);
        dispatchDate.setDate(dispatchDate.getDate() + 7); // Dispatch 7 days after production

        const statuses: ('Dispatched' | 'In Transit' | 'Delivered' | 'Pending')[] = 
          ['Dispatched', 'In Transit', 'Delivered', 'Pending'];
        const transportModes = ['Road', 'Air', 'Rail', 'Courier'];
        const couriers = ['Blue Dart', 'DTDC', 'Delhivery', 'FedEx', 'DHL'];
        
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        const randomTransport = transportModes[Math.floor(Math.random() * transportModes.length)];
        const randomCourier = couriers[Math.floor(Math.random() * couriers.length)];

        // Validate and clean size breakdown
        const validSizeBreakdown = entry.sizeBreakdown.filter((size: any) => 
          size && size.size && typeof size.quantity === 'number' && size.quantity > 0
        );

        if (validSizeBreakdown.length > 0) {
          records.push({
            challanNo: `DC-${entry.productionDate.replace(/-/g, '')}/${(index + 1).toString().padStart(3, '0')}`,
            dispatchDate: dispatchDate.toISOString().split('T')[0],
            orderNo: entry.orderNo || 'ORD-2024-001',
            styleName: entry.styleName,
            color: entry.color,
            customer: `Customer ${entry.orderNo?.split('-')[2] || '001'}`,
            destination: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata'][Math.floor(Math.random() * 5)],
            sizeBreakdown: validSizeBreakdown,
            totalQty: entry.totalProduced,
            invoiceNo: `INV-${entry.productionDate.replace(/-/g, '')}/${(index + 1).toString().padStart(3, '0')}`,
            transportMode: randomTransport,
            vehicleNo: randomTransport === 'Courier' ? '' : `MH${Math.floor(Math.random() * 50)}AB${Math.floor(Math.random() * 9999)}`,
            courierName: randomTransport === 'Courier' ? randomCourier : '',
            trackingNo: randomTransport === 'Courier' ? `TRK${Math.random().toString(36).substr(2, 9).toUpperCase()}` : '',
            status: randomStatus,
          });
        }
      }
    });

    // Add some additional dispatch records from cutting plans
    cuttingPlans.slice(0, 3).forEach((plan: any, index: number) => {
      if (plan.sizeBreakdown && Array.isArray(plan.sizeBreakdown)) {
        const dispatchDate = new Date(plan.planDate);
        dispatchDate.setDate(dispatchDate.getDate() + 21);

        // Validate and clean size breakdown
        const validSizeBreakdown = plan.sizeBreakdown.filter((size: any) => 
          size && size.size && typeof size.quantity === 'number' && size.quantity > 0
        );

        if (validSizeBreakdown.length > 0) {
          records.push({
            challanNo: `DC-${plan.planDate.replace(/-/g, '')}/${(records.length + 1).toString().padStart(3, '0')}`,
            dispatchDate: dispatchDate.toISOString().split('T')[0],
            orderNo: plan.orderNo,
            styleName: plan.styleName,
            color: plan.color,
            customer: `Customer ${plan.orderNo.split('-')[2]}`,
            destination: ['Pune', 'Ahmedabad', 'Hyderabad', 'Surat'][Math.floor(Math.random() * 4)],
            sizeBreakdown: validSizeBreakdown,
            totalQty: plan.totalPieces,
            invoiceNo: `INV-${plan.planDate.replace(/-/g, '')}/${(records.length + 1).toString().padStart(3, '0')}`,
            transportMode: 'Road',
            vehicleNo: `GJ${Math.floor(Math.random() * 50)}CD${Math.floor(Math.random() * 9999)}`,
            courierName: '',
            trackingNo: '',
            status: 'Delivered',
          });
        }
      }
    });

    return records.sort((a, b) => 
      new Date(b.dispatchDate).getTime() - new Date(a.dispatchDate).getTime()
    );
  }, [productionEntries, cuttingPlans]);

  // Filter data
  const filteredRecords = useMemo(() => {
    return dispatchRecords.filter(record => {
      const recordDate = new Date(record.dispatchDate);
      const fromDate = new Date(dateFrom);
      const toDate = new Date(dateTo);

      const dateMatch = recordDate >= fromDate && recordDate <= toDate;
      const statusMatch = filterStatus === 'all' || record.status === filterStatus;
      const customerMatch = filterCustomer === 'all' || record.customer === filterCustomer;
      const searchMatch = searchOrder === '' || 
        record.orderNo.toLowerCase().includes(searchOrder.toLowerCase()) ||
        record.challanNo.toLowerCase().includes(searchOrder.toLowerCase()) ||
        record.styleName.toLowerCase().includes(searchOrder.toLowerCase());

      return dateMatch && statusMatch && customerMatch && searchMatch;
    });
  }, [dispatchRecords, dateFrom, dateTo, filterStatus, filterCustomer, searchOrder]);

  // Get unique values for filters
  const uniqueCustomers = useMemo(() => {
    return Array.from(new Set(dispatchRecords.map(r => r.customer))).sort();
  }, [dispatchRecords]);

  // Summary statistics
  const summary = useMemo(() => {
    const totalQty = filteredRecords.reduce((sum, r) => sum + r.totalQty, 0);
    const dispatched = filteredRecords.filter(r => r.status === 'Dispatched').length;
    const inTransit = filteredRecords.filter(r => r.status === 'In Transit').length;
    const delivered = filteredRecords.filter(r => r.status === 'Delivered').length;
    const pending = filteredRecords.filter(r => r.status === 'Pending').length;

    return { totalQty, dispatched, inTransit, delivered, pending, total: filteredRecords.length };
  }, [filteredRecords]);

  // Customer-wise dispatch
  const customerDispatch = useMemo(() => {
    const customerMap = new Map<string, number>();
    
    filteredRecords.forEach(record => {
      customerMap.set(record.customer, (customerMap.get(record.customer) || 0) + record.totalQty);
    });

    return Array.from(customerMap.entries())
      .map(([customer, quantity]) => ({ customer, quantity }))
      .sort((a, b) => b.quantity - a.quantity);
  }, [filteredRecords]);

  // Style-wise dispatch
  const styleDispatch = useMemo(() => {
    const styleMap = new Map<string, number>();
    
    filteredRecords.forEach(record => {
      styleMap.set(record.styleName, (styleMap.get(record.styleName) || 0) + record.totalQty);
    });

    return Array.from(styleMap.entries())
      .map(([style, quantity]) => ({ style, quantity }))
      .sort((a, b) => b.quantity - a.quantity);
  }, [filteredRecords]);

  // Size-wise dispatch
  const sizeDispatch = useMemo(() => {
    const sizeMap = new Map<string, number>();
    
    filteredRecords.forEach(record => {
      if (record.sizeBreakdown && Array.isArray(record.sizeBreakdown)) {
        record.sizeBreakdown.forEach(size => {
          if (size && size.size && typeof size.quantity === 'number' && !isNaN(size.quantity) && isFinite(size.quantity)) {
            // Sanitize size key - remove special characters and extra spaces
            const sizeKey = String(size.size).trim().replace(/[^\w\s-]/g, '');
            if (sizeKey && sizeKey.length > 0) {
              sizeMap.set(sizeKey, (sizeMap.get(sizeKey) || 0) + size.quantity);
            }
          }
        });
      }
    });

    const result = Array.from(sizeMap.entries())
      .filter(([size, quantity]) => size && size.length > 0 && quantity > 0 && isFinite(quantity))
      .map(([size, quantity]) => ({ 
        size: String(size).substring(0, 20), // Limit size string length
        quantity: Math.round(quantity) 
      }))
      .sort((a, b) => {
        // Try to sort sizes numerically if possible
        const aNum = parseInt(a.size);
        const bNum = parseInt(b.size);
        if (!isNaN(aNum) && !isNaN(bNum)) return aNum - bNum;
        return a.size.localeCompare(b.size);
      });

    // Only return if we have valid data
    return result.length > 0 ? result : [];
  }, [filteredRecords]);

  // Status distribution
  const statusDistribution = useMemo(() => {
    const data = [
      { name: 'Dispatched', value: summary.dispatched, color: '#f97316' },
      { name: 'In Transit', value: summary.inTransit, color: '#3b82f6' },
      { name: 'Delivered', value: summary.delivered, color: '#10b981' },
      { name: 'Pending', value: summary.pending, color: '#f59e0b' },
    ].filter(item => typeof item.value === 'number' && item.value > 0 && isFinite(item.value));
    
    return data;
  }, [summary]);

  const getStatusBadge = (status: string) => {
    const styles = {
      'Dispatched': 'bg-orange-100 text-orange-700 border-orange-300',
      'In Transit': 'bg-blue-100 text-blue-700 border-blue-300',
      'Delivered': 'bg-green-100 text-green-700 border-green-300',
      'Pending': 'bg-yellow-100 text-yellow-700 border-yellow-300',
    };
    return <Badge className={styles[status as keyof typeof styles] || ''}>{status}</Badge>;
  };

  const handleExport = () => {
    const csvContent = [
      ['Challan No', 'Dispatch Date', 'Order No', 'Style', 'Color', 'Customer', 'Destination', 
       'Total Qty', 'Invoice No', 'Transport Mode', 'Vehicle/Courier', 'Tracking No', 'Status'],
      ...filteredRecords.map(record => [
        record.challanNo,
        record.dispatchDate,
        record.orderNo,
        record.styleName,
        record.color,
        record.customer,
        record.destination,
        record.totalQty,
        record.invoiceNo,
        record.transportMode,
        record.vehicleNo || record.courierName,
        record.trackingNo,
        record.status,
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dispatch_report_${dateFrom}_to_${dateTo}.csv`;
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
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <Label>From Date</Label>
              <Input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="border-saffron-200"
              />
            </div>
            <div>
              <Label>To Date</Label>
              <Input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="border-saffron-200"
              />
            </div>
            <div>
              <Label>Search</Label>
              <Input
                placeholder="Order/Challan/Style..."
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
                  <SelectItem value="Dispatched">Dispatched</SelectItem>
                  <SelectItem value="In Transit">In Transit</SelectItem>
                  <SelectItem value="Delivered">Delivered</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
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
          </div>
          <div className="mt-4 flex justify-end">
            <Button onClick={handleExport} className="bg-emerald-600 hover:bg-emerald-700">
              <Download className="h-4 w-4 mr-2" />
              Export to CSV
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="border-saffron-200 bg-gradient-to-br from-purple-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Total Quantity</p>
                <p className="text-2xl text-purple-600">{summary.totalQty.toLocaleString()}</p>
              </div>
              <Package className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200 bg-gradient-to-br from-orange-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Dispatched</p>
                <p className="text-2xl text-orange-600">{summary.dispatched}</p>
              </div>
              <Truck className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200 bg-gradient-to-br from-blue-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">In Transit</p>
                <p className="text-2xl text-blue-600">{summary.inTransit}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200 bg-gradient-to-br from-green-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Delivered</p>
                <p className="text-2xl text-green-600">{summary.delivered}</p>
              </div>
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-saffron-200 bg-gradient-to-br from-yellow-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600">Pending</p>
                <p className="text-2xl text-yellow-600">{summary.pending}</p>
              </div>
              <FileText className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            {statusDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.name}: ${entry.value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-neutral-500">
                No dispatch data available
              </div>
            )}
          </CardContent>
        </Card>

        {/* Customer-wise Dispatch */}
        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Customer-wise Dispatch</CardTitle>
          </CardHeader>
          <CardContent>
            {customerDispatch.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={customerDispatch.slice(0, 8)} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis type="category" dataKey="customer" width={100} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="quantity" fill="#3b82f6" name="Quantity" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-neutral-500">
                No customer data available
              </div>
            )}
          </CardContent>
        </Card>

        {/* Style-wise Dispatch */}
        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Style-wise Dispatch</CardTitle>
          </CardHeader>
          <CardContent>
            {styleDispatch.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={styleDispatch}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="style" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="quantity" fill="#10b981" name="Quantity" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-neutral-500">
                No style data available
              </div>
            )}
          </CardContent>
        </Card>

        {/* Size-wise Dispatch */}
        <Card className="border-saffron-200">
          <CardHeader>
            <CardTitle className="text-emerald-700">Size-wise Dispatch</CardTitle>
          </CardHeader>
          <CardContent>
            {sizeDispatch.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={sizeDispatch}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="size" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="quantity" fill="#f97316" name="Quantity" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-neutral-500">
                No size data available
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Dispatch Records Table */}
      <Card className="border-saffron-200">
        <CardHeader>
          <CardTitle className="text-emerald-700">Dispatch Records</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredRecords.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Challan No</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Order Details</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Destination</TableHead>
                    <TableHead className="text-right">Qty</TableHead>
                    <TableHead>Transport</TableHead>
                    <TableHead>Tracking</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecords.map((record) => (
                    <TableRow key={record.challanNo}>
                      <TableCell>
                        <div>
                          <p className="text-saffron-600">{record.challanNo}</p>
                          <p className="text-xs text-neutral-500">{record.invoiceNo}</p>
                        </div>
                      </TableCell>
                      <TableCell>{record.dispatchDate}</TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm">{record.orderNo}</p>
                          <p className="text-xs text-neutral-600">{record.styleName}</p>
                          <p className="text-xs text-neutral-500">{record.color}</p>
                        </div>
                      </TableCell>
                      <TableCell>{record.customer}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-neutral-500" />
                          {record.destination}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">{record.totalQty.toLocaleString()}</TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm">{record.transportMode}</p>
                          <p className="text-xs text-neutral-500">
                            {record.vehicleNo || record.courierName}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        {record.trackingNo && (
                          <code className="text-xs bg-neutral-100 px-1 py-0.5 rounded">
                            {record.trackingNo}
                          </code>
                        )}
                      </TableCell>
                      <TableCell>{getStatusBadge(record.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-12 text-neutral-500">
              <Truck className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No dispatch records found</p>
              <p className="text-sm mt-2">Dispatch records will appear here once production data is available</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}