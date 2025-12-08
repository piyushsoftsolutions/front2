import { useState } from 'react';
import { X, FileText, Download, Eye, Search, Filter, Calendar, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface GSTCollectedDetailDrawerProps {
  onClose: () => void;
  month: string;
  totalAmount: number;
}

interface SalesInvoice {
  invoiceNo: string;
  date: string;
  customerName: string;
  gstin: string;
  taxableAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalGST: number;
  totalAmount: number;
  gstRate: string;
  invoiceType: 'B2B' | 'B2C' | 'Export';
  state: string;
}

// Mock data for sales invoices contributing to GST collected
const mockSalesInvoices: SalesInvoice[] = [
  {
    invoiceNo: 'INV-2024-001',
    date: '01-Dec-2024',
    customerName: 'ABC Traders Pvt Ltd',
    gstin: '27AABCU9603R1ZM',
    taxableAmount: 500000,
    cgst: 45000,
    sgst: 45000,
    igst: 0,
    totalGST: 90000,
    totalAmount: 590000,
    gstRate: '18%',
    invoiceType: 'B2B',
    state: 'Maharashtra'
  },
  {
    invoiceNo: 'INV-2024-002',
    date: '03-Dec-2024',
    customerName: 'XYZ Enterprises',
    gstin: '29AADCS2460M1Z0',
    taxableAmount: 300000,
    cgst: 27000,
    sgst: 27000,
    igst: 0,
    totalGST: 54000,
    totalAmount: 354000,
    gstRate: '18%',
    invoiceType: 'B2B',
    state: 'Karnataka'
  },
  {
    invoiceNo: 'INV-2024-003',
    date: '05-Dec-2024',
    customerName: 'PQR Industries',
    gstin: '06AAHCS2460P1ZP',
    taxableAmount: 750000,
    cgst: 0,
    sgst: 0,
    igst: 135000,
    totalGST: 135000,
    totalAmount: 885000,
    gstRate: '18%',
    invoiceType: 'B2B',
    state: 'Haryana'
  },
  {
    invoiceNo: 'INV-2024-004',
    date: '08-Dec-2024',
    customerName: 'LMN Retail Chain',
    gstin: '27AABCL1234M1Z8',
    taxableAmount: 200000,
    cgst: 18000,
    sgst: 18000,
    igst: 0,
    totalGST: 36000,
    totalAmount: 236000,
    gstRate: '18%',
    invoiceType: 'B2B',
    state: 'Maharashtra'
  },
  {
    invoiceNo: 'INV-2024-005',
    date: '10-Dec-2024',
    customerName: 'DEF Solutions Ltd',
    gstin: '33AAACR5055K1Z4',
    taxableAmount: 450000,
    cgst: 0,
    sgst: 0,
    igst: 81000,
    totalGST: 81000,
    totalAmount: 531000,
    gstRate: '18%',
    invoiceType: 'B2B',
    state: 'Tamil Nadu'
  },
  {
    invoiceNo: 'INV-2024-006',
    date: '12-Dec-2024',
    customerName: 'GHI Distributors',
    gstin: '27AABCU9603R1ZM',
    taxableAmount: 180000,
    cgst: 16200,
    sgst: 16200,
    igst: 0,
    totalGST: 32400,
    totalAmount: 212400,
    gstRate: '18%',
    invoiceType: 'B2B',
    state: 'Maharashtra'
  },
  {
    invoiceNo: 'INV-2024-007',
    date: '15-Dec-2024',
    customerName: 'JKL Exports',
    gstin: '07AACCS5738M1Z2',
    taxableAmount: 600000,
    cgst: 0,
    sgst: 0,
    igst: 108000,
    totalGST: 108000,
    totalAmount: 708000,
    gstRate: '18%',
    invoiceType: 'B2B',
    state: 'Delhi'
  },
  {
    invoiceNo: 'INV-2024-008',
    date: '18-Dec-2024',
    customerName: 'MNO Trading Co',
    gstin: '',
    taxableAmount: 85000,
    cgst: 7650,
    sgst: 7650,
    igst: 0,
    totalGST: 15300,
    totalAmount: 100300,
    gstRate: '18%',
    invoiceType: 'B2C',
    state: 'Maharashtra'
  },
  {
    invoiceNo: 'INV-2024-009',
    date: '20-Dec-2024',
    customerName: 'RST Wholesale',
    gstin: '24AAHCS2460M1ZX',
    taxableAmount: 320000,
    cgst: 0,
    sgst: 0,
    igst: 57600,
    totalGST: 57600,
    totalAmount: 377600,
    gstRate: '18%',
    invoiceType: 'B2B',
    state: 'Gujarat'
  },
  {
    invoiceNo: 'INV-2024-010',
    date: '22-Dec-2024',
    customerName: 'UVW Suppliers',
    gstin: '27AABCU9603R1ZM',
    taxableAmount: 275000,
    cgst: 24750,
    sgst: 24750,
    igst: 0,
    totalGST: 49500,
    totalAmount: 324500,
    gstRate: '18%',
    invoiceType: 'B2B',
    state: 'Maharashtra'
  },
];

export function GSTCollectedDetailDrawer({ onClose, month, totalAmount }: GSTCollectedDetailDrawerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInvoiceType, setSelectedInvoiceType] = useState<string>('all');
  const [activeTab, setActiveTab] = useState('invoices');

  // Calculate summary statistics
  const stats = {
    totalInvoices: mockSalesInvoices.length,
    b2bInvoices: mockSalesInvoices.filter(inv => inv.invoiceType === 'B2B').length,
    b2cInvoices: mockSalesInvoices.filter(inv => inv.invoiceType === 'B2C').length,
    exportInvoices: mockSalesInvoices.filter(inv => inv.invoiceType === 'Export').length,
    totalCGST: mockSalesInvoices.reduce((sum, inv) => sum + inv.cgst, 0),
    totalSGST: mockSalesInvoices.reduce((sum, inv) => sum + inv.sgst, 0),
    totalIGST: mockSalesInvoices.reduce((sum, inv) => sum + inv.igst, 0),
    totalTaxableAmount: mockSalesInvoices.reduce((sum, inv) => sum + inv.taxableAmount, 0),
  };

  // Filter invoices
  const filteredInvoices = mockSalesInvoices.filter(invoice => {
    const matchesSearch = 
      invoice.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.gstin.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedInvoiceType === 'all' || invoice.invoiceType === selectedInvoiceType;
    
    return matchesSearch && matchesType;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-end">
      <div className="bg-white h-full w-full max-w-7xl shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <FileText className="h-6 w-6" />
                GST Collected - Detailed Breakdown
              </h2>
              <p className="text-blue-100 mt-1">
                {month} • Total GST Collected: ₹{totalAmount.toLocaleString('en-IN')}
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
          <div className="grid grid-cols-4 gap-4">
            <Card className="p-4 bg-white">
              <p className="text-sm text-muted-foreground">Total Invoices</p>
              <p className="text-2xl font-bold text-blue-700">{stats.totalInvoices}</p>
              <div className="flex gap-2 mt-2">
                <Badge variant="outline" className="text-xs">B2B: {stats.b2bInvoices}</Badge>
                <Badge variant="outline" className="text-xs">B2C: {stats.b2cInvoices}</Badge>
              </div>
            </Card>

            <Card className="p-4 bg-white">
              <p className="text-sm text-muted-foreground">CGST Collected</p>
              <p className="text-2xl font-bold text-green-700">
                ₹{stats.totalCGST.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Central GST</p>
            </Card>

            <Card className="p-4 bg-white">
              <p className="text-sm text-muted-foreground">SGST Collected</p>
              <p className="text-2xl font-bold text-green-700">
                ₹{stats.totalSGST.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-muted-foreground mt-1">State GST</p>
            </Card>

            <Card className="p-4 bg-white">
              <p className="text-sm text-muted-foreground">IGST Collected</p>
              <p className="text-2xl font-bold text-purple-700">
                ₹{stats.totalIGST.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Integrated GST</p>
            </Card>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex-1 overflow-hidden flex flex-col p-6 pb-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <TabsList className="grid w-full grid-cols-3 mb-4">
              <TabsTrigger value="invoices">
                <FileText className="h-4 w-4 mr-2" />
                Sales Invoices
              </TabsTrigger>
              <TabsTrigger value="summary">
                <TrendingUp className="h-4 w-4 mr-2" />
                Tax Summary
              </TabsTrigger>
              <TabsTrigger value="gstr1">
                <FileText className="h-4 w-4 mr-2" />
                GSTR-1 Preview
              </TabsTrigger>
            </TabsList>

            {/* Sales Invoices Tab */}
            <TabsContent value="invoices" className="flex-1 flex flex-col overflow-hidden min-h-0 pb-6">
              {/* Filters */}
              <div className="flex gap-3 mb-4 flex-shrink-0">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by invoice no, customer name, or GSTIN..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select
                  value={selectedInvoiceType}
                  onChange={(e) => setSelectedInvoiceType(e.target.value)}
                  className="px-4 py-2 border rounded-md bg-white"
                >
                  <option value="all">All Types</option>
                  <option value="B2B">B2B Only</option>
                  <option value="B2C">B2C Only</option>
                  <option value="Export">Export Only</option>
                </select>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export to Excel
                </Button>
              </div>

              {/* Invoices Table */}
              <div className="flex-1 border rounded-lg overflow-auto bg-white min-h-0 max-h-[500px]">
                <table className="w-full">
                  <thead className="bg-gray-50 sticky top-0 z-10 border-b">
                    <tr>
                      <th className="text-left p-3 font-semibold text-sm">Invoice No</th>
                      <th className="text-left p-3 font-semibold text-sm">Date</th>
                      <th className="text-left p-3 font-semibold text-sm">Customer Name</th>
                      <th className="text-left p-3 font-semibold text-sm">GSTIN</th>
                      <th className="text-left p-3 font-semibold text-sm">Type</th>
                      <th className="text-right p-3 font-semibold text-sm">Taxable Amt</th>
                      <th className="text-right p-3 font-semibold text-sm">CGST</th>
                      <th className="text-right p-3 font-semibold text-sm">SGST</th>
                      <th className="text-right p-3 font-semibold text-sm">IGST</th>
                      <th className="text-right p-3 font-semibold text-sm">Total GST</th>
                      <th className="text-center p-3 font-semibold text-sm">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInvoices.map((invoice, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50 transition-colors">
                        <td className="p-3 font-medium text-blue-600">{invoice.invoiceNo}</td>
                        <td className="p-3 text-sm">{invoice.date}</td>
                        <td className="p-3 text-sm">{invoice.customerName}</td>
                        <td className="p-3 text-sm font-mono text-xs">
                          {invoice.gstin || <span className="text-muted-foreground">N/A</span>}
                        </td>
                        <td className="p-3">
                          <Badge 
                            variant={invoice.invoiceType === 'B2B' ? 'default' : 'secondary'}
                            className="text-xs"
                          >
                            {invoice.invoiceType}
                          </Badge>
                        </td>
                        <td className="p-3 text-right text-sm">
                          ₹{invoice.taxableAmount.toLocaleString('en-IN')}
                        </td>
                        <td className="p-3 text-right text-sm text-green-700">
                          {invoice.cgst > 0 ? `₹${invoice.cgst.toLocaleString('en-IN')}` : '-'}
                        </td>
                        <td className="p-3 text-right text-sm text-green-700">
                          {invoice.sgst > 0 ? `₹${invoice.sgst.toLocaleString('en-IN')}` : '-'}
                        </td>
                        <td className="p-3 text-right text-sm text-purple-700">
                          {invoice.igst > 0 ? `₹${invoice.igst.toLocaleString('en-IN')}` : '-'}
                        </td>
                        <td className="p-3 text-right font-semibold text-blue-700">
                          ₹{invoice.totalGST.toLocaleString('en-IN')}
                        </td>
                        <td className="p-3 text-center">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-blue-50 sticky bottom-0 border-t-2 border-blue-200">
                    <tr>
                      <td colSpan={5} className="p-3 font-bold text-right">Total:</td>
                      <td className="p-3 text-right font-bold">
                        ₹{filteredInvoices.reduce((sum, inv) => sum + inv.taxableAmount, 0).toLocaleString('en-IN')}
                      </td>
                      <td className="p-3 text-right font-bold text-green-700">
                        ₹{filteredInvoices.reduce((sum, inv) => sum + inv.cgst, 0).toLocaleString('en-IN')}
                      </td>
                      <td className="p-3 text-right font-bold text-green-700">
                        ₹{filteredInvoices.reduce((sum, inv) => sum + inv.sgst, 0).toLocaleString('en-IN')}
                      </td>
                      <td className="p-3 text-right font-bold text-purple-700">
                        ₹{filteredInvoices.reduce((sum, inv) => sum + inv.igst, 0).toLocaleString('en-IN')}
                      </td>
                      <td className="p-3 text-right font-bold text-blue-700">
                        ₹{filteredInvoices.reduce((sum, inv) => sum + inv.totalGST, 0).toLocaleString('en-IN')}
                      </td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </TabsContent>

            {/* Tax Summary Tab */}
            <TabsContent value="summary" className="flex-1 overflow-auto">
              <div className="grid grid-cols-2 gap-6 pb-32">
                {/* State-wise Summary */}
                <Card className="p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    State-wise GST Collection
                  </h3>
                  <div className="space-y-3">
                    {Object.entries(
                      mockSalesInvoices.reduce((acc, inv) => {
                        if (!acc[inv.state]) {
                          acc[inv.state] = { cgst: 0, sgst: 0, igst: 0, total: 0 };
                        }
                        acc[inv.state].cgst += inv.cgst;
                        acc[inv.state].sgst += inv.sgst;
                        acc[inv.state].igst += inv.igst;
                        acc[inv.state].total += inv.totalGST;
                        return acc;
                      }, {} as Record<string, { cgst: number; sgst: number; igst: number; total: number }>)
                    ).map(([state, amounts]) => (
                      <div key={state} className="border-b pb-3">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">{state}</span>
                          <span className="font-bold text-blue-700">
                            ₹{amounts.total.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <div className="flex gap-3 text-xs text-muted-foreground">
                          {amounts.cgst > 0 && <span>CGST: ₹{amounts.cgst.toLocaleString('en-IN')}</span>}
                          {amounts.sgst > 0 && <span>SGST: ₹{amounts.sgst.toLocaleString('en-IN')}</span>}
                          {amounts.igst > 0 && <span>IGST: ₹{amounts.igst.toLocaleString('en-IN')}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* GST Rate-wise Summary */}
                <Card className="p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-green-600" />
                    GST Rate-wise Breakdown
                  </h3>
                  <div className="space-y-3">
                    <div className="border-b pb-3">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">18% GST</span>
                        <span className="font-bold text-green-700">
                          ₹{stats.totalCGST + stats.totalSGST + stats.totalIGST} 
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Taxable Amount: ₹{stats.totalTaxableAmount.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Invoice Type Summary */}
                <Card className="p-6">
                  <h3 className="font-semibold mb-4">Invoice Type Distribution</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center border-b pb-2">
                      <span>B2B Invoices</span>
                      <Badge>{stats.b2bInvoices}</Badge>
                    </div>
                    <div className="flex justify-between items-center border-b pb-2">
                      <span>B2C Invoices</span>
                      <Badge variant="secondary">{stats.b2cInvoices}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Export Invoices</span>
                      <Badge variant="outline">{stats.exportInvoices}</Badge>
                    </div>
                  </div>
                </Card>

                {/* Monthly Trend */}
                <Card className="p-6">
                  <h3 className="font-semibold mb-4">Quick Statistics</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Average Invoice Value</span>
                      <span className="font-semibold">
                        ₹{Math.round(stats.totalTaxableAmount / stats.totalInvoices).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Average GST per Invoice</span>
                      <span className="font-semibold">
                        ₹{Math.round((stats.totalCGST + stats.totalSGST + stats.totalIGST) / stats.totalInvoices).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Effective GST Rate</span>
                      <span className="font-semibold">18%</span>
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>

            {/* GSTR-1 Preview Tab */}
            <TabsContent value="gstr1" className="flex-1 overflow-auto space-y-4 pb-32">
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-2">GSTR-1 Return Preview</h3>
                <p className="text-sm text-muted-foreground">
                  This data will be included in your GSTR-1 monthly/quarterly return
                </p>
              </div>

              <div className="space-y-6">
                {/* B2B Section */}
                <div className="border rounded-lg p-4 bg-white">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm">4A, 4B, 4C, 6B, 6C</span>
                    B2B Invoices
                  </h4>
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">No. of Invoices</p>
                      <p className="font-bold text-lg">{stats.b2bInvoices}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Taxable Value</p>
                      <p className="font-bold text-lg">
                        ₹{mockSalesInvoices.filter(i => i.invoiceType === 'B2B')
                          .reduce((sum, inv) => sum + inv.taxableAmount, 0).toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Total Tax</p>
                      <p className="font-bold text-lg text-green-700">
                        ₹{mockSalesInvoices.filter(i => i.invoiceType === 'B2B')
                          .reduce((sum, inv) => sum + inv.totalGST, 0).toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">No. of Recipients</p>
                      <p className="font-bold text-lg">
                        {new Set(mockSalesInvoices.filter(i => i.invoiceType === 'B2B').map(i => i.gstin)).size}
                      </p>
                    </div>
                  </div>
                </div>

                {/* B2C Section */}
                <div className="border rounded-lg p-4 bg-white">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">7</span>
                    B2C Invoices (Large & Others)
                  </h4>
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">No. of Invoices</p>
                      <p className="font-bold text-lg">{stats.b2cInvoices}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Taxable Value</p>
                      <p className="font-bold text-lg">
                        ₹{mockSalesInvoices.filter(i => i.invoiceType === 'B2C')
                          .reduce((sum, inv) => sum + inv.taxableAmount, 0).toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Total Tax</p>
                      <p className="font-bold text-lg text-green-700">
                        ₹{mockSalesInvoices.filter(i => i.invoiceType === 'B2C')
                          .reduce((sum, inv) => sum + inv.totalGST, 0).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* HSN Summary */}
                <div className="border rounded-lg p-4 bg-white">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-sm">12</span>
                    HSN-wise Summary
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    HSN codes will be auto-populated from invoice line items
                  </p>
                </div>

                {/* Document Summary */}
                <div className="border rounded-lg p-4 bg-white">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded text-sm">13</span>
                    Documents Issued
                  </h4>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Invoices Issued</p>
                      <p className="font-bold text-lg">{stats.totalInvoices}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">From Invoice No</p>
                      <p className="font-bold">INV-2024-001</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">To Invoice No</p>
                      <p className="font-bold">INV-2024-010</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download GSTR-1 JSON
                </Button>
                <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Complete GSTR-1
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t flex justify-between items-center flex-shrink-0">
          <div className="text-sm text-muted-foreground">
            Showing {filteredInvoices.length} of {mockSalesInvoices.length} invoices
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
              <Download className="h-4 w-4 mr-2" />
              Export Full Report
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}