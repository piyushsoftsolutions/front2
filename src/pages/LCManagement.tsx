import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import {
  CreditCard,
  FileText,
  Download,
  Upload,
  Eye,
  Plus,
  RefreshCw,
  CheckCircle,
  Clock,
  AlertCircle,
  Calendar,
  Building2,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Target,
  BarChart3,
  Shield,
  AlertTriangle,
  IndianRupee,
  Receipt,
  ArrowUpCircle,
  ArrowDownCircle,
  Link as LinkIcon,
  History,
} from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

export function LCManagement() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('issued');
  const [showLCForm, setShowLCForm] = useState(false);
  const [showVoucherDialog, setShowVoucherDialog] = useState(false);
  const [showLinkedVouchersDialog, setShowLinkedVouchersDialog] = useState(false);
  const [lcType, setLcType] = useState<'issued' | 'received'>('issued');
  const [selectedLC, setSelectedLC] = useState<any>(null);
  const [voucherType, setVoucherType] = useState<'payment' | 'receipt'>('payment');

  // Mock data for LC Issued (Import LCs)
  const lcIssuedData = [
    {
      id: 1,
      lcNumber: 'LC/IMP/2024/001',
      issueDate: '2024-11-15',
      expiryDate: '2025-02-15',
      beneficiary: 'ABC Suppliers Inc, USA',
      issuingBank: 'HDFC Bank Ltd',
      amount: 50000,
      currency: 'USD',
      status: 'Active',
      utilized: 35000,
      margin: 25,
      marginAmount: 1043750, // 25% of 50000 USD in INR
      purpose: 'Import of Raw Materials',
      shipmentDate: '2025-01-15',
      bankCharges: 15000,
    },
    {
      id: 2,
      lcNumber: 'LC/IMP/2024/002',
      issueDate: '2024-10-20',
      expiryDate: '2025-01-20',
      beneficiary: 'Global Trading Co, China',
      issuingBank: 'ICICI Bank Ltd',
      amount: 75000,
      currency: 'USD',
      status: 'Active',
      utilized: 75000,
      margin: 20,
      marginAmount: 1252500, // 20% of 75000 USD in INR
      purpose: 'Import of Machinery',
      shipmentDate: '2024-12-20',
      bankCharges: 22500,
    },
    {
      id: 3,
      lcNumber: 'LC/IMP/2024/003',
      issueDate: '2024-09-10',
      expiryDate: '2024-12-10',
      beneficiary: 'Euro Exports GmbH, Germany',
      issuingBank: 'State Bank of India',
      amount: 30000,
      currency: 'EUR',
      status: 'Expired',
      utilized: 30000,
      margin: 15,
      marginAmount: 405000, // 15% of 30000 EUR in INR
      purpose: 'Import of Components',
      shipmentDate: '2024-11-10',
      bankCharges: 12000,
    },
    {
      id: 4,
      lcNumber: 'LC/IMP/2024/004',
      issueDate: '2024-12-01',
      expiryDate: '2025-03-01',
      beneficiary: 'Pacific Trade Ltd, Singapore',
      issuingBank: 'Axis Bank Ltd',
      amount: 40000,
      currency: 'USD',
      status: 'Active',
      utilized: 15000,
      margin: 30,
      marginAmount: 1002000, // 30% of 40000 USD in INR
      purpose: 'Import of Electronics',
      shipmentDate: '2025-02-01',
      bankCharges: 18000,
    },
  ];

  // Mock data for LC Received (Export LCs)
  const lcReceivedData = [
    {
      id: 1,
      lcNumber: 'LC/EXP/2024/REC/001',
      receiveDate: '2024-11-20',
      expiryDate: '2025-02-20',
      buyer: 'American Buyers Inc, USA',
      advisingBank: 'HDFC Bank Ltd',
      amount: 60000,
      currency: 'USD',
      status: 'Active',
      utilized: 0,
      shipmentStatus: 'Pending',
      purpose: 'Export of Textiles',
      latestShipmentDate: '2025-01-20',
      documents: 'Invoice, Packing List, B/L, Certificate of Origin',
    },
    {
      id: 2,
      lcNumber: 'LC/EXP/2024/REC/002',
      receiveDate: '2024-10-15',
      expiryDate: '2025-01-15',
      buyer: 'UK Importers Ltd, United Kingdom',
      advisingBank: 'ICICI Bank Ltd',
      amount: 45000,
      currency: 'GBP',
      status: 'Active',
      utilized: 45000,
      shipmentStatus: 'Shipped',
      purpose: 'Export of Garments',
      latestShipmentDate: '2024-12-15',
      documents: 'All documents negotiated',
    },
    {
      id: 3,
      lcNumber: 'LC/EXP/2024/REC/003',
      receiveDate: '2024-09-05',
      expiryDate: '2024-12-05',
      buyer: 'Middle East Trading, UAE',
      advisingBank: 'State Bank of India',
      amount: 35000,
      currency: 'USD',
      status: 'Expired',
      utilized: 35000,
      shipmentStatus: 'Completed',
      purpose: 'Export of Handicrafts',
      latestShipmentDate: '2024-11-05',
      documents: 'All documents negotiated',
    },
    {
      id: 4,
      lcNumber: 'LC/EXP/2024/REC/004',
      receiveDate: '2024-11-25',
      expiryDate: '2025-02-25',
      buyer: 'Euro Buyers GmbH, Germany',
      advisingBank: 'Axis Bank Ltd',
      amount: 55000,
      currency: 'EUR',
      status: 'Active',
      utilized: 20000,
      shipmentStatus: 'Partial',
      purpose: 'Export of Leather Goods',
      latestShipmentDate: '2025-01-25',
      documents: 'Invoice, Packing List',
    },
  ];

  // Summary calculations
  const issuedSummary = {
    totalLCs: lcIssuedData.length,
    activeLCs: lcIssuedData.filter(lc => lc.status === 'Active').length,
    totalAmount: lcIssuedData.reduce((sum, lc) => sum + lc.amount, 0),
    totalUtilized: lcIssuedData.reduce((sum, lc) => sum + lc.utilized, 0),
    totalMargin: lcIssuedData.reduce((sum, lc) => sum + lc.marginAmount, 0),
    totalCharges: lcIssuedData.reduce((sum, lc) => sum + lc.bankCharges, 0),
    expiringIn30Days: lcIssuedData.filter(lc => {
      const daysToExpiry = Math.ceil((new Date(lc.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
      return daysToExpiry <= 30 && daysToExpiry > 0;
    }).length,
  };

  const receivedSummary = {
    totalLCs: lcReceivedData.length,
    activeLCs: lcReceivedData.filter(lc => lc.status === 'Active').length,
    totalAmount: lcReceivedData.reduce((sum, lc) => sum + lc.amount, 0),
    totalUtilized: lcReceivedData.reduce((sum, lc) => sum + lc.utilized, 0),
    pendingShipments: lcReceivedData.filter(lc => lc.shipmentStatus === 'Pending').length,
    partialShipments: lcReceivedData.filter(lc => lc.shipmentStatus === 'Partial').length,
  };

  // Mock linked vouchers data
  const linkedVouchers: Record<string, any[]> = {
    'LC/IMP/2024/001': [
      {
        voucherNo: 'PAY/2024/1234',
        date: '2024-11-16',
        type: 'Payment',
        particular: 'Margin Money Payment',
        amount: 1043750,
        bank: 'HDFC Bank Ltd',
      },
      {
        voucherNo: 'PAY/2024/1567',
        date: '2024-11-20',
        type: 'Payment',
        particular: 'LC Processing Charges',
        amount: 15000,
        bank: 'HDFC Bank Ltd',
      },
    ],
    'LC/IMP/2024/002': [
      {
        voucherNo: 'PAY/2024/1111',
        date: '2024-10-21',
        type: 'Payment',
        particular: 'Margin Money Payment',
        amount: 1252500,
        bank: 'ICICI Bank Ltd',
      },
      {
        voucherNo: 'PAY/2024/1890',
        date: '2024-12-20',
        type: 'Payment',
        particular: 'Import Payment against LC',
        amount: 6262500,
        bank: 'ICICI Bank Ltd',
      },
    ],
    'LC/EXP/2024/REC/002': [
      {
        voucherNo: 'REC/2024/5678',
        date: '2024-12-16',
        type: 'Receipt',
        particular: 'LC Negotiation - Documents Payment',
        amount: 3757500,
        bank: 'ICICI Bank Ltd',
      },
    ],
    'LC/EXP/2024/REC/003': [
      {
        voucherNo: 'REC/2024/5234',
        date: '2024-11-06',
        type: 'Receipt',
        particular: 'LC Negotiation - Full Payment',
        amount: 2922500,
        bank: 'State Bank of India',
      },
    ],
  };

  const handleOpenLCForm = (type: 'issued' | 'received') => {
    setLcType(type);
    setShowLCForm(true);
  };

  const handleRecordPayment = (lc: any) => {
    setSelectedLC(lc);
    setVoucherType('payment');
    setShowVoucherDialog(true);
  };

  const handleRecordReceipt = (lc: any) => {
    setSelectedLC(lc);
    setVoucherType('receipt');
    setShowVoucherDialog(true);
  };

  const handleViewLinkedVouchers = (lc: any) => {
    setSelectedLC(lc);
    setShowLinkedVouchersDialog(true);
  };

  const handleCreateVoucher = (paymentType?: string) => {
    // Determine amount and particular based on payment type
    let amount = 0;
    let particular = '';
    
    if (voucherType === 'payment') {
      // Import LC payments
      if (paymentType?.includes('Margin')) {
        amount = selectedLC?.marginAmount || 0;
        particular = `Margin Money Payment for LC ${selectedLC?.lcNumber}`;
      } else if (paymentType?.includes('Charges')) {
        amount = selectedLC?.bankCharges || 15000;
        particular = `LC Processing Charges for LC ${selectedLC?.lcNumber}`;
      } else {
        // Import payment (full/partial)
        amount = selectedLC?.amount * exchangeRate || 0;
        particular = `Import Payment against LC ${selectedLC?.lcNumber} - ${selectedLC?.purpose}`;
      }
    } else {
      // Export LC receipts
      if (paymentType?.includes('Negotiation')) {
        amount = selectedLC?.amount * exchangeRate || 0;
        particular = `LC Negotiation Receipt for LC ${selectedLC?.lcNumber} - ${selectedLC?.purpose}`;
      } else {
        // Advance receipt
        amount = (selectedLC?.amount * exchangeRate * 0.3) || 0; // 30% advance
        particular = `Advance Receipt against LC ${selectedLC?.lcNumber} - ${selectedLC?.purpose}`;
      }
    }
    
    // Navigate to voucher entry with pre-filled data
    const voucherData = {
      lcNumber: selectedLC?.lcNumber,
      amount: amount,
      bank: voucherType === 'payment' ? selectedLC?.issuingBank : selectedLC?.advisingBank,
      particular: particular,
      beneficiary: voucherType === 'payment' ? selectedLC?.beneficiary : selectedLC?.buyer,
      currency: selectedLC?.currency,
      lcAmount: selectedLC?.amount,
    };
    
    // Store in sessionStorage for voucher form to read
    sessionStorage.setItem('lcVoucherData', JSON.stringify(voucherData));
    
    toast.success('Navigating to Voucher Entry', {
      description: 'LC details will be pre-filled',
    });
    
    setShowVoucherDialog(false);
    navigate('/vouchers/new');
  };

  const handleSubmitLC = (e: React.FormEvent) => {
    e.preventDefault();
    const message = lcType === 'issued' 
      ? 'Import LC issued successfully' 
      : 'Export LC received and recorded';
    toast.success(message, {
      description: 'LC details saved to system',
    });
    setShowLCForm(false);
  };

  const handleDownloadReport = (reportName: string, details: string) => {
    console.log('Downloading report:', reportName);
    toast.success(`Generating ${reportName}`, {
      description: details,
    });

    const content = `${reportName}\n${'='.repeat(60)}\n\n${details}\n\nGenerated on: ${new Date().toLocaleString()}\n\n© SmartKhata LC Management Module`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportName.replace(/\s+/g, '_')}_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleViewDetails = (lcNumber: string, details: string) => {
    console.log('Viewing LC:', lcNumber);
    toast.info(`LC Details: ${lcNumber}`, {
      description: details,
    });
  };

  const exchangeRate = 83.50; // USD to INR

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            LC Management
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage Letters of Credit - Issued (Import) & Received (Export)
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleDownloadReport('Complete LC Report', 'All issued and received LCs with details')}>
            <Download className="h-4 w-4 mr-2" />
            Export All
          </Button>
          <Button onClick={() => handleOpenLCForm('issued')}>
            <Plus className="h-4 w-4 mr-2" />
            Issue LC
          </Button>
          <Button onClick={() => handleOpenLCForm('received')}>
            <Plus className="h-4 w-4 mr-2" />
            Receive LC
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="issued">LC Issued (Import)</TabsTrigger>
          <TabsTrigger value="received">LC Received (Export)</TabsTrigger>
          <TabsTrigger value="reports">Reports & Analytics</TabsTrigger>
        </TabsList>

        {/* LC Issued Tab */}
        <TabsContent value="issued" className="space-y-4">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-4 border-2 bg-blue-50 border-blue-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total LCs Issued</p>
                  <p className="text-2xl font-bold text-blue-700">{issuedSummary.totalLCs}</p>
                  <p className="text-xs text-blue-600 mt-1">{issuedSummary.activeLCs} active</p>
                </div>
                <CreditCard className="h-8 w-8 text-blue-600" />
              </div>
            </Card>

            <Card className="p-4 border-2 bg-green-50 border-green-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total LC Amount</p>
                  <p className="text-2xl font-bold text-green-700">USD {issuedSummary.totalAmount.toLocaleString()}</p>
                  <p className="text-xs text-green-600 mt-1">₹{(issuedSummary.totalAmount * exchangeRate / 100000).toFixed(2)}L</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </Card>

            <Card className="p-4 border-2 bg-orange-50 border-orange-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Margin Blocked</p>
                  <p className="text-2xl font-bold text-orange-700">₹{(issuedSummary.totalMargin / 100000).toFixed(2)}L</p>
                  <p className="text-xs text-orange-600 mt-1">Avg: {((issuedSummary.totalMargin / (issuedSummary.totalAmount * exchangeRate)) * 100).toFixed(1)}%</p>
                </div>
                <Shield className="h-8 w-8 text-orange-600" />
              </div>
            </Card>

            <Card className="p-4 border-2 bg-red-50 border-red-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Expiring Soon</p>
                  <p className="text-2xl font-bold text-red-700">{issuedSummary.expiringIn30Days}</p>
                  <p className="text-xs text-red-600 mt-1">Within 30 days</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </Card>
          </div>

          {/* LC Issued Table */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Import LCs (Issued)</h2>
                <p className="text-sm text-muted-foreground">Letters of Credit issued for imports</p>
              </div>
              <Button variant="outline" onClick={() => handleDownloadReport('LC Issued Register', `Total LCs: ${issuedSummary.totalLCs}\nActive: ${issuedSummary.activeLCs}\nTotal Amount: USD ${issuedSummary.totalAmount.toLocaleString()}`)}>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3">LC Number</th>
                    <th className="text-left p-3">Beneficiary</th>
                    <th className="text-left p-3">Bank</th>
                    <th className="text-left p-3">Amount</th>
                    <th className="text-left p-3">Utilized</th>
                    <th className="text-left p-3">Margin</th>
                    <th className="text-left p-3">Expiry Date</th>
                    <th className="text-left p-3">Status</th>
                    <th className="text-left p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {lcIssuedData.map((lc) => (
                    <tr key={lc.id} className="border-b hover:bg-muted/50">
                      <td className="p-3 font-mono text-sm font-semibold">{lc.lcNumber}</td>
                      <td className="p-3 text-sm">{lc.beneficiary}</td>
                      <td className="p-3 text-sm">{lc.issuingBank}</td>
                      <td className="p-3 text-sm font-semibold">{lc.currency} {lc.amount.toLocaleString()}</td>
                      <td className="p-3 text-sm">
                        <div className="flex items-center gap-2">
                          <span>{lc.currency} {lc.utilized.toLocaleString()}</span>
                          <span className="text-xs text-muted-foreground">
                            ({((lc.utilized / lc.amount) * 100).toFixed(0)}%)
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-sm">
                        <div>
                          <div className="font-semibold">{lc.margin}%</div>
                          <div className="text-xs text-muted-foreground">₹{(lc.marginAmount / 1000).toFixed(0)}K</div>
                        </div>
                      </td>
                      <td className="p-3 text-sm">
                        {new Date(lc.expiryDate).toLocaleDateString('en-IN')}
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          lc.status === 'Active' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {lc.status === 'Active' ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                          {lc.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewDetails(lc.lcNumber, `Beneficiary: ${lc.beneficiary}\nAmount: ${lc.currency} ${lc.amount.toLocaleString()}\nBank: ${lc.issuingBank}`)}
                            title="View Details"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleRecordPayment(lc)}
                            className="bg-orange-50 hover:bg-orange-100 border-orange-200"
                            title="Record Payment"
                          >
                            <ArrowUpCircle className="h-4 w-4 text-orange-600" />
                          </Button>
                          {linkedVouchers[lc.lcNumber] && (
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleViewLinkedVouchers(lc)}
                              className="bg-blue-50 hover:bg-blue-100 border-blue-200"
                              title="View Voucher History"
                            >
                              <History className="h-4 w-4 text-blue-600" />
                            </Button>
                          )}
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDownloadReport(`LC_${lc.lcNumber}`, `Beneficiary: ${lc.beneficiary}\nAmount: ${lc.currency} ${lc.amount}\nMargin: ${lc.margin}%\nBank Charges: ₹${lc.bankCharges}`)}
                            title="Download Report"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        {/* LC Received Tab */}
        <TabsContent value="received" className="space-y-4">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-4 border-2 bg-purple-50 border-purple-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total LCs Received</p>
                  <p className="text-2xl font-bold text-purple-700">{receivedSummary.totalLCs}</p>
                  <p className="text-xs text-purple-600 mt-1">{receivedSummary.activeLCs} active</p>
                </div>
                <CreditCard className="h-8 w-8 text-purple-600" />
              </div>
            </Card>

            <Card className="p-4 border-2 bg-cyan-50 border-cyan-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total LC Value</p>
                  <p className="text-2xl font-bold text-cyan-700">USD {receivedSummary.totalAmount.toLocaleString()}</p>
                  <p className="text-xs text-cyan-600 mt-1">₹{(receivedSummary.totalAmount * exchangeRate / 100000).toFixed(2)}L</p>
                </div>
                <DollarSign className="h-8 w-8 text-cyan-600" />
              </div>
            </Card>

            <Card className="p-4 border-2 bg-yellow-50 border-yellow-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Shipments</p>
                  <p className="text-2xl font-bold text-yellow-700">{receivedSummary.pendingShipments}</p>
                  <p className="text-xs text-yellow-600 mt-1">Awaiting dispatch</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
            </Card>

            <Card className="p-4 border-2 bg-teal-50 border-teal-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Partial Shipments</p>
                  <p className="text-2xl font-bold text-teal-700">{receivedSummary.partialShipments}</p>
                  <p className="text-xs text-teal-600 mt-1">In progress</p>
                </div>
                <TrendingUp className="h-8 w-8 text-teal-600" />
              </div>
            </Card>
          </div>

          {/* LC Received Table */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Export LCs (Received)</h2>
                <p className="text-sm text-muted-foreground">Letters of Credit received for exports</p>
              </div>
              <Button variant="outline" onClick={() => handleDownloadReport('LC Received Register', `Total LCs: ${receivedSummary.totalLCs}\nActive: ${receivedSummary.activeLCs}\nTotal Value: USD ${receivedSummary.totalAmount.toLocaleString()}`)}>
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3">LC Number</th>
                    <th className="text-left p-3">Buyer</th>
                    <th className="text-left p-3">Advising Bank</th>
                    <th className="text-left p-3">Amount</th>
                    <th className="text-left p-3">Utilized</th>
                    <th className="text-left p-3">Shipment Status</th>
                    <th className="text-left p-3">Expiry Date</th>
                    <th className="text-left p-3">Status</th>
                    <th className="text-left p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {lcReceivedData.map((lc) => (
                    <tr key={lc.id} className="border-b hover:bg-muted/50">
                      <td className="p-3 font-mono text-sm font-semibold">{lc.lcNumber}</td>
                      <td className="p-3 text-sm">{lc.buyer}</td>
                      <td className="p-3 text-sm">{lc.advisingBank}</td>
                      <td className="p-3 text-sm font-semibold">{lc.currency} {lc.amount.toLocaleString()}</td>
                      <td className="p-3 text-sm">
                        <div className="flex items-center gap-2">
                          <span>{lc.currency} {lc.utilized.toLocaleString()}</span>
                          <span className="text-xs text-muted-foreground">
                            ({((lc.utilized / lc.amount) * 100).toFixed(0)}%)
                          </span>
                        </div>
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          lc.shipmentStatus === 'Completed' 
                            ? 'bg-green-100 text-green-700'
                            : lc.shipmentStatus === 'Shipped'
                            ? 'bg-blue-100 text-blue-700'
                            : lc.shipmentStatus === 'Partial'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {lc.shipmentStatus}
                        </span>
                      </td>
                      <td className="p-3 text-sm">
                        {new Date(lc.expiryDate).toLocaleDateString('en-IN')}
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          lc.status === 'Active' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {lc.status === 'Active' ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                          {lc.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewDetails(lc.lcNumber, `Buyer: ${lc.buyer}\nAmount: ${lc.currency} ${lc.amount.toLocaleString()}\nBank: ${lc.advisingBank}\nShipment: ${lc.shipmentStatus}`)}
                            title="View Details"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleRecordReceipt(lc)}
                            className="bg-green-50 hover:bg-green-100 border-green-200"
                            title="Record Receipt"
                          >
                            <ArrowDownCircle className="h-4 w-4 text-green-600" />
                          </Button>
                          {linkedVouchers[lc.lcNumber] && (
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleViewLinkedVouchers(lc)}
                              className="bg-blue-50 hover:bg-blue-100 border-blue-200"
                              title="View Voucher History"
                            >
                              <History className="h-4 w-4 text-blue-600" />
                            </Button>
                          )}
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDownloadReport(`LC_${lc.lcNumber}`, `Buyer: ${lc.buyer}\nAmount: ${lc.currency} ${lc.amount}\nShipment Status: ${lc.shipmentStatus}\nDocuments: ${lc.documents}`)}
                            title="Download Report"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* LC Outstanding Report */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">LC Outstanding Report</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    All active LCs with outstanding amounts and expiry tracking
                  </p>
                  <div className="bg-muted/50 p-3 rounded mb-3 text-sm">
                    <div className="flex justify-between mb-1">
                      <span>Total Outstanding LCs:</span>
                      <span className="font-semibold">{issuedSummary.activeLCs + receivedSummary.activeLCs}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Outstanding Value:</span>
                      <span className="font-semibold">USD {(issuedSummary.totalAmount + receivedSummary.totalAmount).toLocaleString()}</span>
                    </div>
                  </div>
                  <Button 
                    className="w-full"
                    onClick={() => handleDownloadReport('LC Outstanding Report', `Active Import LCs: ${issuedSummary.activeLCs}\nActive Export LCs: ${receivedSummary.activeLCs}\nTotal Outstanding: USD ${(issuedSummary.totalAmount + receivedSummary.totalAmount).toLocaleString()}`)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
                  </Button>
                </div>
              </div>
            </Card>

            {/* LC Utilization Report */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">LC Utilization Report</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    LC-wise utilization percentage and available balance
                  </p>
                  <div className="bg-muted/50 p-3 rounded mb-3 text-sm">
                    <div className="flex justify-between mb-1">
                      <span>Total Utilized (Import):</span>
                      <span className="font-semibold">USD {issuedSummary.totalUtilized.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Utilization Rate:</span>
                      <span className="font-semibold">{((issuedSummary.totalUtilized / issuedSummary.totalAmount) * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                  <Button 
                    className="w-full"
                    onClick={() => handleDownloadReport('LC Utilization Report', `Total LC Amount: USD ${issuedSummary.totalAmount.toLocaleString()}\nUtilized: USD ${issuedSummary.totalUtilized.toLocaleString()}\nAvailable: USD ${(issuedSummary.totalAmount - issuedSummary.totalUtilized).toLocaleString()}`)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
                  </Button>
                </div>
              </div>
            </Card>

            {/* LC Expiry Report */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-red-100 rounded-lg">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">LC Expiry Report</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    LCs expiring in next 30/60/90 days with alerts
                  </p>
                  <div className="bg-muted/50 p-3 rounded mb-3 text-sm">
                    <div className="flex justify-between mb-1">
                      <span>Expiring in 30 days:</span>
                      <span className="font-semibold text-red-600">{issuedSummary.expiringIn30Days}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Action Required:</span>
                      <span className="font-semibold text-orange-600">High Priority</span>
                    </div>
                  </div>
                  <Button 
                    className="w-full"
                    variant="destructive"
                    onClick={() => handleDownloadReport('LC Expiry Report', `Expiring in 30 days: ${issuedSummary.expiringIn30Days} LCs\nTotal value at risk: Review required\nAction: Contact banks for extension or utilize immediately`)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
                  </Button>
                </div>
              </div>
            </Card>

            {/* LC Margin & Blocking Summary */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-100 rounded-lg">
                  <Shield className="h-6 w-6 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">Margin & Blocking Summary</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Total margin money blocked with banks for LCs
                  </p>
                  <div className="bg-muted/50 p-3 rounded mb-3 text-sm">
                    <div className="flex justify-between mb-1">
                      <span>Total Margin Blocked:</span>
                      <span className="font-semibold">₹{(issuedSummary.totalMargin / 100000).toFixed(2)}L</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Average Margin Rate:</span>
                      <span className="font-semibold">{((issuedSummary.totalMargin / (issuedSummary.totalAmount * exchangeRate)) * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                  <Button 
                    className="w-full"
                    onClick={() => handleDownloadReport('LC Margin Summary', `Total Margin Blocked: ₹${(issuedSummary.totalMargin / 100000).toFixed(2)} Lakhs\nNumber of LCs: ${issuedSummary.totalLCs}\nAverage Rate: ${((issuedSummary.totalMargin / (issuedSummary.totalAmount * exchangeRate)) * 100).toFixed(1)}%`)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
                  </Button>
                </div>
              </div>
            </Card>

            {/* Bank Charges Report */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Building2 className="h-6 w-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">Bank Charges Report</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    LC processing charges, commission, and other bank fees
                  </p>
                  <div className="bg-muted/50 p-3 rounded mb-3 text-sm">
                    <div className="flex justify-between mb-1">
                      <span>Total Bank Charges:</span>
                      <span className="font-semibold">₹{(issuedSummary.totalCharges / 1000).toFixed(0)}K</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Average per LC:</span>
                      <span className="font-semibold">₹{(issuedSummary.totalCharges / issuedSummary.totalLCs / 1000).toFixed(1)}K</span>
                    </div>
                  </div>
                  <Button 
                    className="w-full"
                    onClick={() => handleDownloadReport('Bank Charges Report', `Total Charges: ₹${issuedSummary.totalCharges.toLocaleString()}\nNumber of LCs: ${issuedSummary.totalLCs}\nBreakup: Processing fees, Commission, SWIFT charges, Amendment charges`)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
                  </Button>
                </div>
              </div>
            </Card>

            {/* LC-wise Landed Cost Impact */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyan-100 rounded-lg">
                  <BarChart3 className="h-6 w-6 text-cyan-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">LC-wise Landed Cost Impact</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Total import cost including LC charges, customs, freight
                  </p>
                  <div className="bg-muted/50 p-3 rounded mb-3 text-sm">
                    <div className="flex justify-between mb-1">
                      <span>LC Charges Impact:</span>
                      <span className="font-semibold">{((issuedSummary.totalCharges / (issuedSummary.totalAmount * exchangeRate)) * 100).toFixed(2)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Additional Cost:</span>
                      <span className="font-semibold">₹{((issuedSummary.totalCharges + issuedSummary.totalMargin) / 100000).toFixed(2)}L</span>
                    </div>
                  </div>
                  <Button 
                    className="w-full"
                    onClick={() => handleDownloadReport('LC Landed Cost Report', `LC Amount: ₹${((issuedSummary.totalAmount * exchangeRate) / 100000).toFixed(2)}L\nBank Charges: ₹${(issuedSummary.totalCharges / 1000).toFixed(0)}K\nMargin Cost: ₹${(issuedSummary.totalMargin / 100000).toFixed(2)}L\nTotal Impact on Landed Cost`)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* LC Form Dialog */}
      <Dialog open={showLCForm} onOpenChange={setShowLCForm}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {lcType === 'issued' ? 'Issue Import LC' : 'Record Export LC Received'}
            </DialogTitle>
            <DialogDescription>
              {lcType === 'issued' 
                ? 'Issue Letter of Credit for import of goods'
                : 'Record Letter of Credit received from foreign buyer'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitLC} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>LC Number *</Label>
                <Input required placeholder={lcType === 'issued' ? 'LC/IMP/2024/XXX' : 'LC/EXP/2024/REC/XXX'} />
              </div>
              <div>
                <Label>{lcType === 'issued' ? 'Issue Date' : 'Receive Date'} *</Label>
                <Input type="date" required />
              </div>
              <div>
                <Label>Expiry Date *</Label>
                <Input type="date" required />
              </div>
              <div>
                <Label>Latest Shipment Date *</Label>
                <Input type="date" required />
              </div>
              <div>
                <Label>{lcType === 'issued' ? 'Beneficiary (Supplier)' : 'Applicant (Buyer)'} *</Label>
                <Input required placeholder={lcType === 'issued' ? 'Foreign supplier name' : 'Foreign buyer name'} />
              </div>
              <div>
                <Label>{lcType === 'issued' ? 'Issuing Bank' : 'Advising Bank'} *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select bank" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hdfc">HDFC Bank Ltd</SelectItem>
                    <SelectItem value="icici">ICICI Bank Ltd</SelectItem>
                    <SelectItem value="sbi">State Bank of India</SelectItem>
                    <SelectItem value="axis">Axis Bank Ltd</SelectItem>
                    <SelectItem value="kotak">Kotak Mahindra Bank</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Amount *</Label>
                <Input type="number" required placeholder="50000" />
              </div>
              <div>
                <Label>Currency *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usd">USD</SelectItem>
                    <SelectItem value="eur">EUR</SelectItem>
                    <SelectItem value="gbp">GBP</SelectItem>
                    <SelectItem value="jpy">JPY</SelectItem>
                    <SelectItem value="cny">CNY</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {lcType === 'issued' && (
                <>
                  <div>
                    <Label>Margin Required (%) *</Label>
                    <Input type="number" required placeholder="25" step="0.1" />
                  </div>
                  <div>
                    <Label>Margin Amount (INR)</Label>
                    <Input type="number" placeholder="Auto-calculated" readOnly />
                  </div>
                </>
              )}
              <div>
                <Label>Port of {lcType === 'issued' ? 'Import' : 'Export'} *</Label>
                <Input required placeholder="INNSA1 - Nhava Sheva" />
              </div>
              <div>
                <Label>Country *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usa">United States</SelectItem>
                    <SelectItem value="uk">United Kingdom</SelectItem>
                    <SelectItem value="germany">Germany</SelectItem>
                    <SelectItem value="china">China</SelectItem>
                    <SelectItem value="uae">UAE</SelectItem>
                    <SelectItem value="singapore">Singapore</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Purpose / Goods Description *</Label>
              <Textarea required placeholder={lcType === 'issued' ? 'Import of raw materials, machinery, etc.' : 'Export of textiles, garments, etc.'} rows={3} />
            </div>
            <div>
              <Label>Terms & Conditions</Label>
              <Textarea placeholder="Payment terms, partial shipments, transshipment, etc." rows={2} />
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setShowLCForm(false)}>Cancel</Button>
              <Button type="submit">{lcType === 'issued' ? 'Issue LC' : 'Record LC'}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Voucher Integration Dialog */}
      <Dialog open={showVoucherDialog} onOpenChange={setShowVoucherDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {voucherType === 'payment' ? (
                <>
                  <ArrowUpCircle className="h-5 w-5 text-orange-600" />
                  Record Payment Voucher
                </>
              ) : (
                <>
                  <ArrowDownCircle className="h-5 w-5 text-green-600" />
                  Record Receipt Voucher
                </>
              )}
            </DialogTitle>
            <DialogDescription>
              Create a {voucherType} voucher entry linked to this LC
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="bg-muted/50 p-4 rounded-lg space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">LC Number:</span>
                <span className="font-semibold font-mono">{selectedLC?.lcNumber}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{voucherType === 'payment' ? 'Beneficiary:' : 'Buyer:'}</span>
                <span className="font-semibold">{voucherType === 'payment' ? selectedLC?.beneficiary : selectedLC?.buyer}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Bank:</span>
                <span className="font-semibold">{voucherType === 'payment' ? selectedLC?.issuingBank : selectedLC?.advisingBank}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">LC Amount:</span>
                <span className="font-semibold">{selectedLC?.currency} {selectedLC?.amount?.toLocaleString()}</span>
              </div>
              {voucherType === 'payment' && selectedLC?.marginAmount && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Margin Amount:</span>
                  <span className="font-semibold">₹{selectedLC.marginAmount.toLocaleString()}</span>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Select Payment Type:</h4>
              <div className="grid grid-cols-1 gap-2">
                {voucherType === 'payment' ? (
                  <>
                    <Button 
                      variant="outline" 
                      className="justify-start h-auto py-3"
                      onClick={() => handleCreateVoucher('Margin Money Payment')}
                    >
                      <div className="text-left">
                        <div className="font-semibold">Margin Money Payment</div>
                        <div className="text-xs text-muted-foreground">
                          Pay margin to bank for LC issuance (₹{selectedLC?.marginAmount?.toLocaleString()})
                        </div>
                      </div>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="justify-start h-auto py-3"
                      onClick={() => handleCreateVoucher('LC Processing Charges')}
                    >
                      <div className="text-left">
                        <div className="font-semibold">LC Processing Charges</div>
                        <div className="text-xs text-muted-foreground">
                          Bank charges, commission, SWIFT fees (₹{selectedLC?.bankCharges?.toLocaleString()})
                        </div>
                      </div>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="justify-start h-auto py-3"
                      onClick={() => handleCreateVoucher('Import Payment')}
                    >
                      <div className="text-left">
                        <div className="font-semibold">Import Payment (Full/Partial)</div>
                        <div className="text-xs text-muted-foreground">
                          Payment against goods received (₹{((selectedLC?.amount || 0) * exchangeRate).toLocaleString()})
                        </div>
                      </div>
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      variant="outline" 
                      className="justify-start h-auto py-3"
                      onClick={() => handleCreateVoucher('LC Negotiation Receipt')}
                    >
                      <div className="text-left">
                        <div className="font-semibold">LC Negotiation Receipt</div>
                        <div className="text-xs text-muted-foreground">
                          Payment received after document negotiation (₹{((selectedLC?.amount || 0) * exchangeRate).toLocaleString()})
                        </div>
                      </div>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="justify-start h-auto py-3"
                      onClick={() => handleCreateVoucher('Advance Receipt')}
                    >
                      <div className="text-left">
                        <div className="font-semibold">Advance Receipt</div>
                        <div className="text-xs text-muted-foreground">
                          Advance payment against LC (₹{(((selectedLC?.amount || 0) * exchangeRate * 0.3)).toLocaleString()})
                        </div>
                      </div>
                    </Button>
                  </>
                )}
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-4 border-t">
              <Button variant="outline" onClick={() => setShowVoucherDialog(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Linked Vouchers History Dialog */}
      <Dialog open={showLinkedVouchersDialog} onOpenChange={setShowLinkedVouchersDialog}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <LinkIcon className="h-5 w-5 text-blue-600" />
              Linked Vouchers History
            </DialogTitle>
            <DialogDescription>
              All payment and receipt vouchers linked to {selectedLC?.lcNumber}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* LC Summary */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border border-blue-200">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">LC Number</p>
                  <p className="font-mono font-semibold">{selectedLC?.lcNumber}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{selectedLC?.beneficiary ? 'Beneficiary' : 'Buyer'}</p>
                  <p className="font-semibold">{selectedLC?.beneficiary || selectedLC?.buyer}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">LC Amount</p>
                  <p className="font-semibold">{selectedLC?.currency} {selectedLC?.amount?.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Bank</p>
                  <p className="font-semibold">{selectedLC?.issuingBank || selectedLC?.advisingBank}</p>
                </div>
              </div>
            </div>

            {/* Vouchers Table */}
            <div className="border rounded-lg overflow-hidden">
              <div className="bg-muted px-4 py-2 border-b">
                <h4 className="font-semibold">Transaction History</h4>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="text-left p-3 text-sm">Voucher No</th>
                      <th className="text-left p-3 text-sm">Date</th>
                      <th className="text-left p-3 text-sm">Type</th>
                      <th className="text-left p-3 text-sm">Particular</th>
                      <th className="text-right p-3 text-sm">Amount (₹)</th>
                      <th className="text-left p-3 text-sm">Bank</th>
                      <th className="text-left p-3 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedLC && linkedVouchers[selectedLC.lcNumber]?.map((voucher, index) => (
                      <tr key={index} className="border-b hover:bg-muted/30">
                        <td className="p-3">
                          <span className="font-mono text-sm font-semibold text-blue-600">
                            {voucher.voucherNo}
                          </span>
                        </td>
                        <td className="p-3 text-sm">
                          {new Date(voucher.date).toLocaleDateString('en-IN')}
                        </td>
                        <td className="p-3">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                            voucher.type === 'Payment' 
                              ? 'bg-orange-100 text-orange-700' 
                              : 'bg-green-100 text-green-700'
                          }`}>
                            {voucher.type === 'Payment' ? (
                              <ArrowUpCircle className="h-3 w-3" />
                            ) : (
                              <ArrowDownCircle className="h-3 w-3" />
                            )}
                            {voucher.type}
                          </span>
                        </td>
                        <td className="p-3 text-sm">{voucher.particular}</td>
                        <td className="p-3 text-sm text-right font-semibold">
                          ₹{voucher.amount.toLocaleString()}
                        </td>
                        <td className="p-3 text-sm">{voucher.bank}</td>
                        <td className="p-3">
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => {
                                toast.info('Opening Voucher', {
                                  description: `Voucher ${voucher.voucherNo}`,
                                });
                                navigate(`/vouchers/${voucher.voucherNo}`);
                              }}
                              title="View Voucher"
                            >
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleDownloadReport(`Voucher_${voucher.voucherNo}`, `Type: ${voucher.type}\nParticular: ${voucher.particular}\nAmount: ₹${voucher.amount}\nBank: ${voucher.bank}\nDate: ${voucher.date}`)}
                              title="Download"
                            >
                              <Download className="h-3 w-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-muted/30 border-t-2">
                    <tr>
                      <td colSpan={4} className="p-3 text-right font-semibold">Total:</td>
                      <td className="p-3 text-right font-bold">
                        ₹{selectedLC && linkedVouchers[selectedLC.lcNumber]?.reduce((sum, v) => sum + v.amount, 0).toLocaleString()}
                      </td>
                      <td colSpan={2}></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="p-4 bg-orange-50 border-orange-200">
                <div className="flex items-center gap-2 mb-1">
                  <ArrowUpCircle className="h-4 w-4 text-orange-600" />
                  <span className="text-xs text-muted-foreground">Total Payments</span>
                </div>
                <p className="text-xl font-bold text-orange-700">
                  ₹{selectedLC && linkedVouchers[selectedLC.lcNumber]
                    ?.filter(v => v.type === 'Payment')
                    .reduce((sum, v) => sum + v.amount, 0)
                    .toLocaleString()}
                </p>
              </Card>

              <Card className="p-4 bg-green-50 border-green-200">
                <div className="flex items-center gap-2 mb-1">
                  <ArrowDownCircle className="h-4 w-4 text-green-600" />
                  <span className="text-xs text-muted-foreground">Total Receipts</span>
                </div>
                <p className="text-xl font-bold text-green-700">
                  ₹{selectedLC && linkedVouchers[selectedLC.lcNumber]
                    ?.filter(v => v.type === 'Receipt')
                    .reduce((sum, v) => sum + v.amount, 0)
                    .toLocaleString()}
                </p>
              </Card>

              <Card className="p-4 bg-blue-50 border-blue-200">
                <div className="flex items-center gap-2 mb-1">
                  <Receipt className="h-4 w-4 text-blue-600" />
                  <span className="text-xs text-muted-foreground">Total Vouchers</span>
                </div>
                <p className="text-xl font-bold text-blue-700">
                  {selectedLC && linkedVouchers[selectedLC.lcNumber]?.length || 0}
                </p>
              </Card>
            </div>

            <div className="flex gap-2 justify-end pt-4 border-t">
              <Button variant="outline" onClick={() => setShowLinkedVouchersDialog(false)}>
                Close
              </Button>
              <Button onClick={() => {
                setShowLinkedVouchersDialog(false);
                voucherType === 'payment' ? handleRecordPayment(selectedLC) : handleRecordReceipt(selectedLC);
              }}>
                <Plus className="h-4 w-4 mr-2" />
                Add New Voucher
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
