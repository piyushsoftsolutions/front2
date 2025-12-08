import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { 
  AlertTriangle, 
  Download,
  Calendar,
  IndianRupee,
  FileText,
  Eye,
  Filter
} from 'lucide-react';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface PendencyItem {
  id: string;
  returnType: string;
  period: string;
  dueDate: string;
  taxCollected: number;
  itcAvailable: number;
  netPayable: number;
  paidAmount: number;
  pendingAmount: number;
  status: 'overdue' | 'due_soon' | 'pending';
  daysOverdue?: number;
}

const mockPendencyData: PendencyItem[] = [
  {
    id: '1',
    returnType: 'GSTR-3B',
    period: 'November 2024',
    dueDate: '2024-12-20',
    taxCollected: 1250000,
    itcAvailable: 875000,
    netPayable: 375000,
    paidAmount: 0,
    pendingAmount: 375000,
    status: 'due_soon'
  },
  {
    id: '2',
    returnType: 'GSTR-1',
    period: 'October 2024',
    dueDate: '2024-11-11',
    taxCollected: 1100000,
    itcAvailable: 750000,
    netPayable: 350000,
    paidAmount: 350000,
    pendingAmount: 0,
    status: 'pending'
  },
  {
    id: '3',
    returnType: 'GSTR-3B',
    period: 'October 2024',
    dueDate: '2024-11-20',
    taxCollected: 1100000,
    itcAvailable: 750000,
    netPayable: 350000,
    paidAmount: 150000,
    pendingAmount: 200000,
    status: 'overdue',
    daysOverdue: 13
  }
];

export function GSTPendencyReport() {
  const [pendencyData] = useState<PendencyItem[]>(mockPendencyData);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [periodFilter, setPeriodFilter] = useState<string>('all');

  const getStatusBadge = (status: PendencyItem['status'], daysOverdue?: number) => {
    switch (status) {
      case 'overdue':
        return (
          <Badge className="bg-red-100 text-red-700 border-red-300 flex items-center gap-1">
            <AlertTriangle className="h-3 w-3" />
            Overdue ({daysOverdue} days)
          </Badge>
        );
      case 'due_soon':
        return (
          <Badge className="bg-orange-100 text-orange-700 border-orange-300 flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            Due Soon
          </Badge>
        );
      case 'pending':
        return (
          <Badge className="bg-green-100 text-green-700 border-green-300 flex items-center gap-1">
            <FileText className="h-3 w-3" />
            Filed
          </Badge>
        );
    }
  };

  const filteredData = pendencyData.filter((item) => {
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const matchesPeriod = periodFilter === 'all' || item.period === periodFilter;
    return matchesStatus && matchesPeriod;
  });

  const stats = {
    totalPending: pendencyData.reduce((sum, item) => sum + item.pendingAmount, 0),
    overdue: pendencyData.filter(item => item.status === 'overdue').length,
    dueSoon: pendencyData.filter(item => item.status === 'due_soon').length,
    totalReturns: pendencyData.length
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-red-50 border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Pending</p>
              <p className="text-2xl font-bold text-red-700">
                ₹{stats.totalPending.toLocaleString('en-IN')}
              </p>
            </div>
            <IndianRupee className="h-8 w-8 text-red-600" />
          </div>
        </Card>

        <Card className="p-4 bg-orange-50 border-orange-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Overdue Returns</p>
              <p className="text-2xl font-bold text-orange-700">{stats.overdue}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-orange-600" />
          </div>
        </Card>

        <Card className="p-4 bg-yellow-50 border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Due Soon</p>
              <p className="text-2xl font-bold text-yellow-700">{stats.dueSoon}</p>
            </div>
            <Calendar className="h-8 w-8 text-yellow-600" />
          </div>
        </Card>

        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Returns</p>
              <p className="text-2xl font-bold text-blue-700">{stats.totalReturns}</p>
            </div>
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Filters:</span>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
                <SelectItem value="due_soon">Due Soon</SelectItem>
                <SelectItem value="pending">Filed</SelectItem>
              </SelectContent>
            </Select>

            <Select value={periodFilter} onValueChange={setPeriodFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Periods</SelectItem>
                <SelectItem value="November 2024">November 2024</SelectItem>
                <SelectItem value="October 2024">October 2024</SelectItem>
                <SelectItem value="September 2024">September 2024</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </Card>

      {/* Pendency Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-600" />
            GST Payment Pendency
          </h3>
        </div>

        <div className="border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left p-4 font-semibold">Return Type</th>
                  <th className="text-left p-4 font-semibold">Period</th>
                  <th className="text-left p-4 font-semibold">Due Date</th>
                  <th className="text-right p-4 font-semibold">Tax Collected</th>
                  <th className="text-right p-4 font-semibold">ITC Available</th>
                  <th className="text-right p-4 font-semibold">Net Payable</th>
                  <th className="text-right p-4 font-semibold">Paid Amount</th>
                  <th className="text-right p-4 font-semibold">Pending Amount</th>
                  <th className="text-center p-4 font-semibold">Status</th>
                  <th className="text-center p-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item) => {
                  const isOverdue = new Date(item.dueDate) < new Date() && item.pendingAmount > 0;
                  
                  return (
                    <tr key={item.id} className={`border-b hover:bg-gray-50 ${isOverdue ? 'bg-red-50' : ''}`}>
                      <td className="p-4">
                        <div className="font-medium">{item.returnType}</div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          {item.period}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className={`font-medium ${isOverdue ? 'text-red-600' : ''}`}>
                          {new Date(item.dueDate).toLocaleDateString('en-IN')}
                        </div>
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{item.taxCollected.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono text-green-600">
                        ₹{item.itcAvailable.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono font-semibold">
                        ₹{item.netPayable.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{item.paidAmount.toLocaleString('en-IN')}
                      </td>
                      <td className={`p-4 text-right font-mono font-semibold ${
                        item.pendingAmount > 0 ? 'text-red-600' : 'text-green-600'
                      }`}>
                        ₹{item.pendingAmount.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-center">
                        {getStatusBadge(item.status, item.daysOverdue)}
                      </td>
                      <td className="p-4 text-center">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              
              {/* Totals Row */}
              <tfoot className="bg-blue-50 font-semibold">
                <tr>
                  <td colSpan={3} className="p-4">Total</td>
                  <td className="p-4 text-right font-mono">
                    ₹{filteredData.reduce((sum, item) => sum + item.taxCollected, 0).toLocaleString('en-IN')}
                  </td>
                  <td className="p-4 text-right font-mono text-green-600">
                    ₹{filteredData.reduce((sum, item) => sum + item.itcAvailable, 0).toLocaleString('en-IN')}
                  </td>
                  <td className="p-4 text-right font-mono">
                    ₹{filteredData.reduce((sum, item) => sum + item.netPayable, 0).toLocaleString('en-IN')}
                  </td>
                  <td className="p-4 text-right font-mono">
                    ₹{filteredData.reduce((sum, item) => sum + item.paidAmount, 0).toLocaleString('en-IN')}
                  </td>
                  <td className="p-4 text-right font-mono text-red-600">
                    ₹{filteredData.reduce((sum, item) => sum + item.pendingAmount, 0).toLocaleString('en-IN')}
                  </td>
                  <td colSpan={2}></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No pendency records found</p>
          </div>
        )}
      </Card>

      {/* Compliance Alert */}
      {stats.overdue > 0 && (
        <Card className="p-4 bg-red-50 border-red-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
            <div>
              <p className="font-semibold text-red-800">Compliance Alert!</p>
              <p className="text-sm text-red-700 mt-1">
                You have {stats.overdue} overdue GST return{stats.overdue > 1 ? 's' : ''} with pending payment of ₹
                {pendencyData
                  .filter(item => item.status === 'overdue')
                  .reduce((sum, item) => sum + item.pendingAmount, 0)
                  .toLocaleString('en-IN')}
                . Please make the payment immediately to avoid late fees and penalties.
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
