import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { 
  RefreshCw, 
  Download, 
  Upload,
  CheckCircle,
  XCircle,
  AlertTriangle,
  FileText,
  Search,
  Filter,
  ChevronDown,
  Eye
} from 'lucide-react';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface ReconciliationItem {
  id: string;
  invoiceNo: string;
  invoiceDate: string;
  supplierName: string;
  supplierGSTIN: string;
  taxableValue: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalAmount: number;
  booksAmount: number;
  gstr2aAmount: number;
  difference: number;
  status: 'matched' | 'mismatched' | 'missing_in_books' | 'missing_in_2a' | 'amount_diff';
}

const mockReconciliationData: ReconciliationItem[] = [
  {
    id: '1',
    invoiceNo: 'INV-2024-001',
    invoiceDate: '2024-11-15',
    supplierName: 'ABC Suppliers Pvt Ltd',
    supplierGSTIN: '27AABCU9603R1ZM',
    taxableValue: 100000,
    cgst: 9000,
    sgst: 9000,
    igst: 0,
    totalAmount: 118000,
    booksAmount: 118000,
    gstr2aAmount: 118000,
    difference: 0,
    status: 'matched'
  },
  {
    id: '2',
    invoiceNo: 'INV-2024-002',
    invoiceDate: '2024-11-18',
    supplierName: 'XYZ Industries Ltd',
    supplierGSTIN: '29AADCS1234M1Z5',
    taxableValue: 150000,
    cgst: 13500,
    sgst: 13500,
    igst: 0,
    totalAmount: 177000,
    booksAmount: 177000,
    gstr2aAmount: 175000,
    difference: 2000,
    status: 'amount_diff'
  },
  {
    id: '3',
    invoiceNo: 'INV-2024-003',
    invoiceDate: '2024-11-20',
    supplierName: 'PQR Trading Co',
    supplierGSTIN: '27AABCP1234Q1ZN',
    taxableValue: 75000,
    cgst: 6750,
    sgst: 6750,
    igst: 0,
    totalAmount: 88500,
    booksAmount: 88500,
    gstr2aAmount: 0,
    difference: -88500,
    status: 'missing_in_2a'
  },
  {
    id: '4',
    invoiceNo: 'INV-2024-004',
    invoiceDate: '2024-11-22',
    supplierName: 'LMN Enterprises',
    supplierGSTIN: '24AAECL1234P1ZO',
    taxableValue: 200000,
    cgst: 18000,
    sgst: 18000,
    igst: 0,
    totalAmount: 236000,
    booksAmount: 0,
    gstr2aAmount: 236000,
    difference: 236000,
    status: 'missing_in_books'
  },
  {
    id: '5',
    invoiceNo: 'INV-2024-005',
    invoiceDate: '2024-11-25',
    supplierName: 'RST Solutions Pvt Ltd',
    supplierGSTIN: '27AAECR1234S1ZP',
    taxableValue: 125000,
    cgst: 11250,
    sgst: 11250,
    igst: 0,
    totalAmount: 147500,
    booksAmount: 147500,
    gstr2aAmount: 147500,
    difference: 0,
    status: 'matched'
  }
];

export function GSTR2AReconciliation() {
  const [reconciliationData, setReconciliationData] = useState<ReconciliationItem[]>(mockReconciliationData);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedPeriod, setSelectedPeriod] = useState('nov-2024');

  const getStatusBadge = (status: ReconciliationItem['status']) => {
    switch (status) {
      case 'matched':
        return (
          <Badge className="bg-green-100 text-green-700 border-green-300 flex items-center gap-1">
            <CheckCircle className="h-3 w-3" />
            Matched
          </Badge>
        );
      case 'amount_diff':
        return (
          <Badge className="bg-orange-100 text-orange-700 border-orange-300 flex items-center gap-1">
            <AlertTriangle className="h-3 w-3" />
            Amount Diff
          </Badge>
        );
      case 'missing_in_2a':
        return (
          <Badge className="bg-red-100 text-red-700 border-red-300 flex items-center gap-1">
            <XCircle className="h-3 w-3" />
            Missing in 2A
          </Badge>
        );
      case 'missing_in_books':
        return (
          <Badge className="bg-purple-100 text-purple-700 border-purple-300 flex items-center gap-1">
            <AlertTriangle className="h-3 w-3" />
            Missing in Books
          </Badge>
        );
      case 'mismatched':
        return (
          <Badge className="bg-red-100 text-red-700 border-red-300 flex items-center gap-1">
            <XCircle className="h-3 w-3" />
            Mismatched
          </Badge>
        );
    }
  };

  const filteredData = reconciliationData.filter((item) => {
    const matchesSearch = 
      item.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.supplierName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.supplierGSTIN.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: reconciliationData.length,
    matched: reconciliationData.filter(item => item.status === 'matched').length,
    mismatched: reconciliationData.filter(item => item.status !== 'matched').length,
    missingIn2A: reconciliationData.filter(item => item.status === 'missing_in_2a').length,
    missingInBooks: reconciliationData.filter(item => item.status === 'missing_in_books').length,
    amountDiff: reconciliationData.filter(item => item.status === 'amount_diff').length,
    matchPercentage: ((reconciliationData.filter(item => item.status === 'matched').length / reconciliationData.length) * 100).toFixed(1)
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <RefreshCw className="h-5 w-5 text-blue-600" />
              GSTR-2A Reconciliation
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Compare your purchase records with supplier's GSTR-1 filed data
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Import 2A Data
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
              <RefreshCw className="h-4 w-4 mr-2" />
              Fetch from GSTN
            </Button>
          </div>
        </div>

        {/* Period Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>Return Period</Label>
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nov-2024">November 2024</SelectItem>
                <SelectItem value="oct-2024">October 2024</SelectItem>
                <SelectItem value="sep-2024">September 2024</SelectItem>
                <SelectItem value="aug-2024">August 2024</SelectItem>
                <SelectItem value="jul-2024">July 2024</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Financial Year</Label>
            <Select defaultValue="2024-25">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024-25">FY 2024-25</SelectItem>
                <SelectItem value="2023-24">FY 2023-24</SelectItem>
                <SelectItem value="2022-23">FY 2022-23</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>GSTIN</Label>
            <Input defaultValue="27AABCU9603R1ZV" readOnly className="bg-gray-50" />
          </div>
        </div>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Total Invoices</p>
            <p className="text-2xl font-bold text-blue-700">{stats.total}</p>
          </div>
        </Card>

        <Card className="p-4 bg-green-50 border-green-200">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Matched</p>
            <p className="text-2xl font-bold text-green-700">{stats.matched}</p>
            <p className="text-xs text-green-600 mt-1">{stats.matchPercentage}%</p>
          </div>
        </Card>

        <Card className="p-4 bg-orange-50 border-orange-200">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Amount Diff</p>
            <p className="text-2xl font-bold text-orange-700">{stats.amountDiff}</p>
          </div>
        </Card>

        <Card className="p-4 bg-red-50 border-red-200">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Missing in 2A</p>
            <p className="text-2xl font-bold text-red-700">{stats.missingIn2A}</p>
          </div>
        </Card>

        <Card className="p-4 bg-purple-50 border-purple-200">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Missing in Books</p>
            <p className="text-2xl font-bold text-purple-700">{stats.missingInBooks}</p>
          </div>
        </Card>

        <Card className="p-4 bg-gray-50 border-gray-200">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Mismatched</p>
            <p className="text-2xl font-bold text-gray-700">{stats.mismatched}</p>
          </div>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="p-4">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by invoice, supplier name, or GSTIN..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="matched">Matched</SelectItem>
              <SelectItem value="amount_diff">Amount Difference</SelectItem>
              <SelectItem value="missing_in_2a">Missing in 2A</SelectItem>
              <SelectItem value="missing_in_books">Missing in Books</SelectItem>
              <SelectItem value="mismatched">Mismatched</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Reconciliation Table */}
      <Card className="p-6">
        <div className="border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left p-4 font-semibold">Invoice Details</th>
                  <th className="text-left p-4 font-semibold">Supplier</th>
                  <th className="text-right p-4 font-semibold">Taxable Value</th>
                  <th className="text-right p-4 font-semibold">CGST</th>
                  <th className="text-right p-4 font-semibold">SGST</th>
                  <th className="text-right p-4 font-semibold">IGST</th>
                  <th className="text-right p-4 font-semibold">Books Amount</th>
                  <th className="text-right p-4 font-semibold">2A Amount</th>
                  <th className="text-right p-4 font-semibold">Difference</th>
                  <th className="text-center p-4 font-semibold">Status</th>
                  <th className="text-center p-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <div className="font-medium">{item.invoiceNo}</div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(item.invoiceDate).toLocaleDateString('en-IN')}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium">{item.supplierName}</div>
                      <div className="text-sm text-muted-foreground font-mono">
                        {item.supplierGSTIN}
                      </div>
                    </td>
                    <td className="p-4 text-right font-mono">
                      ₹{item.taxableValue.toLocaleString('en-IN')}
                    </td>
                    <td className="p-4 text-right font-mono">
                      ₹{item.cgst.toLocaleString('en-IN')}
                    </td>
                    <td className="p-4 text-right font-mono">
                      ₹{item.sgst.toLocaleString('en-IN')}
                    </td>
                    <td className="p-4 text-right font-mono">
                      ₹{item.igst.toLocaleString('en-IN')}
                    </td>
                    <td className="p-4 text-right font-mono font-semibold">
                      ₹{item.booksAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="p-4 text-right font-mono font-semibold">
                      ₹{item.gstr2aAmount.toLocaleString('en-IN')}
                    </td>
                    <td className={`p-4 text-right font-mono font-semibold ${
                      item.difference > 0 ? 'text-red-600' : 
                      item.difference < 0 ? 'text-orange-600' : 
                      'text-green-600'
                    }`}>
                      {item.difference === 0 ? '—' : 
                       item.difference > 0 ? `+₹${item.difference.toLocaleString('en-IN')}` :
                       `₹${item.difference.toLocaleString('en-IN')}`}
                    </td>
                    <td className="p-4 text-center">
                      {getStatusBadge(item.status)}
                    </td>
                    <td className="p-4 text-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <ChevronDown className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <FileText className="h-4 w-4 mr-2" />
                            View Invoice
                          </DropdownMenuItem>
                          {item.status !== 'matched' && (
                            <>
                              <DropdownMenuItem>
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Mark as Resolved
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <AlertTriangle className="h-4 w-4 mr-2" />
                                Raise Dispute
                              </DropdownMenuItem>
                            </>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No reconciliation records found</p>
          </div>
        )}
      </Card>
    </div>
  );
}
