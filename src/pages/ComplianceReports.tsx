import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import {
  Calendar,
  GitBranch,
  CheckCircle,
  Clock,
  AlertTriangle,
  FileText,
  TrendingUp,
  Download,
  Filter,
  Shield,
  Calculator,
  Ship,
  CreditCard,
  Building2,
  ArrowRight,
  ChevronRight,
  Bell,
  BarChart3,
  Target,
  RefreshCw,
  Eye,
} from 'lucide-react';
import { toast } from 'sonner';

export function ComplianceReports() {
  const [activeTab, setActiveTab] = useState('flowcharts');
  const [selectedCompliance, setSelectedCompliance] = useState('all');
  const [selectedMonth, setSelectedMonth] = useState('2024-12');

  // Compliance due dates data
  const complianceDueDates = [
    // TDS Compliance
    { id: 1, type: 'TDS', title: 'TDS Payment for November 2024', dueDate: '2024-12-07', status: 'Completed', priority: 'high', amount: '₹12,50,000' },
    { id: 2, type: 'TDS', title: 'TDS Return Q2 FY 2024-25', dueDate: '2024-12-31', status: 'Pending', priority: 'high', amount: '₹45,00,000' },
    { id: 3, type: 'TDS', title: 'Form 16 Generation', dueDate: '2025-01-15', status: 'Upcoming', priority: 'medium', amount: '-' },
    { id: 4, type: 'TDS', title: 'TDS Payment for December 2024', dueDate: '2025-01-07', status: 'Upcoming', priority: 'high', amount: '₹13,75,000' },
    
    // GST Compliance
    { id: 5, type: 'GST', title: 'GSTR-1 November 2024', dueDate: '2024-12-11', status: 'Completed', priority: 'high', amount: '₹85,00,000' },
    { id: 6, type: 'GST', title: 'GSTR-3B November 2024', dueDate: '2024-12-20', status: 'Pending', priority: 'high', amount: '₹22,50,000' },
    { id: 7, type: 'GST', title: 'GSTR-1 December 2024', dueDate: '2025-01-11', status: 'Upcoming', priority: 'high', amount: '₹90,00,000' },
    { id: 8, type: 'GST', title: 'GSTR-3B December 2024', dueDate: '2025-01-20', status: 'Upcoming', priority: 'high', amount: '₹25,00,000' },
    { id: 9, type: 'GST', title: 'GSTR-9 Annual Return FY 2023-24', dueDate: '2024-12-31', status: 'Pending', priority: 'high', amount: '-' },
    
    // Income Tax Compliance
    { id: 10, type: 'Income Tax', title: 'Advance Tax Q3 FY 2024-25', dueDate: '2024-12-15', status: 'Pending', priority: 'high', amount: '₹35,00,000' },
    { id: 11, type: 'Income Tax', title: 'ITR Filing FY 2023-24', dueDate: '2024-12-31', status: 'Overdue', priority: 'critical', amount: '-' },
    { id: 12, type: 'Income Tax', title: 'Advance Tax Q4 FY 2024-25', dueDate: '2025-03-15', status: 'Upcoming', priority: 'high', amount: '₹35,00,000' },
    
    // Import/Export Compliance
    { id: 13, type: 'Import/Export', title: 'DGFT Annual Report 2023-24', dueDate: '2024-12-31', status: 'Pending', priority: 'medium', amount: '-' },
    { id: 14, type: 'Import/Export', title: 'Export Obligation Fulfillment Report', dueDate: '2025-01-31', status: 'Upcoming', priority: 'medium', amount: '-' },
    { id: 15, type: 'Import/Export', title: 'Import License Renewal', dueDate: '2025-02-28', status: 'Upcoming', priority: 'high', amount: '-' },
    
    // LC Management
    { id: 16, type: 'LC Management', title: 'LC Payment - ABC Suppliers', dueDate: '2024-12-10', status: 'Completed', priority: 'high', amount: '₹45,00,000' },
    { id: 17, type: 'LC Management', title: 'LC Expiry - XYZ Exports', dueDate: '2024-12-25', status: 'Pending', priority: 'critical', amount: '₹75,00,000' },
    { id: 18, type: 'LC Management', title: 'LC Amendment - DEF Traders', dueDate: '2025-01-05', status: 'Upcoming', priority: 'medium', amount: '₹30,00,000' },
    
    // Bank Limit & Stock
    { id: 19, type: 'Bank Limit', title: 'Stock Statement - HDFC Bank', dueDate: '2024-12-05', status: 'Completed', priority: 'high', amount: '₹45 Cr' },
    { id: 20, type: 'Bank Limit', title: 'Stock Statement - ICICI Bank', dueDate: '2024-12-05', status: 'Completed', priority: 'high', amount: '₹28 Cr' },
    { id: 21, type: 'Bank Limit', title: 'CMA Data Submission - SBI', dueDate: '2024-12-31', status: 'Pending', priority: 'high', amount: '-' },
    { id: 22, type: 'Bank Limit', title: 'Stock Statement - All Banks', dueDate: '2025-01-05', status: 'Upcoming', priority: 'high', amount: '-' },
    { id: 23, type: 'Bank Limit', title: 'Insurance Certificate Renewal', dueDate: '2025-01-15', status: 'Upcoming', priority: 'critical', amount: '-' },
  ];

  // Filter compliance by selected type
  const filteredCompliance = selectedCompliance === 'all' 
    ? complianceDueDates 
    : complianceDueDates.filter(item => item.type === selectedCompliance);

  // Get upcoming deadlines (next 7 days)
  const today = new Date();
  const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
  const upcomingDeadlines = complianceDueDates.filter(item => {
    const dueDate = new Date(item.dueDate);
    return dueDate >= today && dueDate <= nextWeek && (item.status === 'Pending' || item.status === 'Upcoming');
  });

  // Get overdue items
  const overdueItems = complianceDueDates.filter(item => item.status === 'Overdue');

  const handleDownloadReport = (reportName: string) => {
    toast.info('Downloading Report', {
      description: `${reportName} - PDF format`,
    });
  };

  const handleViewDetails = (title: string) => {
    toast.info('Compliance Details', {
      description: title,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-700';
      case 'Pending': return 'bg-yellow-100 text-yellow-700';
      case 'Upcoming': return 'bg-blue-100 text-blue-700';
      case 'Overdue': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getComplianceIcon = (type: string) => {
    switch (type) {
      case 'TDS': return Calculator;
      case 'GST': return FileText;
      case 'Income Tax': return Calculator;
      case 'Import/Export': return Ship;
      case 'LC Management': return CreditCard;
      case 'Bank Limit': return Building2;
      default: return Shield;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Compliance Reports & Calendar
          </h1>
          <p className="text-muted-foreground mt-1">
            Comprehensive compliance management flowcharts and due date tracking
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleDownloadReport('Complete Compliance Report')}>
            <Download className="h-4 w-4 mr-2" />
            Export All
          </Button>
          <Button onClick={() => toast.info('Refreshing', { description: 'Fetching latest compliance data...' })}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Alert Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 border-2 bg-red-50 border-red-200">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Overdue Items</p>
              <p className="text-3xl font-bold text-red-700">{overdueItems.length}</p>
              <p className="text-xs text-red-600 mt-1">Immediate attention required</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-600" />
          </div>
        </Card>

        <Card className="p-4 border-2 bg-orange-50 border-orange-200">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Due This Week</p>
              <p className="text-3xl font-bold text-orange-700">{upcomingDeadlines.length}</p>
              <p className="text-xs text-orange-600 mt-1">Next 7 days</p>
            </div>
            <Bell className="h-8 w-8 text-orange-600" />
          </div>
        </Card>

        <Card className="p-4 border-2 bg-green-50 border-green-200">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Completed This Month</p>
              <p className="text-3xl font-bold text-green-700">
                {complianceDueDates.filter(item => item.status === 'Completed').length}
              </p>
              <p className="text-xs text-green-600 mt-1">On-time submissions</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="flowcharts">
            <GitBranch className="h-4 w-4 mr-2" />
            Compliance Flowcharts
          </TabsTrigger>
          <TabsTrigger value="calendar">
            <Calendar className="h-4 w-4 mr-2" />
            Compliance Calendar
          </TabsTrigger>
        </TabsList>

        {/* Flowcharts Tab */}
        <TabsContent value="flowcharts" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Compliance Management Flowcharts</h2>
                <p className="text-sm text-muted-foreground">How SmartKhata ERP manages each compliance type</p>
              </div>
              <Button variant="outline" onClick={() => handleDownloadReport('All Flowcharts')}>
                <Download className="h-4 w-4 mr-2" />
                Download All
              </Button>
            </div>

            {/* TDS Compliance Flowchart */}
            <div className="mb-8 p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200">
              <div className="flex items-center gap-3 mb-4">
                <Calculator className="h-6 w-6 text-blue-600" />
                <h3 className="text-lg font-bold text-blue-900">TDS Compliance Management Flow</h3>
              </div>
              
              <div className="space-y-4">
                {/* Step 1 */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-blue-900">Transaction Entry</h4>
                      <p className="text-sm text-muted-foreground mt-1">Invoice/Payment entry with TDS deduction</p>
                      <div className="flex gap-2 mt-2">
                        <Badge className="bg-blue-100 text-blue-700">Auto TDS Calculation</Badge>
                        <Badge className="bg-blue-100 text-blue-700">Section 194C/194J</Badge>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-blue-400 flex-shrink-0 mt-2" />
                </div>

                {/* Step 2 */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-blue-900">Monthly Register Update</h4>
                      <p className="text-sm text-muted-foreground mt-1">TDS register auto-updated with deduction details</p>
                      <div className="flex gap-2 mt-2">
                        <Badge className="bg-green-100 text-green-700">Real-time Updates</Badge>
                        <Badge className="bg-green-100 text-green-700">Party-wise Summary</Badge>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-blue-400 flex-shrink-0 mt-2" />
                </div>

                {/* Step 3 */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-blue-900">Payment Challan Generation</h4>
                      <p className="text-sm text-muted-foreground mt-1">Due: 7th of next month | Auto-reminder on 5th</p>
                      <div className="flex gap-2 mt-2">
                        <Badge className="bg-orange-100 text-orange-700">Challan 281</Badge>
                        <Badge className="bg-orange-100 text-orange-700">Payment Voucher</Badge>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-blue-400 flex-shrink-0 mt-2" />
                </div>

                {/* Step 4 */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">4</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-blue-900">Quarterly Return Filing</h4>
                      <p className="text-sm text-muted-foreground mt-1">Due: 31st of month after quarter | Form 24Q/26Q generation</p>
                      <div className="flex gap-2 mt-2">
                        <Badge className="bg-purple-100 text-purple-700">XML Generation</Badge>
                        <Badge className="bg-purple-100 text-purple-700">Form 16/16A</Badge>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-blue-400 flex-shrink-0 mt-2" />
                </div>

                {/* Step 5 */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">✓</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-green-300">
                      <h4 className="font-semibold text-green-900">Annual Reconciliation</h4>
                      <p className="text-sm text-muted-foreground mt-1">Form 26AS reconciliation | Compliance dashboard updated</p>
                      <div className="flex gap-2 mt-2">
                        <Badge className="bg-green-100 text-green-700">100% Compliant</Badge>
                        <Badge className="bg-green-100 text-green-700">Audit Ready</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* GST Compliance Flowchart */}
            <div className="mb-8 p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="h-6 w-6 text-green-600" />
                <h3 className="text-lg font-bold text-green-900">GST Compliance Management Flow</h3>
              </div>
              
              <div className="space-y-4">
                {/* Step 1 */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-green-900">Invoice Generation</h4>
                      <p className="text-sm text-muted-foreground mt-1">Sales/Purchase invoice with GST auto-calculation</p>
                      <div className="flex gap-2 mt-2">
                        <Badge className="bg-green-100 text-green-700">CGST/SGST/IGST</Badge>
                        <Badge className="bg-green-100 text-green-700">HSN/SAC Codes</Badge>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-green-400 flex-shrink-0 mt-2" />
                </div>

                {/* Step 2 */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-green-900">GSTR-1 Preparation</h4>
                      <p className="text-sm text-muted-foreground mt-1">Due: 11th of next month | Auto B2B/B2C segregation</p>
                      <div className="flex gap-2 mt-2">
                        <Badge className="bg-orange-100 text-orange-700">JSON Export</Badge>
                        <Badge className="bg-orange-100 text-orange-700">IFF Upload</Badge>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-green-400 flex-shrink-0 mt-2" />
                </div>

                {/* Step 3 */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-green-900">GSTR-2A/2B Reconciliation</h4>
                      <p className="text-sm text-muted-foreground mt-1">Auto-match purchase invoices with supplier GSTR-1</p>
                      <div className="flex gap-2 mt-2">
                        <Badge className="bg-blue-100 text-blue-700">ITC Verification</Badge>
                        <Badge className="bg-blue-100 text-blue-700">Mismatch Report</Badge>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-green-400 flex-shrink-0 mt-2" />
                </div>

                {/* Step 4 */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">4</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-green-900">GSTR-3B Filing</h4>
                      <p className="text-sm text-muted-foreground mt-1">Due: 20th of next month | Payment challan with interest if any</p>
                      <div className="flex gap-2 mt-2">
                        <Badge className="bg-purple-100 text-purple-700">JSON Generation</Badge>
                        <Badge className="bg-purple-100 text-purple-700">Payment Tracking</Badge>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-green-400 flex-shrink-0 mt-2" />
                </div>

                {/* Step 5 */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">✓</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-green-300">
                      <h4 className="font-semibold text-green-900">Annual Return & Audit</h4>
                      <p className="text-sm text-muted-foreground mt-1">GSTR-9 (31st Dec) | GSTR-9C if turnover &gt; 5 Cr</p>
                      <div className="flex gap-2 mt-2">
                        <Badge className="bg-green-100 text-green-700">Annual Reconciliation</Badge>
                        <Badge className="bg-green-100 text-green-700">CA Certified</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Income Tax Flowchart */}
            <div className="mb-8 p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border-2 border-purple-200">
              <div className="flex items-center gap-3 mb-4">
                <Calculator className="h-6 w-6 text-purple-600" />
                <h3 className="text-lg font-bold text-purple-900">Income Tax Compliance Flow</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-purple-900">Books Maintenance</h4>
                      <p className="text-sm text-muted-foreground mt-1">Daily accounting with P&L, Balance Sheet auto-generation</p>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-purple-400 flex-shrink-0 mt-2" />
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-purple-900">Advance Tax Payment</h4>
                      <p className="text-sm text-muted-foreground mt-1">Quarterly (15th Jun/Sep/Dec/Mar) | Auto-calculation based on profits</p>
                      <div className="flex gap-2 mt-2">
                        <Badge className="bg-orange-100 text-orange-700">Challan 280</Badge>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-purple-400 flex-shrink-0 mt-2" />
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-purple-900">ITR Filing</h4>
                      <p className="text-sm text-muted-foreground mt-1">Due: 31st July (Individuals) / 31st Oct (Audit cases)</p>
                      <div className="flex gap-2 mt-2">
                        <Badge className="bg-purple-100 text-purple-700">ITR-3/4/5/6</Badge>
                        <Badge className="bg-purple-100 text-purple-700">XML Upload</Badge>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-purple-400 flex-shrink-0 mt-2" />
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">✓</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-green-300">
                      <h4 className="font-semibold text-green-900">Verification & Assessment</h4>
                      <p className="text-sm text-muted-foreground mt-1">E-verification | Form 26AS reconciliation | ITR-V acknowledgment</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Import/Export Flowchart */}
            <div className="mb-8 p-6 bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg border-2 border-orange-200">
              <div className="flex items-center gap-3 mb-4">
                <Ship className="h-6 w-6 text-orange-600" />
                <h3 className="text-lg font-bold text-orange-900">Import/Export Compliance Flow</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-orange-900">Shipping Document Preparation</h4>
                      <p className="text-sm text-muted-foreground mt-1">Bill of Lading, Invoice, Packing List, COO generation</p>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-orange-400 flex-shrink-0 mt-2" />
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-orange-900">Customs Declaration</h4>
                      <p className="text-sm text-muted-foreground mt-1">Bill of Entry / Shipping Bill filing via ICEGATE</p>
                      <div className="flex gap-2 mt-2">
                        <Badge className="bg-blue-100 text-blue-700">EDI Filing</Badge>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-orange-400 flex-shrink-0 mt-2" />
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-orange-900">DGFT Reporting</h4>
                      <p className="text-sm text-muted-foreground mt-1">Export obligation tracking | Annual performance report</p>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-orange-400 flex-shrink-0 mt-2" />
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">✓</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-green-300">
                      <h4 className="font-semibold text-green-900">Incentive Claims & Reconciliation</h4>
                      <p className="text-sm text-muted-foreground mt-1">Duty drawback, RODTEP, RoSCTL claims | Bank realization tracking</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* LC Management Flowchart */}
            <div className="mb-8 p-6 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg border-2 border-cyan-200">
              <div className="flex items-center gap-3 mb-4">
                <CreditCard className="h-6 w-6 text-cyan-600" />
                <h3 className="text-lg font-bold text-cyan-900">LC Management Compliance Flow</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-cyan-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-cyan-900">LC Issuance/Receipt</h4>
                      <p className="text-sm text-muted-foreground mt-1">Record LC details with expiry dates and terms</p>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-cyan-400 flex-shrink-0 mt-2" />
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-cyan-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-cyan-900">Document Verification</h4>
                      <p className="text-sm text-muted-foreground mt-1">Shipping docs matched with LC terms | Discrepancy alerts</p>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-cyan-400 flex-shrink-0 mt-2" />
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-cyan-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-cyan-900">Payment Processing</h4>
                      <p className="text-sm text-muted-foreground mt-1">Voucher auto-creation | Bank payment tracking</p>
                      <div className="flex gap-2 mt-2">
                        <Badge className="bg-orange-100 text-orange-700">SWIFT Tracking</Badge>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-cyan-400 flex-shrink-0 mt-2" />
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">✓</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-green-300">
                      <h4 className="font-semibold text-green-900">Expiry & Amendment Alerts</h4>
                      <p className="text-sm text-muted-foreground mt-1">30-day advance alerts | Amendment tracking | Closure documentation</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bank Limit Flowchart */}
            <div className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg border-2 border-indigo-200">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="h-6 w-6 text-indigo-600" />
                <h3 className="text-lg font-bold text-indigo-900">Bank Limit & Stock Compliance Flow</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-indigo-900">Monthly Stock Valuation</h4>
                      <p className="text-sm text-muted-foreground mt-1">Stock register with RM/FG/WIP breakdown | Debtors aging</p>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-indigo-400 flex-shrink-0 mt-2" />
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-indigo-900">Drawing Power Calculation</h4>
                      <p className="text-sm text-muted-foreground mt-1">Due: 5th of next month | Auto DP = (Stock × 75%) + (Debtors × 80%)</p>
                      <div className="flex gap-2 mt-2">
                        <Badge className="bg-green-100 text-green-700">Auto-Calculated</Badge>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-indigo-400 flex-shrink-0 mt-2" />
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold text-indigo-900">Bank Submission Package</h4>
                      <p className="text-sm text-muted-foreground mt-1">Stock stmt, DP stmt, Utilization cert, GST returns, Insurance</p>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-indigo-400 flex-shrink-0 mt-2" />
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">✓</div>
                  <div className="flex-1">
                    <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-green-300">
                      <h4 className="font-semibold text-green-900">CMA & Annual Review</h4>
                      <p className="text-sm text-muted-foreground mt-1">Credit Monitoring Arrangement | 3-5 year projections | Annual renewal</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Calendar Tab */}
        <TabsContent value="calendar" className="space-y-4">
          {/* Filters */}
          <Card className="p-4">
            <div className="flex items-center gap-4">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Filter by Compliance Type</label>
                  <Select value={selectedCompliance} onValueChange={setSelectedCompliance}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select compliance type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Compliance Types</SelectItem>
                      <SelectItem value="TDS">TDS Management</SelectItem>
                      <SelectItem value="GST">GST Management</SelectItem>
                      <SelectItem value="Income Tax">Income Tax</SelectItem>
                      <SelectItem value="Import/Export">Import/Export</SelectItem>
                      <SelectItem value="LC Management">LC Management</SelectItem>
                      <SelectItem value="Bank Limit">Bank Limit & Stock</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Select Month</label>
                  <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select month" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024-12">December 2024</SelectItem>
                      <SelectItem value="2025-01">January 2025</SelectItem>
                      <SelectItem value="2025-02">February 2025</SelectItem>
                      <SelectItem value="2025-03">March 2025</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </Card>

          {/* Upcoming Deadlines Alert */}
          {upcomingDeadlines.length > 0 && (
            <Card className="p-4 bg-orange-50 border-2 border-orange-200">
              <div className="flex items-start gap-3">
                <Bell className="h-5 w-5 text-orange-600 mt-1" />
                <div className="flex-1">
                  <h3 className="font-semibold text-orange-900">Upcoming Deadlines (Next 7 Days)</h3>
                  <div className="mt-3 space-y-2">
                    {upcomingDeadlines.map((item) => (
                      <div key={item.id} className="flex items-center justify-between bg-white p-3 rounded-lg border">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${getPriorityColor(item.priority)}`} />
                          <div>
                            <p className="font-medium text-sm">{item.title}</p>
                            <p className="text-xs text-muted-foreground">Due: {new Date(item.dueDate).toLocaleDateString('en-IN')}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Overdue Items Alert */}
          {overdueItems.length > 0 && (
            <Card className="p-4 bg-red-50 border-2 border-red-200">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-red-600 mt-1" />
                <div className="flex-1">
                  <h3 className="font-semibold text-red-900">Overdue Items - Immediate Action Required!</h3>
                  <div className="mt-3 space-y-2">
                    {overdueItems.map((item) => (
                      <div key={item.id} className="flex items-center justify-between bg-white p-3 rounded-lg border-2 border-red-300">
                        <div className="flex items-center gap-3">
                          <AlertTriangle className="h-4 w-4 text-red-600" />
                          <div>
                            <p className="font-medium text-sm text-red-900">{item.title}</p>
                            <p className="text-xs text-red-600">Was due: {new Date(item.dueDate).toLocaleDateString('en-IN')}</p>
                          </div>
                        </div>
                        <Badge className="bg-red-600 text-white">OVERDUE</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Compliance Calendar Table */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold">Compliance Calendar - All Due Dates</h2>
                <p className="text-sm text-muted-foreground">
                  Showing {filteredCompliance.length} compliance items
                  {selectedCompliance !== 'all' && ` for ${selectedCompliance}`}
                </p>
              </div>
              <Button variant="outline" onClick={() => handleDownloadReport('Compliance Calendar')}>
                <Download className="h-4 w-4 mr-2" />
                Export Calendar
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3">Priority</th>
                    <th className="text-left p-3">Compliance Type</th>
                    <th className="text-left p-3">Compliance Item</th>
                    <th className="text-left p-3">Due Date</th>
                    <th className="text-left p-3">Amount</th>
                    <th className="text-left p-3">Status</th>
                    <th className="text-left p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCompliance.map((item) => {
                    const Icon = getComplianceIcon(item.type);
                    return (
                      <tr key={item.id} className="border-b hover:bg-muted/50">
                        <td className="p-3">
                          <div className={`w-3 h-3 rounded-full ${getPriorityColor(item.priority)}`} title={item.priority} />
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <Icon className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm font-medium">{item.type}</span>
                          </div>
                        </td>
                        <td className="p-3">
                          <p className="font-medium">{item.title}</p>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="font-mono text-sm">
                              {new Date(item.dueDate).toLocaleDateString('en-IN', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric'
                              })}
                            </span>
                          </div>
                        </td>
                        <td className="p-3">
                          <span className="font-semibold text-sm">{item.amount}</span>
                        </td>
                        <td className="p-3">
                          <Badge className={getStatusColor(item.status)}>
                            {item.status}
                          </Badge>
                        </td>
                        <td className="p-3">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewDetails(item.title)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Summary by Type */}
          <Card className="p-6">
            <h3 className="font-bold text-lg mb-4">Compliance Summary by Type</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {['TDS', 'GST', 'Income Tax', 'Import/Export', 'LC Management', 'Bank Limit'].map((type) => {
                const typeItems = complianceDueDates.filter(item => item.type === type);
                const completed = typeItems.filter(item => item.status === 'Completed').length;
                const pending = typeItems.filter(item => item.status === 'Pending').length;
                const overdue = typeItems.filter(item => item.status === 'Overdue').length;
                const Icon = getComplianceIcon(type);

                return (
                  <Card key={type} className="p-4 border-2">
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className="h-5 w-5 text-blue-600" />
                      <h4 className="font-semibold">{type}</h4>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total:</span>
                        <span className="font-semibold">{typeItems.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-600">Completed:</span>
                        <span className="font-semibold text-green-600">{completed}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-yellow-600">Pending:</span>
                        <span className="font-semibold text-yellow-600">{pending}</span>
                      </div>
                      {overdue > 0 && (
                        <div className="flex justify-between">
                          <span className="text-red-600">Overdue:</span>
                          <span className="font-semibold text-red-600">{overdue}</span>
                        </div>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
