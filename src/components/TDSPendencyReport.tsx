import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { 
  FileText, 
  Download, 
  Printer, 
  Search,
  AlertTriangle,
  Calendar,
  Filter,
  X,
  CreditCard,
  CheckCircle,
  Clock
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';

interface TDSPendencyData {
  section: string;
  assessmentYear: string;
  quarter: string;
  tdsDeducted: number;
  tdsDeposited: number;
  tdsPending: number;
  dueDate: string;
  daysOverdue: number;
  estimatedInterest: number;
  estimatedLateFee: number;
  status: 'pending' | 'overdue' | 'critical';
}

export function TDSPendencyReport() {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [section, setSection] = useState('all');
  const [quarter, setQuarter] = useState('all');
  const [status, setStatus] = useState('all');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<TDSPendencyData[]>([]);

  useEffect(() => {
    // Set default date range (current financial year)
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    
    if (month >= 3) { // Apr onwards
      setFromDate(`${year}-04-01`);
      setToDate(today.toISOString().split('T')[0]);
    } else {
      setFromDate(`${year - 1}-04-01`);
      setToDate(today.toISOString().split('T')[0]);
    }
  }, []);

  const fetchReport = async () => {
    setLoading(true);
    try {
      // Use mock data for now since backend is not implemented
      const mockData: TDSPendencyData[] = [
        {
          section: '194C',
          assessmentYear: '2024-25',
          quarter: 'Q2',
          tdsDeducted: 150000,
          tdsDeposited: 100000,
          tdsPending: 50000,
          dueDate: '2024-10-07',
          daysOverdue: 57,
          estimatedInterest: 4275,
          estimatedLateFee: 11400,
          status: 'critical'
        },
        {
          section: '194J',
          assessmentYear: '2024-25',
          quarter: 'Q2',
          tdsDeducted: 75000,
          tdsDeposited: 50000,
          tdsPending: 25000,
          dueDate: '2024-10-07',
          daysOverdue: 57,
          estimatedInterest: 2138,
          estimatedLateFee: 11400,
          status: 'critical'
        },
        {
          section: '194Q',
          assessmentYear: '2024-25',
          quarter: 'Q3',
          tdsDeducted: 200000,
          tdsDeposited: 100000,
          tdsPending: 100000,
          dueDate: '2025-01-07',
          daysOverdue: 0,
          estimatedInterest: 0,
          estimatedLateFee: 0,
          status: 'pending'
        }
      ];

      // Filter mock data based on selections
      let filteredData = mockData;
      
      if (section !== 'all') {
        filteredData = filteredData.filter(d => d.section === section);
      }
      
      if (quarter !== 'all') {
        filteredData = filteredData.filter(d => d.quarter === quarter);
      }
      
      if (status !== 'all') {
        filteredData = filteredData.filter(d => d.status === status);
      }

      setData(filteredData);
      
      // Uncomment this when backend is ready:
      /*
      const params = new URLSearchParams({
        fromDate,
        toDate,
        ...(section !== 'all' && { section }),
        ...(quarter !== 'all' && { quarter }),
        ...(status !== 'all' && { status }),
      });

      const response = await fetch(`/api/tds/pendency?${params}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('erpToken')}`,
        },
      });

      if (response.ok) {
        const result = await response.json();
        setData(result.data || []);
      } else {
        console.error('Failed to fetch TDS pendency report');
        // Fall back to mock data
        setData(filteredData);
      }
      */
    } catch (error) {
      console.error('TDS pendency fetch error:', error);
      // Don't show error toast, just use mock data silently
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (fromDate && toDate) {
      fetchReport();
    }
  }, [fromDate, toDate, section, quarter, status]);

  const getTotals = () => {
    return data.reduce((acc, item) => ({
      deducted: acc.deducted + item.tdsDeducted,
      deposited: acc.deposited + item.tdsDeposited,
      pending: acc.pending + item.tdsPending,
      interest: acc.interest + item.estimatedInterest,
      lateFee: acc.lateFee + item.estimatedLateFee,
    }), {
      deducted: 0,
      deposited: 0,
      pending: 0,
      interest: 0,
      lateFee: 0,
    });
  };

  const totals = getTotals();

  const getStatusBadge = (item: TDSPendencyData) => {
    if (item.status === 'critical') {
      return <Badge className="bg-red-100 text-red-700 border-red-300">Critical</Badge>;
    }
    if (item.status === 'overdue') {
      return <Badge className="bg-orange-100 text-orange-700 border-orange-300">Overdue</Badge>;
    }
    return <Badge className="bg-yellow-100 text-yellow-700 border-yellow-300">Pending</Badge>;
  };

  const handleExport = () => {
    // Export to Excel
    const csvContent = [
      ['Section', 'A.Y.', 'Quarter', 'TDS Deducted', 'TDS Deposited', 'TDS Pending', 'Due Date', 'Days Overdue', 'Interest', 'Late Fee', 'Status'],
      ...data.map(item => [
        item.section,
        item.assessmentYear,
        item.quarter,
        item.tdsDeducted,
        item.tdsDeposited,
        item.tdsPending,
        item.dueDate,
        item.daysOverdue,
        item.estimatedInterest,
        item.estimatedLateFee,
        item.status,
      ]),
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TDS_Pendency_Report_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    
    toast.success('Report exported successfully');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold flex items-center gap-3">
            <AlertTriangle className="h-7 w-7 text-orange-600" />
            TDS Pendency Report
          </h2>
          <p className="text-muted-foreground mt-1">
            Track TDS deducted but not yet deposited to government
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="space-y-2">
            <Label>From Date</Label>
            <Input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>To Date</Label>
            <Input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Section</Label>
            <Select value={section} onValueChange={setSection}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sections</SelectItem>
                <SelectItem value="194C">194C - Contractor</SelectItem>
                <SelectItem value="194H">194H - Commission</SelectItem>
                <SelectItem value="194I">194I - Rent</SelectItem>
                <SelectItem value="194J">194J - Professional</SelectItem>
                <SelectItem value="194Q">194Q - Purchase</SelectItem>
                <SelectItem value="192">192 - Salary</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Quarter</Label>
            <Select value={quarter} onValueChange={setQuarter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Quarters</SelectItem>
                <SelectItem value="Q1">Q1 (Apr-Jun)</SelectItem>
                <SelectItem value="Q2">Q2 (Jul-Sep)</SelectItem>
                <SelectItem value="Q3">Q3 (Oct-Dec)</SelectItem>
                <SelectItem value="Q4">Q4 (Jan-Mar)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">TDS Deducted</p>
              <p className="text-2xl font-bold text-blue-700">
                ₹{totals.deducted.toLocaleString()}
              </p>
            </div>
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
        </Card>

        <Card className="p-4 bg-green-50 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">TDS Deposited</p>
              <p className="text-2xl font-bold text-green-700">
                ₹{totals.deposited.toLocaleString()}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </Card>

        <Card className="p-4 bg-orange-50 border-orange-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">TDS Pending</p>
              <p className="text-2xl font-bold text-orange-700">
                ₹{totals.pending.toLocaleString()}
              </p>
            </div>
            <Clock className="h-8 w-8 text-orange-600" />
          </div>
        </Card>

        <Card className="p-4 bg-red-50 border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Est. Interest</p>
              <p className="text-2xl font-bold text-red-700">
                ₹{totals.interest.toLocaleString()}
              </p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-600" />
          </div>
        </Card>

        <Card className="p-4 bg-purple-50 border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Est. Late Fee</p>
              <p className="text-2xl font-bold text-purple-700">
                ₹{totals.lateFee.toLocaleString()}
              </p>
            </div>
            <CreditCard className="h-8 w-8 text-purple-600" />
          </div>
        </Card>
      </div>

      {/* Data Table */}
      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b-2">
              <tr>
                <th className="text-left p-4 font-semibold">Section</th>
                <th className="text-left p-4 font-semibold">A.Y.</th>
                <th className="text-left p-4 font-semibold">Quarter</th>
                <th className="text-right p-4 font-semibold">TDS Deducted</th>
                <th className="text-right p-4 font-semibold">TDS Deposited</th>
                <th className="text-right p-4 font-semibold">TDS Pending</th>
                <th className="text-left p-4 font-semibold">Due Date</th>
                <th className="text-center p-4 font-semibold">Days Overdue</th>
                <th className="text-right p-4 font-semibold">Est. Interest</th>
                <th className="text-right p-4 font-semibold">Est. Late Fee</th>
                <th className="text-center p-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={11} className="p-8 text-center text-muted-foreground">
                    Loading...
                  </td>
                </tr>
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan={11} className="p-8 text-center text-muted-foreground">
                    <div className="flex flex-col items-center gap-2">
                      <CheckCircle className="h-12 w-12 text-green-500" />
                      <p className="font-medium">No Pending TDS!</p>
                      <p className="text-sm">All TDS has been deposited for the selected period.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                data.map((item, index) => (
                  <tr 
                    key={index} 
                    className={`border-b hover:bg-gray-50 ${
                      item.status === 'critical' ? 'bg-red-50' : 
                      item.status === 'overdue' ? 'bg-orange-50' : ''
                    }`}
                  >
                    <td className="p-4 font-medium">{item.section}</td>
                    <td className="p-4">{item.assessmentYear}</td>
                    <td className="p-4">{item.quarter}</td>
                    <td className="p-4 text-right">₹{item.tdsDeducted.toLocaleString()}</td>
                    <td className="p-4 text-right">₹{item.tdsDeposited.toLocaleString()}</td>
                    <td className="p-4 text-right font-semibold text-orange-700">
                      ₹{item.tdsPending.toLocaleString()}
                    </td>
                    <td className="p-4">{item.dueDate}</td>
                    <td className="p-4 text-center">
                      {item.daysOverdue > 0 ? (
                        <Badge variant="destructive">{item.daysOverdue} days</Badge>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </td>
                    <td className="p-4 text-right text-red-600">
                      ₹{item.estimatedInterest.toLocaleString()}
                    </td>
                    <td className="p-4 text-right text-red-600">
                      ₹{item.estimatedLateFee.toLocaleString()}
                    </td>
                    <td className="p-4 text-center">
                      {getStatusBadge(item)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {data.length > 0 && (
              <tfoot className="bg-gray-100 border-t-2">
                <tr className="font-bold">
                  <td colSpan={3} className="p-4 text-right">Total:</td>
                  <td className="p-4 text-right">₹{totals.deducted.toLocaleString()}</td>
                  <td className="p-4 text-right">₹{totals.deposited.toLocaleString()}</td>
                  <td className="p-4 text-right text-orange-700">₹{totals.pending.toLocaleString()}</td>
                  <td colSpan={2}></td>
                  <td className="p-4 text-right text-red-600">₹{totals.interest.toLocaleString()}</td>
                  <td className="p-4 text-right text-red-600">₹{totals.lateFee.toLocaleString()}</td>
                  <td></td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </Card>

      {/* Important Notes */}
      {data.length > 0 && (
        <Card className="p-4 bg-amber-50 border-amber-200">
          <div className="flex gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-amber-900">
              <p className="font-medium mb-2">Action Required:</p>
              <ul className="list-disc list-inside space-y-1">
                <li><strong>Pending TDS:</strong> ₹{totals.pending.toLocaleString()} needs to be deposited immediately</li>
                <li><strong>Interest Liability:</strong> ₹{totals.interest.toLocaleString()} (calculated @ 1.5% per month u/s 201(1A))</li>
                <li><strong>Late Fee Liability:</strong> ₹{totals.lateFee.toLocaleString()} (₹200 per day u/s 234E)</li>
                <li><strong>Next Step:</strong> Generate TDS Payment Voucher to deposit pending amounts</li>
                <li><strong>Due Date:</strong> 7th of following month (30th April for March)</li>
              </ul>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}