import { useState } from 'react';
import { X, ShoppingCart, Download, Eye, Search, TrendingDown, RefreshCw, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface InputTaxCreditDetailDrawerProps {
  onClose: () => void;
  month: string;
  totalAmount: number;
}

interface PurchaseInvoice {
  invoiceNo: string;
  date: string;
  supplierName: string;
  gstin: string;
  taxableAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalGST: number;
  totalAmount: number;
  gstRate: string;
  invoiceType: 'Regular' | 'Import' | 'RCM';
  state: string;
  itcClaimed: number;
  itcStatus: 'Available' | 'Not Available' | 'Pending';
  gstr2aMatched: boolean;
}

interface GSTVoucher {
  voucherNo: string;
  date: string;
  type: 'GST Payment' | 'GST Refund' | 'ITC Reversal';
  challanNo: string;
  cgst: number;
  sgst: number;
  igst: number;
  total: number;
  remarks: string;
}

// Mock data for purchase invoices contributing to ITC
const mockPurchaseInvoices: PurchaseInvoice[] = [
  {
    invoiceNo: 'PINV-001',
    date: '02-Dec-2024',
    supplierName: 'Steel Suppliers Ltd',
    gstin: '27AABCS1234M1Z5',
    taxableAmount: 400000,
    cgst: 36000,
    sgst: 36000,
    igst: 0,
    totalGST: 72000,
    totalAmount: 472000,
    gstRate: '18%',
    invoiceType: 'Regular',
    state: 'Maharashtra',
    itcClaimed: 72000,
    itcStatus: 'Available',
    gstr2aMatched: true
  },
  {
    invoiceNo: 'PINV-002',
    date: '04-Dec-2024',
    supplierName: 'Components India Pvt Ltd',
    gstin: '29AAECS2460M1Z9',
    taxableAmount: 250000,
    cgst: 22500,
    sgst: 22500,
    igst: 0,
    totalGST: 45000,
    totalAmount: 295000,
    gstRate: '18%',
    invoiceType: 'Regular',
    state: 'Karnataka',
    itcClaimed: 45000,
    itcStatus: 'Available',
    gstr2aMatched: true
  },
  {
    invoiceNo: 'PINV-003',
    date: '06-Dec-2024',
    supplierName: 'Machinery Suppliers',
    gstin: '06AAHCS2460P1ZP',
    taxableAmount: 600000,
    cgst: 0,
    sgst: 0,
    igst: 108000,
    totalGST: 108000,
    totalAmount: 708000,
    gstRate: '18%',
    invoiceType: 'Regular',
    state: 'Haryana',
    itcClaimed: 108000,
    itcStatus: 'Available',
    gstr2aMatched: true
  },
  {
    invoiceNo: 'PINV-004',
    date: '08-Dec-2024',
    supplierName: 'Raw Materials Co',
    gstin: '24AABCR1234M1Z3',
    taxableAmount: 180000,
    cgst: 16200,
    sgst: 16200,
    igst: 0,
    totalGST: 32400,
    totalAmount: 212400,
    gstRate: '18%',
    invoiceType: 'Regular',
    state: 'Gujarat',
    itcClaimed: 32400,
    itcStatus: 'Available',
    gstr2aMatched: false
  },
  {
    invoiceNo: 'PINV-005',
    date: '10-Dec-2024',
    supplierName: 'Tech Solutions Ltd',
    gstin: '07AAACT5738M1Z2',
    taxableAmount: 350000,
    cgst: 0,
    sgst: 0,
    igst: 63000,
    totalGST: 63000,
    totalAmount: 413000,
    gstRate: '18%',
    invoiceType: 'Regular',
    state: 'Delhi',
    itcClaimed: 63000,
    itcStatus: 'Available',
    gstr2aMatched: true
  },
  {
    invoiceNo: 'PINV-006',
    date: '12-Dec-2024',
    supplierName: 'Packaging Materials',
    gstin: '27AABCP9603R1ZM',
    taxableAmount: 120000,
    cgst: 10800,
    sgst: 10800,
    igst: 0,
    totalGST: 21600,
    totalAmount: 141600,
    gstRate: '18%',
    invoiceType: 'Regular',
    state: 'Maharashtra',
    itcClaimed: 21600,
    itcStatus: 'Available',
    gstr2aMatched: true
  },
  {
    invoiceNo: 'PINV-007',
    date: '14-Dec-2024',
    supplierName: 'Transport Services Ltd',
    gstin: '',
    taxableAmount: 50000,
    cgst: 2250,
    sgst: 2250,
    igst: 0,
    totalGST: 4500,
    totalAmount: 54500,
    gstRate: '9%',
    invoiceType: 'RCM',
    state: 'Maharashtra',
    itcClaimed: 4500,
    itcStatus: 'Available',
    gstr2aMatched: false
  },
  {
    invoiceNo: 'PINV-008',
    date: '16-Dec-2024',
    supplierName: 'Chemical Industries',
    gstin: '33AAACR5055K1Z4',
    taxableAmount: 280000,
    cgst: 0,
    sgst: 0,
    igst: 50400,
    totalGST: 50400,
    totalAmount: 330400,
    gstRate: '18%',
    invoiceType: 'Regular',
    state: 'Tamil Nadu',
    itcClaimed: 50400,
    itcStatus: 'Available',
    gstr2aMatched: true
  },
  {
    invoiceNo: 'PINV-009',
    date: '18-Dec-2024',
    supplierName: 'Office Supplies Co',
    gstin: '27AABCO1234M1Z8',
    taxableAmount: 95000,
    cgst: 8550,
    sgst: 8550,
    igst: 0,
    totalGST: 17100,
    totalAmount: 112100,
    gstRate: '18%',
    invoiceType: 'Regular',
    state: 'Maharashtra',
    itcClaimed: 17100,
    itcStatus: 'Available',
    gstr2aMatched: true
  },
  {
    invoiceNo: 'PINV-010',
    date: '20-Dec-2024',
    supplierName: 'Equipment Rentals',
    gstin: '19AABER1234M1Z6',
    taxableAmount: 150000,
    cgst: 0,
    sgst: 0,
    igst: 27000,
    totalGST: 27000,
    totalAmount: 177000,
    gstRate: '18%',
    invoiceType: 'Regular',
    state: 'West Bengal',
    itcClaimed: 27000,
    itcStatus: 'Pending',
    gstr2aMatched: false
  },
];

// Mock data for GST vouchers
const mockGSTVouchers: GSTVoucher[] = [
  {
    voucherNo: 'GST-PAY-001',
    date: '20-Nov-2024',
    type: 'GST Payment',
    challanNo: 'PMT-06-123456',
    cgst: 125000,
    sgst: 125000,
    igst: 50000,
    total: 300000,
    remarks: 'November 2024 GST Payment'
  },
  {
    voucherNo: 'GST-PAY-002',
    date: '20-Oct-2024',
    type: 'GST Payment',
    challanNo: 'PMT-06-789012',
    cgst: 95000,
    sgst: 95000,
    igst: 30000,
    total: 220000,
    remarks: 'October 2024 GST Payment'
  },
  {
    voucherNo: 'ITC-REV-001',
    date: '15-Nov-2024',
    type: 'ITC Reversal',
    challanNo: '',
    cgst: 5000,
    sgst: 5000,
    igst: 0,
    total: 10000,
    remarks: 'ITC Reversal - Personal Use'
  },
];

export function InputTaxCreditDetailDrawer({ onClose, month, totalAmount }: InputTaxCreditDetailDrawerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [activeTab, setActiveTab] = useState('purchases');

  // Calculate summary statistics
  const stats = {
    totalPurchases: mockPurchaseInvoices.length,
    regularInvoices: mockPurchaseInvoices.filter(inv => inv.invoiceType === 'Regular').length,
    rcmInvoices: mockPurchaseInvoices.filter(inv => inv.invoiceType === 'RCM').length,
    importInvoices: mockPurchaseInvoices.filter(inv => inv.invoiceType === 'Import').length,
    totalCGST: mockPurchaseInvoices.reduce((sum, inv) => sum + inv.cgst, 0),
    totalSGST: mockPurchaseInvoices.reduce((sum, inv) => sum + inv.sgst, 0),
    totalIGST: mockPurchaseInvoices.reduce((sum, inv) => sum + inv.igst, 0),
    totalITCClaimed: mockPurchaseInvoices.reduce((sum, inv) => sum + inv.itcClaimed, 0),
    matchedInvoices: mockPurchaseInvoices.filter(inv => inv.gstr2aMatched).length,
    unmatchedInvoices: mockPurchaseInvoices.filter(inv => !inv.gstr2aMatched).length,
  };

  // Filter invoices
  const filteredInvoices = mockPurchaseInvoices.filter(invoice => {
    const matchesSearch = 
      invoice.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.supplierName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.gstin.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = 
      selectedStatus === 'all' || 
      (selectedStatus === 'matched' && invoice.gstr2aMatched) ||
      (selectedStatus === 'unmatched' && !invoice.gstr2aMatched);
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-end">
      <div className="bg-white h-full w-full max-w-7xl shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white p-6 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <ShoppingCart className="h-6 w-6" />
                Input Tax Credit - Detailed Breakdown
              </h2>
              <p className="text-green-100 mt-1">
                {month} • Total ITC Available: ₹{totalAmount.toLocaleString('en-IN')}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="p-6 bg-gray-50 border-b flex-shrink-0">
          <div className="grid grid-cols-5 gap-4">
            <Card className="p-4 bg-white">
              <p className="text-sm text-muted-foreground">Total Purchases</p>
              <p className="text-2xl font-bold text-green-700">{stats.totalPurchases}</p>
              <div className="flex gap-2 mt-2">
                <Badge variant="outline" className="text-xs">Regular: {stats.regularInvoices}</Badge>
              </div>
            </Card>

            <Card className="p-4 bg-white">
              <p className="text-sm text-muted-foreground">CGST Credit</p>
              <p className="text-2xl font-bold text-blue-700">
                ₹{stats.totalCGST.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Central GST ITC</p>
            </Card>

            <Card className="p-4 bg-white">
              <p className="text-sm text-muted-foreground">SGST Credit</p>
              <p className="text-2xl font-bold text-blue-700">
                ₹{stats.totalSGST.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-muted-foreground mt-1">State GST ITC</p>
            </Card>

            <Card className="p-4 bg-white">
              <p className="text-sm text-muted-foreground">IGST Credit</p>
              <p className="text-2xl font-bold text-purple-700">
                ₹{stats.totalIGST.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Integrated GST ITC</p>
            </Card>

            <Card className="p-4 bg-white border-green-200 bg-green-50">
              <p className="text-sm text-muted-foreground">GSTR-2A Match</p>
              <p className="text-2xl font-bold text-green-700">
                {stats.matchedInvoices}/{stats.totalPurchases}
              </p>
              <p className="text-xs text-orange-600 mt-1">
                {stats.unmatchedInvoices} Pending
              </p>
            </Card>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex-1 overflow-hidden flex flex-col p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <TabsList className="grid w-full grid-cols-4 mb-4">
              <TabsTrigger value="purchases">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Purchase Invoices
              </TabsTrigger>
              <TabsTrigger value="vouchers">
                <TrendingDown className="h-4 w-4 mr-2" />
                GST Vouchers
              </TabsTrigger>
              <TabsTrigger value="reconciliation">
                <RefreshCw className="h-4 w-4 mr-2" />
                2A Reconciliation
              </TabsTrigger>
              <TabsTrigger value="summary">
                <TrendingDown className="h-4 w-4 mr-2" />
                ITC Summary
              </TabsTrigger>
            </TabsList>

            {/* Purchase Invoices Tab */}
            <TabsContent value="purchases" className="flex-1 flex flex-col overflow-hidden">
              {/* Filters */}
              <div className="flex gap-3 mb-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by invoice no, supplier name, or GSTIN..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2 border rounded-md bg-white"
                >
                  <option value="all">All Status</option>
                  <option value="matched">GSTR-2A Matched</option>
                  <option value="unmatched">Not Matched</option>
                </select>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export to Excel
                </Button>
              </div>

              {/* Invoices Table */}
              <div className="flex-1 border rounded-lg overflow-auto bg-white">
                <table className="w-full">
                  <thead className="bg-gray-50 sticky top-0 z-10 border-b">
                    <tr>
                      <th className="text-left p-3 font-semibold text-sm">Invoice No</th>
                      <th className="text-left p-3 font-semibold text-sm">Date</th>
                      <th className="text-left p-3 font-semibold text-sm">Supplier Name</th>
                      <th className="text-left p-3 font-semibold text-sm">GSTIN</th>
                      <th className="text-left p-3 font-semibold text-sm">Type</th>
                      <th className="text-right p-3 font-semibold text-sm">Taxable Amt</th>
                      <th className="text-right p-3 font-semibold text-sm">CGST</th>
                      <th className="text-right p-3 font-semibold text-sm">SGST</th>
                      <th className="text-right p-3 font-semibold text-sm">IGST</th>
                      <th className="text-right p-3 font-semibold text-sm">ITC Claimed</th>
                      <th className="text-center p-3 font-semibold text-sm">2A Status</th>
                      <th className="text-center p-3 font-semibold text-sm">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInvoices.map((invoice, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50 transition-colors">
                        <td className="p-3 font-medium text-green-600">{invoice.invoiceNo}</td>
                        <td className="p-3 text-sm">{invoice.date}</td>
                        <td className="p-3 text-sm">{invoice.supplierName}</td>
                        <td className="p-3 text-sm font-mono text-xs">
                          {invoice.gstin || <span className="text-muted-foreground">RCM</span>}
                        </td>
                        <td className="p-3">
                          <Badge 
                            variant={invoice.invoiceType === 'Regular' ? 'default' : 'secondary'}
                            className="text-xs"
                          >
                            {invoice.invoiceType}
                          </Badge>
                        </td>
                        <td className="p-3 text-right text-sm">
                          ₹{invoice.taxableAmount.toLocaleString('en-IN')}
                        </td>
                        <td className="p-3 text-right text-sm text-blue-700">
                          {invoice.cgst > 0 ? `₹${invoice.cgst.toLocaleString('en-IN')}` : '-'}
                        </td>
                        <td className="p-3 text-right text-sm text-blue-700">
                          {invoice.sgst > 0 ? `₹${invoice.sgst.toLocaleString('en-IN')}` : '-'}
                        </td>
                        <td className="p-3 text-right text-sm text-purple-700">
                          {invoice.igst > 0 ? `₹${invoice.igst.toLocaleString('en-IN')}` : '-'}
                        </td>
                        <td className="p-3 text-right font-semibold text-green-700">
                          ₹{invoice.itcClaimed.toLocaleString('en-IN')}
                        </td>
                        <td className="p-3 text-center">
                          {invoice.gstr2aMatched ? (
                            <Badge className="bg-green-100 text-green-700 border-green-300 text-xs">
                              Matched
                            </Badge>
                          ) : (
                            <Badge className="bg-orange-100 text-orange-700 border-orange-300 text-xs">
                              Pending
                            </Badge>
                          )}
                        </td>
                        <td className="p-3 text-center">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-green-50 sticky bottom-0 border-t-2 border-green-200">
                    <tr>
                      <td colSpan={5} className="p-3 font-bold text-right">Total ITC:</td>
                      <td className="p-3 text-right font-bold">
                        ₹{filteredInvoices.reduce((sum, inv) => sum + inv.taxableAmount, 0).toLocaleString('en-IN')}
                      </td>
                      <td className="p-3 text-right font-bold text-blue-700">
                        ₹{filteredInvoices.reduce((sum, inv) => sum + inv.cgst, 0).toLocaleString('en-IN')}
                      </td>
                      <td className="p-3 text-right font-bold text-blue-700">
                        ₹{filteredInvoices.reduce((sum, inv) => sum + inv.sgst, 0).toLocaleString('en-IN')}
                      </td>
                      <td className="p-3 text-right font-bold text-purple-700">
                        ₹{filteredInvoices.reduce((sum, inv) => sum + inv.igst, 0).toLocaleString('en-IN')}
                      </td>
                      <td className="p-3 text-right font-bold text-green-700">
                        ₹{filteredInvoices.reduce((sum, inv) => sum + inv.itcClaimed, 0).toLocaleString('en-IN')}
                      </td>
                      <td colSpan={2}></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </TabsContent>

            {/* GST Vouchers Tab */}
            <TabsContent value="vouchers" className="flex-1 overflow-auto">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">GST Payment & Adjustment Vouchers</h3>
                
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="text-left p-4 font-semibold">Voucher No</th>
                        <th className="text-left p-4 font-semibold">Date</th>
                        <th className="text-left p-4 font-semibold">Type</th>
                        <th className="text-left p-4 font-semibold">Challan No</th>
                        <th className="text-right p-4 font-semibold">CGST</th>
                        <th className="text-right p-4 font-semibold">SGST</th>
                        <th className="text-right p-4 font-semibold">IGST</th>
                        <th className="text-right p-4 font-semibold">Total</th>
                        <th className="text-left p-4 font-semibold">Remarks</th>
                        <th className="text-center p-4 font-semibold">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockGSTVouchers.map((voucher, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="p-4 font-medium text-blue-600">{voucher.voucherNo}</td>
                          <td className="p-4">{voucher.date}</td>
                          <td className="p-4">
                            <Badge 
                              variant={voucher.type === 'GST Payment' ? 'default' : 'destructive'}
                              className="text-xs"
                            >
                              {voucher.type}
                            </Badge>
                          </td>
                          <td className="p-4 font-mono text-sm">
                            {voucher.challanNo || '-'}
                          </td>
                          <td className="p-4 text-right">
                            {voucher.cgst > 0 ? `₹${voucher.cgst.toLocaleString('en-IN')}` : '-'}
                          </td>
                          <td className="p-4 text-right">
                            {voucher.sgst > 0 ? `₹${voucher.sgst.toLocaleString('en-IN')}` : '-'}
                          </td>
                          <td className="p-4 text-right">
                            {voucher.igst > 0 ? `₹${voucher.igst.toLocaleString('en-IN')}` : '-'}
                          </td>
                          <td className="p-4 text-right font-semibold">
                            ₹{voucher.total.toLocaleString('en-IN')}
                          </td>
                          <td className="p-4 text-sm text-muted-foreground">{voucher.remarks}</td>
                          <td className="p-4 text-center">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>

            {/* GSTR-2A Reconciliation Tab */}
            <TabsContent value="reconciliation" className="flex-1 overflow-auto space-y-4 pb-6">
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                  <RefreshCw className="h-5 w-5 text-blue-600" />
                  GSTR-2A Reconciliation Status
                </h3>
                <p className="text-sm text-muted-foreground">
                  Match your purchase records with supplier's GSTR-1 filings
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <Card className="p-4 bg-green-50 border-green-200">
                  <p className="text-sm text-muted-foreground mb-1">Matched Invoices</p>
                  <p className="text-3xl font-bold text-green-700">{stats.matchedInvoices}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    ITC: ₹{mockPurchaseInvoices.filter(i => i.gstr2aMatched).reduce((s, i) => s + i.itcClaimed, 0).toLocaleString('en-IN')}
                  </p>
                </Card>

                <Card className="p-4 bg-orange-50 border-orange-200">
                  <p className="text-sm text-muted-foreground mb-1">Pending Match</p>
                  <p className="text-3xl font-bold text-orange-700">{stats.unmatchedInvoices}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    ITC: ₹{mockPurchaseInvoices.filter(i => !i.gstr2aMatched).reduce((s, i) => s + i.itcClaimed, 0).toLocaleString('en-IN')}
                  </p>
                </Card>

                <Card className="p-4 bg-blue-50 border-blue-200">
                  <p className="text-sm text-muted-foreground mb-1">Match Rate</p>
                  <p className="text-3xl font-bold text-blue-700">
                    {Math.round((stats.matchedInvoices / stats.totalPurchases) * 100)}%
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">Auto-reconciliation</p>
                </Card>
              </div>

              <div className="border rounded-lg p-4 bg-orange-50 border-orange-200 mb-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-orange-900 mb-1">Action Required</h4>
                    <p className="text-sm text-orange-800 mb-3">
                      {stats.unmatchedInvoices} invoice(s) are not yet matched with GSTR-2A. 
                      These may affect your ITC claim. Please review and reconcile.
                    </p>
                    <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Run Auto-Reconciliation
                    </Button>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Unmatched Invoices</h4>
                <div className="border rounded-lg overflow-hidden bg-white">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="text-left p-3 font-semibold text-sm">Invoice No</th>
                        <th className="text-left p-3 font-semibold text-sm">Supplier</th>
                        <th className="text-left p-3 font-semibold text-sm">GSTIN</th>
                        <th className="text-right p-3 font-semibold text-sm">ITC Amount</th>
                        <th className="text-left p-3 font-semibold text-sm">Reason</th>
                        <th className="text-center p-3 font-semibold text-sm">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockPurchaseInvoices.filter(inv => !inv.gstr2aMatched).map((invoice, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="p-3 font-medium">{invoice.invoiceNo}</td>
                          <td className="p-3 text-sm">{invoice.supplierName}</td>
                          <td className="p-3 text-sm font-mono text-xs">{invoice.gstin || 'RCM'}</td>
                          <td className="p-3 text-right font-semibold text-orange-700">
                            ₹{invoice.itcClaimed.toLocaleString('en-IN')}
                          </td>
                          <td className="p-3 text-sm text-muted-foreground">
                            {invoice.invoiceType === 'RCM' ? 'RCM Invoice' : 'Not filed by supplier'}
                          </td>
                          <td className="p-3 text-center">
                            <Button variant="outline" size="sm">
                              Reconcile
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>

            {/* ITC Summary Tab */}
            <TabsContent value="summary" className="flex-1 overflow-auto">
              <div className="grid grid-cols-2 gap-6">
                <Card className="p-6">
                  <h3 className="font-semibold mb-4">ITC Ledger Summary</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="text-sm">Opening ITC Balance</span>
                      <span className="font-semibold">₹2,50,000</span>
                    </div>
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="text-sm text-green-700">+ ITC from Purchases</span>
                      <span className="font-semibold text-green-700">
                        ₹{stats.totalITCClaimed.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="text-sm text-red-700">- ITC Utilized (GST Payment)</span>
                      <span className="font-semibold text-red-700">₹3,00,000</span>
                    </div>
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="text-sm text-red-700">- ITC Reversal</span>
                      <span className="font-semibold text-red-700">₹10,000</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 bg-blue-50 p-3 rounded-lg">
                      <span className="font-semibold">Closing ITC Balance</span>
                      <span className="text-xl font-bold text-blue-700">
                        ₹{(250000 + stats.totalITCClaimed - 300000 - 10000).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold mb-4">ITC Component Breakdown</h3>
                  <div className="space-y-4">
                    <div className="border-b pb-3">
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">CGST Credit Available</span>
                        <span className="font-bold text-blue-700">
                          ₹{stats.totalCGST.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(stats.totalCGST / stats.totalITCClaimed) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="border-b pb-3">
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">SGST Credit Available</span>
                        <span className="font-bold text-blue-700">
                          ₹{stats.totalSGST.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(stats.totalSGST / stats.totalITCClaimed) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="border-b pb-3">
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">IGST Credit Available</span>
                        <span className="font-bold text-purple-700">
                          ₹{stats.totalIGST.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-purple-600 h-2 rounded-full" 
                          style={{ width: `${(stats.totalIGST / stats.totalITCClaimed) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold mb-4">Supplier-wise ITC</h3>
                  <div className="space-y-3 max-h-96 overflow-auto">
                    {Object.entries(
                      mockPurchaseInvoices.reduce((acc, inv) => {
                        if (!acc[inv.supplierName]) {
                          acc[inv.supplierName] = { itc: 0, invoices: 0 };
                        }
                        acc[inv.supplierName].itc += inv.itcClaimed;
                        acc[inv.supplierName].invoices += 1;
                        return acc;
                      }, {} as Record<string, { itc: number; invoices: number }>)
                    )
                    .sort((a, b) => b[1].itc - a[1].itc)
                    .map(([supplier, data]) => (
                      <div key={supplier} className="border-b pb-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{supplier}</span>
                          <span className="font-semibold text-green-700">
                            ₹{data.itc.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {data.invoices} invoice{data.invoices > 1 ? 's' : ''}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold mb-4">Compliance Checklist</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                      <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center text-white">
                        ✓
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">GSTR-2A Downloaded</p>
                        <p className="text-xs text-muted-foreground">Last synced: Today</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                      <div className="w-6 h-6 rounded-full bg-orange-600 flex items-center justify-center text-white">
                        !
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Reconciliation Pending</p>
                        <p className="text-xs text-muted-foreground">{stats.unmatchedInvoices} invoices need review</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                      <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white">
                        i
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">GSTR-3B Filing Due</p>
                        <p className="text-xs text-muted-foreground">Due: 20th December 2024</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t flex justify-between items-center flex-shrink-0">
          <div className="text-sm text-muted-foreground">
            Total ITC Available: ₹{stats.totalITCClaimed.toLocaleString('en-IN')} • {stats.matchedInvoices} of {stats.totalPurchases} matched with GSTR-2A
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button className="bg-gradient-to-r from-green-600 to-teal-600">
              <Download className="h-4 w-4 mr-2" />
              Export ITC Report
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}