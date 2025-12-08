import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import {
  Building2,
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
  TrendingUp,
  TrendingDown,
  DollarSign,
  PieChart,
  BarChart3,
  Shield,
  AlertTriangle,
  Package,
  Layers,
  Receipt,
  Calculator,
  FileSpreadsheet,
  Target,
  Activity,
  Percent,
  IndianRupee,
  BookOpen,
  FolderOpen,
  Send,
  History,
} from 'lucide-react';
import { toast } from 'sonner';

export function BankLimitCompliance() {
  const [activeTab, setActiveTab] = useState('stock-dp');
  const [showStockStatementForm, setShowStockStatementForm] = useState(false);
  const [showCMAForm, setShowCMAForm] = useState(false);
  const [showComplianceForm, setShowComplianceForm] = useState(false);
  const [showLimitUtilizationForm, setShowLimitUtilizationForm] = useState(false);
  const [showDocumentPackageDialog, setShowDocumentPackageDialog] = useState(false);

  // Stock Statement Form State
  const [stockFormData, setStockFormData] = useState({
    rawMaterial: 0,
    finishedGoods: 0,
    wip: 0,
    totalStock: 0,
    totalDebtors: 0,
    eligibleDebtors: 0,
  });

  // Mock data for Stock Statements
  const stockStatements = [
    {
      id: 1,
      statementDate: '2024-11-30',
      submissionDate: '2024-12-05',
      bank: 'HDFC Bank Ltd',
      facility: 'Cash Credit',
      limitAmount: 50000000,
      stockValue: 45000000,
      debtorsValue: 30000000,
      dpValue: 75000000,
      drawingPower: 60000000,
      utilized: 48000000,
      available: 12000000,
      status: 'Submitted',
      submittedBy: 'Rahul Kumar',
    },
    {
      id: 2,
      statementDate: '2024-10-31',
      submissionDate: '2024-11-05',
      bank: 'ICICI Bank Ltd',
      facility: 'Overdraft',
      limitAmount: 30000000,
      stockValue: 28000000,
      debtorsValue: 20000000,
      dpValue: 38400000,
      drawingPower: 30000000,
      utilized: 25000000,
      available: 5000000,
      status: 'Approved',
      submittedBy: 'Priya Sharma',
    },
    {
      id: 3,
      statementDate: '2024-12-31',
      submissionDate: '2025-01-05',
      bank: 'State Bank of India',
      facility: 'Cash Credit',
      limitAmount: 75000000,
      stockValue: 70000000,
      debtorsValue: 45000000,
      dpValue: 92000000,
      drawingPower: 73600000,
      utilized: 72000000,
      available: 3000000,
      status: 'Pending',
      submittedBy: 'Amit Patel',
    },
  ];

  // Mock data for CMA Data
  const cmaDataRecords = [
    {
      id: 1,
      preparedDate: '2024-03-15',
      period: 'FY 2023-24',
      bank: 'HDFC Bank Ltd',
      projectionYears: 3,
      turnover: 500000000,
      projectedGrowth: 15,
      workingCapitalGap: 125000000,
      requiredLimit: 100000000,
      status: 'Approved',
      preparedBy: 'CA Suresh Gupta',
    },
    {
      id: 2,
      preparedDate: '2024-09-20',
      period: 'FY 2024-25',
      bank: 'ICICI Bank Ltd',
      projectionYears: 5,
      turnover: 750000000,
      projectedGrowth: 20,
      workingCapitalGap: 187500000,
      requiredLimit: 150000000,
      status: 'Under Review',
      preparedBy: 'CA Meera Shah',
    },
  ];

  // Mock data for Monthly Compliance
  const monthlyCompliance = [
    {
      id: 1,
      month: 'November 2024',
      bank: 'HDFC Bank Ltd',
      stockStatement: 'Submitted',
      dpStatement: 'Submitted',
      utilizationCertificate: 'Submitted',
      auditReport: 'Pending',
      gstReturns: 'Submitted',
      insuranceCertificate: 'Valid',
      complianceScore: 95,
      status: 'Compliant',
    },
    {
      id: 2,
      month: 'December 2024',
      bank: 'ICICI Bank Ltd',
      stockStatement: 'Submitted',
      dpStatement: 'Submitted',
      utilizationCertificate: 'Submitted',
      auditReport: 'Submitted',
      gstReturns: 'Submitted',
      insuranceCertificate: 'Valid',
      complianceScore: 100,
      status: 'Compliant',
    },
    {
      id: 3,
      month: 'December 2024',
      bank: 'State Bank of India',
      stockStatement: 'Pending',
      dpStatement: 'Pending',
      utilizationCertificate: 'Pending',
      auditReport: 'Pending',
      gstReturns: 'Submitted',
      insuranceCertificate: 'Expiring Soon',
      complianceScore: 45,
      status: 'Non-Compliant',
    },
  ];

  // Mock data for CC/OD Utilization
  const limitUtilization = [
    {
      id: 1,
      date: '2024-12-03',
      bank: 'HDFC Bank Ltd',
      facilityType: 'Cash Credit',
      sanctionedLimit: 50000000,
      drawingPower: 60000000,
      outstanding: 48000000,
      utilizationPercent: 96,
      availableLimit: 2000000,
      interestRate: 9.5,
      daysOverdrawn: 0,
      status: 'Normal',
    },
    {
      id: 2,
      date: '2024-12-03',
      bank: 'ICICI Bank Ltd',
      facilityType: 'Overdraft',
      sanctionedLimit: 30000000,
      drawingPower: 30000000,
      outstanding: 32000000,
      utilizationPercent: 107,
      availableLimit: -2000000,
      interestRate: 10.5,
      daysOverdrawn: 5,
      status: 'Overdrawn',
    },
    {
      id: 3,
      date: '2024-12-03',
      bank: 'State Bank of India',
      facilityType: 'Cash Credit',
      sanctionedLimit: 75000000,
      drawingPower: 73600000,
      outstanding: 72000000,
      utilizationPercent: 96,
      availableLimit: 3000000,
      interestRate: 9.25,
      daysOverdrawn: 0,
      status: 'Normal',
    },
  ];

  // Mock data for Financial Ratios
  const financialRatios = {
    currentRatio: 1.85,
    quickRatio: 1.20,
    debtEquityRatio: 1.5,
    interestCoverageRatio: 4.2,
    dscr: 1.8,
    tocTNW: 3.5,
    workingCapitalTurnover: 6.2,
    inventoryTurnover: 8.5,
    debtorTurnover: 10.2,
    operatingProfitMargin: 12.5,
    netProfitMargin: 8.3,
    roa: 11.5,
    roe: 18.7,
  };

  // Calculate Drawing Power
  const stockAt75 = stockFormData.totalStock * 0.75;
  const debtorsAt80 = stockFormData.eligibleDebtors * 0.80;
  const totalDrawingPower = stockAt75 + debtorsAt80;

  // Update total stock when individual components change
  const updateStockTotal = () => {
    const total = stockFormData.rawMaterial + stockFormData.finishedGoods + stockFormData.wip;
    setStockFormData(prev => ({ ...prev, totalStock: total }));
  };

  const handleStockInputChange = (field: string, value: string) => {
    const numValue = parseFloat(value) || 0;
    setStockFormData(prev => {
      const updated = { ...prev, [field]: numValue };
      // Auto-calculate total stock if component changed
      if (field === 'rawMaterial' || field === 'finishedGoods' || field === 'wip') {
        updated.totalStock = updated.rawMaterial + updated.finishedGoods + updated.wip;
      }
      return updated;
    });
  };

  const handleSubmitStockStatement = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Stock Statement Submitted', {
      description: `Drawing Power: ₹${(totalDrawingPower / 10000000).toFixed(2)} Cr`,
    });
    setShowStockStatementForm(false);
    // Reset form
    setStockFormData({
      rawMaterial: 0,
      finishedGoods: 0,
      wip: 0,
      totalStock: 0,
      totalDebtors: 0,
      eligibleDebtors: 0,
    });
  };

  const handleSubmitCMA = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('CMA Data Prepared', {
      description: 'Credit Monitoring Arrangement data compiled',
    });
    setShowCMAForm(false);
  };

  const handleSubmitCompliance = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Compliance Documents Submitted', {
      description: 'Monthly compliance package submitted',
    });
    setShowComplianceForm(false);
  };

  const handleSubmitLimitUtilization = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Limit Utilization Recorded', {
      description: 'CC/OD utilization updated',
    });
    setShowLimitUtilizationForm(false);
  };

  const handleDownloadReport = (reportName: string, details: string) => {
    toast.info('Downloading Report', {
      description: `${reportName} - ${details}`,
    });
  };

  const handleViewDetails = (title: string, details: string) => {
    toast.info(title, {
      description: details,
    });
  };

  const handleCreateDocumentPackage = () => {
    toast.success('Document Package Created', {
      description: 'All documents compiled for bank submission',
    });
    setShowDocumentPackageDialog(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Bank Limit & Stock Compliance
          </h1>
          <p className="text-muted-foreground mt-1">
            Working Capital Management, Credit Facilities & Bank Reporting
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleDownloadReport('Comprehensive Bank Report', 'All facilities and compliance status')}>
            <Download className="h-4 w-4 mr-2" />
            Export All
          </Button>
          <Button onClick={() => setShowDocumentPackageDialog(true)}>
            <FolderOpen className="h-4 w-4 mr-2" />
            Create Package
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="stock-dp">Stock & DP Statements</TabsTrigger>
          <TabsTrigger value="cma-ratios">CMA & Financial Ratios</TabsTrigger>
          <TabsTrigger value="compliance">Monthly Compliance</TabsTrigger>
          <TabsTrigger value="utilization">CC/OD Utilization</TabsTrigger>
        </TabsList>

        {/* Stock & DP Statements Tab */}
        <TabsContent value="stock-dp" className="space-y-4">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-4 border-2 bg-blue-50 border-blue-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Sanctioned Limit</p>
                  <p className="text-2xl font-bold text-blue-700">₹155 Cr</p>
                  <p className="text-xs text-blue-600 mt-1">Across all banks</p>
                </div>
                <Building2 className="h-8 w-8 text-blue-600" />
              </div>
            </Card>

            <Card className="p-4 border-2 bg-green-50 border-green-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Drawing Power</p>
                  <p className="text-2xl font-bold text-green-700">₹164 Cr</p>
                  <p className="text-xs text-green-600 mt-1">Based on stock/debtors</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </Card>

            <Card className="p-4 border-2 bg-orange-50 border-orange-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Utilized</p>
                  <p className="text-2xl font-bold text-orange-700">₹145 Cr</p>
                  <p className="text-xs text-orange-600 mt-1">93.5% utilization</p>
                </div>
                <Activity className="h-8 w-8 text-orange-600" />
              </div>
            </Card>

            <Card className="p-4 border-2 bg-purple-50 border-purple-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Available Limit</p>
                  <p className="text-2xl font-bold text-purple-700">₹10 Cr</p>
                  <p className="text-xs text-purple-600 mt-1">Can be drawn</p>
                </div>
                <DollarSign className="h-8 w-8 text-purple-600" />
              </div>
            </Card>
          </div>

          {/* Stock Statements Table */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Stock & DP Statements</h2>
                <p className="text-sm text-muted-foreground">Monthly stock and drawing power submissions to banks</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handleDownloadReport('Stock Statement Register', 'All stock statements')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button onClick={() => setShowStockStatementForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Statement
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3">Statement Date</th>
                    <th className="text-left p-3">Bank</th>
                    <th className="text-left p-3">Facility</th>
                    <th className="text-right p-3">Stock Value</th>
                    <th className="text-right p-3">Debtors</th>
                    <th className="text-right p-3">Drawing Power</th>
                    <th className="text-right p-3">Utilized</th>
                    <th className="text-right p-3">Available</th>
                    <th className="text-left p-3">Status</th>
                    <th className="text-left p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {stockStatements.map((statement) => (
                    <tr key={statement.id} className="border-b hover:bg-muted/50">
                      <td className="p-3 font-mono text-sm">
                        {new Date(statement.statementDate).toLocaleDateString('en-IN')}
                      </td>
                      <td className="p-3 text-sm">{statement.bank}</td>
                      <td className="p-3">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                          {statement.facility}
                        </span>
                      </td>
                      <td className="p-3 text-sm text-right font-semibold">
                        ₹{(statement.stockValue / 10000000).toFixed(2)} Cr
                      </td>
                      <td className="p-3 text-sm text-right font-semibold">
                        ₹{(statement.debtorsValue / 10000000).toFixed(2)} Cr
                      </td>
                      <td className="p-3 text-sm text-right font-semibold">
                        ₹{(statement.drawingPower / 10000000).toFixed(2)} Cr
                      </td>
                      <td className="p-3 text-sm text-right font-semibold">
                        ₹{(statement.utilized / 10000000).toFixed(2)} Cr
                      </td>
                      <td className="p-3 text-sm text-right font-semibold">
                        ₹{(statement.available / 10000000).toFixed(2)} Cr
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          statement.status === 'Approved' 
                            ? 'bg-green-100 text-green-700'
                            : statement.status === 'Submitted'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {statement.status === 'Approved' ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                          {statement.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewDetails(`Stock Statement - ${statement.bank}`, `Date: ${statement.statementDate}\nStock: ₹${(statement.stockValue / 10000000).toFixed(2)} Cr\nDebtors: ₹${(statement.debtorsValue / 10000000).toFixed(2)} Cr\nDP: ₹${(statement.drawingPower / 10000000).toFixed(2)} Cr`)}
                            title="View Details"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDownloadReport(`Stock_Statement_${statement.statementDate}`, statement.bank)}
                            title="Download"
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

        {/* CMA & Financial Ratios Tab */}
        <TabsContent value="cma-ratios" className="space-y-4">
          {/* CMA Data Section */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">CMA Data Preparation</h2>
                <p className="text-sm text-muted-foreground">Credit Monitoring Arrangement - Projected financials for bank assessment</p>
              </div>
              <Button onClick={() => setShowCMAForm(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Prepare CMA
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3">Prepared Date</th>
                    <th className="text-left p-3">Period</th>
                    <th className="text-left p-3">Bank</th>
                    <th className="text-right p-3">Turnover</th>
                    <th className="text-right p-3">Growth %</th>
                    <th className="text-right p-3">WC Gap</th>
                    <th className="text-right p-3">Required Limit</th>
                    <th className="text-left p-3">Status</th>
                    <th className="text-left p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {cmaDataRecords.map((cma) => (
                    <tr key={cma.id} className="border-b hover:bg-muted/50">
                      <td className="p-3 text-sm">{new Date(cma.preparedDate).toLocaleDateString('en-IN')}</td>
                      <td className="p-3 font-semibold">{cma.period}</td>
                      <td className="p-3 text-sm">{cma.bank}</td>
                      <td className="p-3 text-sm text-right font-semibold">
                        ₹{(cma.turnover / 10000000).toFixed(0)} Cr
                      </td>
                      <td className="p-3 text-sm text-right">
                        <span className="text-green-600 font-semibold">{cma.projectedGrowth}%</span>
                      </td>
                      <td className="p-3 text-sm text-right font-semibold">
                        ₹{(cma.workingCapitalGap / 10000000).toFixed(2)} Cr
                      </td>
                      <td className="p-3 text-sm text-right font-semibold">
                        ₹{(cma.requiredLimit / 10000000).toFixed(0)} Cr
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          cma.status === 'Approved' 
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {cma.status === 'Approved' ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                          {cma.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewDetails('CMA Data', `Period: ${cma.period}\nPrepared by: ${cma.preparedBy}`)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDownloadReport(`CMA_${cma.period}`, cma.bank)}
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

          {/* Financial Ratios Section */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Financial Ratios & Projections</h2>
                <p className="text-sm text-muted-foreground">Key financial ratios for bank assessment</p>
              </div>
              <Button variant="outline" onClick={() => handleDownloadReport('Financial Ratios Report', 'All key ratios')}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Current Ratio</span>
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                </div>
                <p className="text-3xl font-bold text-blue-700">{financialRatios.currentRatio}</p>
                <p className="text-xs text-green-600 mt-1">✓ Above 1.5 (Good)</p>
              </Card>

              <Card className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">DSCR</span>
                  <Shield className="h-4 w-4 text-green-600" />
                </div>
                <p className="text-3xl font-bold text-green-700">{financialRatios.dscr}</p>
                <p className="text-xs text-green-600 mt-1">✓ Above 1.5 (Excellent)</p>
              </Card>

              <Card className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">D/E Ratio</span>
                  <PieChart className="h-4 w-4 text-purple-600" />
                </div>
                <p className="text-3xl font-bold text-purple-700">{financialRatios.debtEquityRatio}</p>
                <p className="text-xs text-green-600 mt-1">✓ Below 2.0 (Acceptable)</p>
              </Card>

              <Card className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">ROE</span>
                  <Target className="h-4 w-4 text-orange-600" />
                </div>
                <p className="text-3xl font-bold text-orange-700">{financialRatios.roe}%</p>
                <p className="text-xs text-green-600 mt-1">✓ Above 15% (Strong)</p>
              </Card>

              <Card className="p-4 bg-gradient-to-br from-teal-50 to-cyan-50 border-teal-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Quick Ratio</span>
                  <Activity className="h-4 w-4 text-teal-600" />
                </div>
                <p className="text-3xl font-bold text-teal-700">{financialRatios.quickRatio}</p>
                <p className="text-xs text-green-600 mt-1">✓ Above 1.0 (Good)</p>
              </Card>

              <Card className="p-4 bg-gradient-to-br from-indigo-50 to-blue-50 border-indigo-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Interest Coverage</span>
                  <Percent className="h-4 w-4 text-indigo-600" />
                </div>
                <p className="text-3xl font-bold text-indigo-700">{financialRatios.interestCoverageRatio}</p>
                <p className="text-xs text-green-600 mt-1">✓ Above 3.0 (Healthy)</p>
              </Card>

              <Card className="p-4 bg-gradient-to-br from-rose-50 to-pink-50 border-rose-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">TOC/TNW</span>
                  <BarChart3 className="h-4 w-4 text-rose-600" />
                </div>
                <p className="text-3xl font-bold text-rose-700">{financialRatios.tocTNW}</p>
                <p className="text-xs text-green-600 mt-1">✓ Below 4.0 (Acceptable)</p>
              </Card>

              <Card className="p-4 bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">ROA</span>
                  <DollarSign className="h-4 w-4 text-amber-600" />
                </div>
                <p className="text-3xl font-bold text-amber-700">{financialRatios.roa}%</p>
                <p className="text-xs text-green-600 mt-1">✓ Above 10% (Good)</p>
              </Card>
            </div>

            {/* Turnover Ratios */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="p-4 border-2">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">Inventory Turnover</p>
                  <p className="text-2xl font-bold text-blue-700">{financialRatios.inventoryTurnover}</p>
                  <p className="text-xs text-muted-foreground mt-1">times per year</p>
                </div>
              </Card>
              <Card className="p-4 border-2">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">Debtor Turnover</p>
                  <p className="text-2xl font-bold text-green-700">{financialRatios.debtorTurnover}</p>
                  <p className="text-xs text-muted-foreground mt-1">times per year</p>
                </div>
              </Card>
              <Card className="p-4 border-2">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">WC Turnover</p>
                  <p className="text-2xl font-bold text-purple-700">{financialRatios.workingCapitalTurnover}</p>
                  <p className="text-xs text-muted-foreground mt-1">times per year</p>
                </div>
              </Card>
            </div>
          </Card>
        </TabsContent>

        {/* Monthly Compliance Tab */}
        <TabsContent value="compliance" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Monthly Bank Compliance</h2>
                <p className="text-sm text-muted-foreground">Track and manage monthly compliance requirements for all banks</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handleDownloadReport('Compliance Report', 'All banks')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button onClick={() => setShowComplianceForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Submit Compliance
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3">Month</th>
                    <th className="text-left p-3">Bank</th>
                    <th className="text-left p-3">Stock Statement</th>
                    <th className="text-left p-3">DP Statement</th>
                    <th className="text-left p-3">Utilization Cert.</th>
                    <th className="text-left p-3">Audit Report</th>
                    <th className="text-left p-3">GST Returns</th>
                    <th className="text-left p-3">Insurance</th>
                    <th className="text-right p-3">Score</th>
                    <th className="text-left p-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyCompliance.map((compliance) => (
                    <tr key={compliance.id} className="border-b hover:bg-muted/50">
                      <td className="p-3 font-semibold">{compliance.month}</td>
                      <td className="p-3 text-sm">{compliance.bank}</td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          compliance.stockStatement === 'Submitted' 
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {compliance.stockStatement === 'Submitted' ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                          {compliance.stockStatement}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          compliance.dpStatement === 'Submitted' 
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {compliance.dpStatement === 'Submitted' ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                          {compliance.dpStatement}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          compliance.utilizationCertificate === 'Submitted' 
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {compliance.utilizationCertificate === 'Submitted' ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                          {compliance.utilizationCertificate}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          compliance.auditReport === 'Submitted' 
                            ? 'bg-green-100 text-green-700'
                            : compliance.auditReport === 'Pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {compliance.auditReport === 'Submitted' ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                          {compliance.auditReport}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          compliance.gstReturns === 'Submitted' 
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {compliance.gstReturns === 'Submitted' ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                          {compliance.gstReturns}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                          compliance.insuranceCertificate === 'Valid' 
                            ? 'bg-green-100 text-green-700'
                            : 'bg-orange-100 text-orange-700'
                        }`}>
                          {compliance.insuranceCertificate === 'Valid' ? <CheckCircle className="h-3 w-3" /> : <AlertTriangle className="h-3 w-3" />}
                          {compliance.insuranceCertificate}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <span className={`font-bold text-lg ${
                          compliance.complianceScore >= 90 
                            ? 'text-green-600'
                            : compliance.complianceScore >= 70
                            ? 'text-yellow-600'
                            : 'text-red-600'
                        }`}>
                          {compliance.complianceScore}%
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                          compliance.status === 'Compliant' 
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {compliance.status === 'Compliant' ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                          {compliance.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        {/* CC/OD Utilization Tab */}
        <TabsContent value="utilization" className="space-y-4">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4 border-2 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Normal Facilities</p>
                  <p className="text-3xl font-bold text-blue-700">2</p>
                  <p className="text-xs text-green-600 mt-1">Within limit</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </Card>

            <Card className="p-4 border-2 bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Overdrawn</p>
                  <p className="text-3xl font-bold text-red-700">1</p>
                  <p className="text-xs text-red-600 mt-1">Needs attention</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </Card>

            <Card className="p-4 border-2 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Utilization</p>
                  <p className="text-3xl font-bold text-purple-700">96%</p>
                  <p className="text-xs text-orange-600 mt-1">High usage</p>
                </div>
                <Activity className="h-8 w-8 text-purple-600" />
              </div>
            </Card>
          </div>

          {/* Utilization Table */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">CC/OD Limit Utilization</h2>
                <p className="text-sm text-muted-foreground">Real-time tracking of Cash Credit and Overdraft facility utilization</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handleDownloadReport('Utilization Report', 'All facilities')}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button onClick={() => setShowLimitUtilizationForm(true)}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Update Utilization
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3">Date</th>
                    <th className="text-left p-3">Bank</th>
                    <th className="text-left p-3">Facility Type</th>
                    <th className="text-right p-3">Sanctioned Limit</th>
                    <th className="text-right p-3">Drawing Power</th>
                    <th className="text-right p-3">Outstanding</th>
                    <th className="text-right p-3">Utilization %</th>
                    <th className="text-right p-3">Available</th>
                    <th className="text-right p-3">Interest Rate</th>
                    <th className="text-left p-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {limitUtilization.map((util) => (
                    <tr key={util.id} className="border-b hover:bg-muted/50">
                      <td className="p-3 font-mono text-sm">
                        {new Date(util.date).toLocaleDateString('en-IN')}
                      </td>
                      <td className="p-3 text-sm font-semibold">{util.bank}</td>
                      <td className="p-3">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                          {util.facilityType}
                        </span>
                      </td>
                      <td className="p-3 text-sm text-right font-semibold">
                        ₹{(util.sanctionedLimit / 10000000).toFixed(2)} Cr
                      </td>
                      <td className="p-3 text-sm text-right font-semibold">
                        ₹{(util.drawingPower / 10000000).toFixed(2)} Cr
                      </td>
                      <td className="p-3 text-sm text-right font-bold">
                        ₹{(util.outstanding / 10000000).toFixed(2)} Cr
                      </td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${
                                util.utilizationPercent > 100 
                                  ? 'bg-red-500'
                                  : util.utilizationPercent > 90
                                  ? 'bg-orange-500'
                                  : 'bg-green-500'
                              }`}
                              style={{ width: `${Math.min(util.utilizationPercent, 100)}%` }}
                            />
                          </div>
                          <span className={`font-bold text-sm ${
                            util.utilizationPercent > 100 
                              ? 'text-red-600'
                              : util.utilizationPercent > 90
                              ? 'text-orange-600'
                              : 'text-green-600'
                          }`}>
                            {util.utilizationPercent}%
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-sm text-right font-semibold">
                        <span className={util.availableLimit < 0 ? 'text-red-600' : 'text-green-600'}>
                          ₹{(Math.abs(util.availableLimit) / 10000000).toFixed(2)} Cr
                        </span>
                      </td>
                      <td className="p-3 text-sm text-right">{util.interestRate}%</td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                          util.status === 'Normal' 
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {util.status === 'Normal' ? <CheckCircle className="h-3 w-3" /> : <AlertTriangle className="h-3 w-3" />}
                          {util.status}
                          {util.daysOverdrawn > 0 && ` (${util.daysOverdrawn}d)`}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* LC/BG Monitoring Section */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">LC/BG Monitoring</h2>
                <p className="text-sm text-muted-foreground">Track Letters of Credit and Bank Guarantees issued under limits</p>
              </div>
              <Button variant="outline" onClick={() => handleDownloadReport('LC BG Report', 'All active LC/BG')}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="p-4 bg-blue-50 border-blue-200">
                <p className="text-sm text-muted-foreground mb-1">Active LCs</p>
                <p className="text-2xl font-bold text-blue-700">12</p>
                <p className="text-xs text-muted-foreground mt-1">Total value: ₹85 Cr</p>
              </Card>

              <Card className="p-4 bg-green-50 border-green-200">
                <p className="text-sm text-muted-foreground mb-1">Active BGs</p>
                <p className="text-2xl font-bold text-green-700">8</p>
                <p className="text-xs text-muted-foreground mt-1">Total value: ₹45 Cr</p>
              </Card>

              <Card className="p-4 bg-orange-50 border-orange-200">
                <p className="text-sm text-muted-foreground mb-1">Expiring Soon</p>
                <p className="text-2xl font-bold text-orange-700">3</p>
                <p className="text-xs text-orange-600 mt-1">Within 30 days</p>
              </Card>

              <Card className="p-4 bg-purple-50 border-purple-200">
                <p className="text-sm text-muted-foreground mb-1">Total Exposure</p>
                <p className="text-2xl font-bold text-purple-700">₹130 Cr</p>
                <p className="text-xs text-muted-foreground mt-1">LC + BG combined</p>
              </Card>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Stock Statement Form Dialog */}
      <Dialog open={showStockStatementForm} onOpenChange={setShowStockStatementForm}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-blue-600" />
              Submit Stock & DP Statement
            </DialogTitle>
            <DialogDescription>
              Monthly stock statement and drawing power calculation for bank
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitStockStatement} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="statementDate">Statement Date</Label>
                <Input id="statementDate" type="date" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bank">Select Bank</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose bank" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hdfc">HDFC Bank Ltd</SelectItem>
                    <SelectItem value="icici">ICICI Bank Ltd</SelectItem>
                    <SelectItem value="sbi">State Bank of India</SelectItem>
                    <SelectItem value="axis">Axis Bank Ltd</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="facilityType">Facility Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select facility" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cc">Cash Credit</SelectItem>
                  <SelectItem value="od">Overdraft</SelectItem>
                  <SelectItem value="wcdl">Working Capital Demand Loan</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="border-t pt-4">
              <h4 className="font-semibold mb-3">Stock Details</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="rawMaterial">Raw Material Stock</Label>
                  <Input 
                    id="rawMaterial" 
                    type="number" 
                    placeholder="₹ Amount"
                    value={stockFormData.rawMaterial || ''}
                    onChange={(e) => handleStockInputChange('rawMaterial', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="finishedGoods">Finished Goods</Label>
                  <Input 
                    id="finishedGoods" 
                    type="number" 
                    placeholder="₹ Amount"
                    value={stockFormData.finishedGoods || ''}
                    onChange={(e) => handleStockInputChange('finishedGoods', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="wip">Work in Progress</Label>
                  <Input 
                    id="wip" 
                    type="number" 
                    placeholder="₹ Amount"
                    value={stockFormData.wip || ''}
                    onChange={(e) => handleStockInputChange('wip', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="totalStock">Total Stock Value</Label>
                  <Input 
                    id="totalStock" 
                    type="number" 
                    placeholder="₹ Amount" 
                    value={stockFormData.totalStock || ''}
                    onChange={(e) => handleStockInputChange('totalStock', e.target.value)}
                    className="bg-blue-50 font-semibold"
                    readOnly
                  />
                  <p className="text-xs text-muted-foreground">Auto-calculated from above</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="font-semibold mb-3">Debtors Details</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="debtorsTotal">Total Book Debts</Label>
                  <Input 
                    id="debtorsTotal" 
                    type="number" 
                    placeholder="₹ Amount"
                    value={stockFormData.totalDebtors || ''}
                    onChange={(e) => handleStockInputChange('totalDebtors', e.target.value)}
                    required 
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="debtorsEligible">Eligible Debtors (0-90 days)</Label>
                  <Input 
                    id="debtorsEligible" 
                    type="number" 
                    placeholder="₹ Amount"
                    value={stockFormData.eligibleDebtors || ''}
                    onChange={(e) => handleStockInputChange('eligibleDebtors', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="font-semibold mb-3">Drawing Power Calculation</h4>
              <div className="space-y-2 bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg border-2 border-green-200">
                <div className="flex justify-between text-sm">
                  <span>Stock Value:</span>
                  <span className="font-semibold text-blue-700">
                    ₹{(stockFormData.totalStock / 10000000).toFixed(2)} Cr
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Stock @ 75%:</span>
                  <span className="font-semibold text-green-700">
                    ₹{(stockAt75 / 10000000).toFixed(2)} Cr
                  </span>
                </div>
                <div className="flex justify-between text-sm border-t pt-2 mt-2">
                  <span>Eligible Debtors:</span>
                  <span className="font-semibold text-blue-700">
                    ₹{(stockFormData.eligibleDebtors / 10000000).toFixed(2)} Cr
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Debtors @ 80%:</span>
                  <span className="font-semibold text-green-700">
                    ₹{(debtorsAt80 / 10000000).toFixed(2)} Cr
                  </span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t-2 border-green-300 pt-3 mt-3">
                  <span>Total Drawing Power:</span>
                  <span className="text-green-600">
                    ₹{(totalDrawingPower / 10000000).toFixed(2)} Cr
                  </span>
                </div>
                <p className="text-xs text-green-700 mt-2 text-center">
                  ✓ DP calculated as: (Stock × 75%) + (Eligible Debtors × 80%)
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="remarks">Remarks / Notes</Label>
              <Textarea id="remarks" rows={3} placeholder="Any additional notes..." />
            </div>

            <div className="flex gap-2 justify-end pt-4 border-t">
              <Button type="button" variant="outline" onClick={() => setShowStockStatementForm(false)}>
                Cancel
              </Button>
              <Button type="submit">
                <Send className="h-4 w-4 mr-2" />
                Submit Statement
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* CMA Form Dialog */}
      <Dialog open={showCMAForm} onOpenChange={setShowCMAForm}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-green-600" />
              Prepare CMA Data
            </DialogTitle>
            <DialogDescription>
              Credit Monitoring Arrangement - Projected financials for bank assessment
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitCMA} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cmaBank">Bank</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select bank" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hdfc">HDFC Bank Ltd</SelectItem>
                    <SelectItem value="icici">ICICI Bank Ltd</SelectItem>
                    <SelectItem value="sbi">State Bank of India</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cmaPeriod">Financial Year</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select FY" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2024-25">FY 2024-25</SelectItem>
                    <SelectItem value="2025-26">FY 2025-26</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="font-semibold mb-3">Financial Projections</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="projectedTurnover">Projected Turnover</Label>
                  <Input id="projectedTurnover" type="number" placeholder="₹ Amount" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="growthRate">Growth Rate %</Label>
                  <Input id="growthRate" type="number" placeholder="%" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="workingCapital">Working Capital Requirement</Label>
                  <Input id="workingCapital" type="number" placeholder="₹ Amount" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="limitRequired">Bank Limit Required</Label>
                  <Input id="limitRequired" type="number" placeholder="₹ Amount" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="projectionYears">Projection Period (Years)</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select years" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3 Years</SelectItem>
                  <SelectItem value="5">5 Years</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2 justify-end pt-4 border-t">
              <Button type="button" variant="outline" onClick={() => setShowCMAForm(false)}>
                Cancel
              </Button>
              <Button type="submit">
                <FileSpreadsheet className="h-4 w-4 mr-2" />
                Generate CMA
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Monthly Compliance Form Dialog */}
      <Dialog open={showComplianceForm} onOpenChange={setShowComplianceForm}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Submit Monthly Compliance
            </DialogTitle>
            <DialogDescription>
              Update compliance status for monthly bank requirements
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitCompliance} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="complianceMonth">Month</Label>
                <Input id="complianceMonth" type="month" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="complianceBank">Bank</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select bank" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hdfc">HDFC Bank Ltd</SelectItem>
                    <SelectItem value="icici">ICICI Bank Ltd</SelectItem>
                    <SelectItem value="sbi">State Bank of India</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="border-t pt-4 space-y-3">
              <h4 className="font-semibold">Documents Checklist</h4>
              
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <Label htmlFor="stockStmt">Stock Statement</Label>
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="submitted">Submitted</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <Label htmlFor="dpStmt">DP Statement</Label>
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="submitted">Submitted</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <Label htmlFor="utilCert">Utilization Certificate</Label>
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="submitted">Submitted</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <Label htmlFor="gstReturns">GST Returns</Label>
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="submitted">Submitted</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <Label htmlFor="insurance">Insurance Certificate</Label>
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="valid">Valid</SelectItem>
                    <SelectItem value="expiring">Expiring Soon</SelectItem>
                    <SelectItem value="expired">Expired</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-4 border-t">
              <Button type="button" variant="outline" onClick={() => setShowComplianceForm(false)}>
                Cancel
              </Button>
              <Button type="submit">
                <Send className="h-4 w-4 mr-2" />
                Submit Compliance
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Limit Utilization Form Dialog */}
      <Dialog open={showLimitUtilizationForm} onOpenChange={setShowLimitUtilizationForm}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-purple-600" />
              Update Limit Utilization
            </DialogTitle>
            <DialogDescription>
              Record current CC/OD utilization and outstanding balance
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitLimitUtilization} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="utilBank">Bank</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select bank" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hdfc">HDFC Bank Ltd</SelectItem>
                    <SelectItem value="icici">ICICI Bank Ltd</SelectItem>
                    <SelectItem value="sbi">State Bank of India</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="utilDate">Date</Label>
                <Input id="utilDate" type="date" required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="outstanding">Outstanding Balance</Label>
              <Input id="outstanding" type="number" placeholder="₹ Amount" required />
            </div>

            <div className="bg-muted p-4 rounded-lg space-y-2">
              <div className="flex justify-between text-sm">
                <span>Sanctioned Limit:</span>
                <span className="font-semibold">₹50,00,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Drawing Power:</span>
                <span className="font-semibold">₹60,00,000</span>
              </div>
              <div className="flex justify-between text-sm font-semibold border-t pt-2 mt-2">
                <span>Available Limit:</span>
                <span className="text-green-600">Auto-calculated</span>
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-4 border-t">
              <Button type="button" variant="outline" onClick={() => setShowLimitUtilizationForm(false)}>
                Cancel
              </Button>
              <Button type="submit">
                <RefreshCw className="h-4 w-4 mr-2" />
                Update Utilization
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Document Package Dialog */}
      <Dialog open={showDocumentPackageDialog} onOpenChange={setShowDocumentPackageDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FolderOpen className="h-5 w-5 text-blue-600" />
              Create Document Package
            </DialogTitle>
            <DialogDescription>
              Compile all required documents for bank submission
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="packageBank">Select Bank</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose bank" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hdfc">HDFC Bank Ltd</SelectItem>
                    <SelectItem value="icici">ICICI Bank Ltd</SelectItem>
                    <SelectItem value="sbi">State Bank of India</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="packagePeriod">Period</Label>
                <Input id="packagePeriod" type="month" />
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="font-semibold mb-3">Select Documents to Include</h4>
              <div className="space-y-2">
                {[
                  'Stock Statement',
                  'Drawing Power Statement',
                  'Utilization Certificate',
                  'GST Returns (3 months)',
                  'Bank Statements',
                  'Insurance Certificate',
                  'Audited Financial Statements',
                  'Board Resolution',
                  'CMA Data',
                  'Financial Ratios Report',
                ].map((doc, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 hover:bg-muted rounded">
                    <input type="checkbox" id={`doc-${index}`} className="rounded" defaultChecked />
                    <Label htmlFor={`doc-${index}`} className="flex-1 cursor-pointer">
                      {doc}
                    </Label>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <strong>10 documents</strong> will be compiled into a single PDF package
              </p>
            </div>

            <div className="flex gap-2 justify-end pt-4 border-t">
              <Button type="button" variant="outline" onClick={() => setShowDocumentPackageDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateDocumentPackage}>
                <Download className="h-4 w-4 mr-2" />
                Create & Download Package
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
