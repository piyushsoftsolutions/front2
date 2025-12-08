import {
  FileText,
  TrendingUp,
  Package,
  DollarSign,
  Receipt,
  Users,
  BarChart3,
  Building2,
  ShieldCheck,
  Search,
  Printer,
  Download,
  Calendar,
  Filter,
  FileBarChart,
  Coins,
  Wallet,
  Archive,
  Boxes,
  Activity,
  AlertCircle,
  ClipboardList,
  BookOpen,
  FileCheck,
  IndianRupee,
  CreditCard,
  FileSpreadsheet,
  PieChart,
  Calculator
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { useIndustryConfig } from "../hooks/useIndustryConfig";
import { useNavigate } from "react-router-dom";

// Import report components
import { TrialBalanceReport } from "./reports/TrialBalanceReportEnhanced";
import { ProfitLossReport } from "./reports/ProfitLossReportEnhanced";
import { BalanceSheetReport } from "./reports/BalanceSheetReport";
import { CashFlowReport } from "./reports/CashFlowReport";
import { DayBookReport } from "./reports/DayBookReport";
import { LedgerReport } from "./reports/LedgerReport";
import { StockSummaryReport } from "./reports/StockSummaryReport";
import { GSTReport } from "./reports/GSTReport";
import { TDSReport } from "./reports/TDSReport";
import { BankReconciliationReport } from "./reports/BankReconciliationReport";
import { ChequeRegisterReport } from "./reports/ChequeRegisterReport";
import { AuditTrailReport } from "./reports/AuditTrailReport";
import { CostCentreReport } from "./reports/CostCentreReport";
import { GenericReport } from "./reports/GenericReport";
import { VoucherViewReport } from "./reports/VoucherViewReport";
import { SalesPurchaseRegisterReport } from "./reports/SalesPurchaseRegisterReport";
import { CashBankBookReport } from "./reports/CashBankBookReport";
import { GroupSummaryReport } from "./reports/GroupSummaryReport";
import { FundFlowReport } from "./reports/FundFlowReport";
import { ReceiptsPaymentsReport } from "./reports/ReceiptsPaymentsReport";
import { RatioAnalysisReport } from "./reports/RatioAnalysisReport";
import { ContraRegisterReport } from "./reports/ContraRegisterReport";
import { JournalRegisterReport } from "./reports/JournalRegisterReport";
import { StockMovementReport } from "./reports/StockMovementReport";
import { OutstandingReport } from "./reports/OutstandingReport";
import { AgeingAnalysisReport } from "./reports/AgeingAnalysisReport";
import { InventoryAgeingReport } from "./reports/InventoryAgeingReport";
import { GodownSummaryReport } from "./reports/GodownSummaryReport";
import { StockGroupReport } from "./reports/StockGroupReport";
import { BatchWiseReport } from "./reports/BatchWiseReport";
import { ReorderStatusReport } from "./reports/ReorderStatusReport";
import { BudgetVarianceReport } from "./reports/BudgetVarianceReport";
import { VoucherTypeAnalysisReport } from "./reports/VoucherTypeAnalysisReport";
import { FinancialOverviewReport } from "./reports/FinancialOverviewReport";
import { CostCategoryReport } from "./reports/CostCategoryReport";
import { ScenarioManagementReport } from "./reports/ScenarioManagementReport";

interface ComprehensiveReportsProps {
  // Add any props needed for data
}

export function ComprehensiveReports({}: ComprehensiveReportsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [reportCategory, setReportCategory] = useState<string>("financial");
  const [drillDownData, setDrillDownData] = useState<any>(null);
  const [reportHistory, setReportHistory] = useState<Array<{report: string, data: any}>>([]);
  const { isReportVisible } = useIndustryConfig();
  const navigate = useNavigate();

  // Financial Reports List
  const financialReports = [
    { id: "trial-balance", name: "Trial Balance", icon: FileCheck, description: "Summarizes all ledger balances", color: "text-blue-600" },
    { id: "profit-loss", name: "Profit & Loss Account", icon: TrendingUp, description: "Income vs expenses analysis", color: "text-green-600" },
    { id: "balance-sheet", name: "Balance Sheet", icon: FileBarChart, description: "Assets, liabilities and capital", color: "text-purple-600" },
    { id: "cash-flow", name: "Cash Flow Statement", icon: Wallet, description: "Cash inflows and outflows", color: "text-emerald-600" },
    { id: "fund-flow", name: "Fund Flow Statement", icon: Activity, description: "Source and application of funds", color: "text-indigo-600" },
    { id: "ratio-analysis", name: "Ratio Analysis", icon: Calculator, description: "Financial ratios and metrics", color: "text-amber-600" }
  ];

  // Inventory Reports List
  const inventoryReports = [
    { id: "stock-summary", name: "Stock Summary", icon: Package, description: "Stock-in-hand quantity and value", color: "text-orange-600" },
    { id: "godown-summary", name: "Godown Summary", icon: Building2, description: "Location-wise stock report", color: "text-cyan-600" },
    { id: "stock-movement", name: "Stock Item Movement", icon: Activity, description: "Inward and outward movement", color: "text-teal-600" },
    { id: "stock-group", name: "Stock Group Summary", icon: Boxes, description: "Category-wise stock summary", color: "text-lime-600" },
    { id: "batch-wise", name: "Batch-Wise Summary", icon: Archive, description: "Batch-controlled items", color: "text-sky-600" },
    { id: "reorder-status", name: "Reorder Status Report", icon: AlertCircle, description: "Items needing reordering", color: "text-red-600" },
    { id: "ageing-analysis", name: "Ageing Analysis", icon: Calendar, description: "Inventory holding period", color: "text-yellow-600" }
  ];

  // Accounting Reports List
  const accountingReports = [
    { id: "day-book", name: "Day Book", icon: BookOpen, description: "All transactions for date range", color: "text-blue-600" },
    { id: "ledger", name: "Ledger", icon: FileText, description: "Individual ledger account", color: "text-green-600" },
    { id: "group-summary", name: "Group Summary", icon: ClipboardList, description: "Summarized ledger group view", color: "text-purple-600" },
    { id: "cash-bank-book", name: "Cash/Bank Book", icon: Wallet, description: "Cash or bank ledger entries", color: "text-emerald-600" },
    { id: "receipts-payments", name: "Receipts & Payments", icon: Receipt, description: "All receipts and payments", color: "text-indigo-600" },
    { id: "contra-register", name: "Contra Register", icon: CreditCard, description: "Cash-bank transfer entries", color: "text-amber-600" },
    { id: "journal-register", name: "Journal Register", icon: FileSpreadsheet, description: "All journal voucher entries", color: "text-orange-600" },
    { id: "sales-purchase-register", name: "Sales & Purchase Register", icon: FileBarChart, description: "All sales and purchase entries", color: "text-cyan-600" },
    { id: "outstanding-report", name: "Outstanding Report", icon: TrendingUp, description: "Receivables and payables tracking", color: "text-rose-600" },
    { id: "ageing-report", name: "Ageing Analysis", icon: Calendar, description: "Age-wise outstanding analysis", color: "text-amber-600" }
  ];

  // Statutory Reports List
  const statutoryReports = [
    { id: "gst-summary", name: "GST Summary", icon: Receipt, description: "GST payable/receivable overview", color: "text-blue-600" },
    { id: "gstr-1", name: "GSTR-1", icon: FileCheck, description: "Outward supplies return", color: "text-green-600" },
    { id: "gstr-2", name: "GSTR-2", icon: FileCheck, description: "Inward supplies return", color: "text-purple-600" },
    { id: "gstr-3b", name: "GSTR-3B", icon: FileCheck, description: "Monthly summary return", color: "text-emerald-600" },
    { id: "hsn-sac", name: "HSN/SAC Summary", icon: ClipboardList, description: "Item/service classification", color: "text-indigo-600" },
    { id: "tds-report", name: "TDS/TCS Reports", icon: IndianRupee, description: "Tax deducted/collected at source", color: "text-amber-600" },
    { id: "tds-management", name: "TDS Management", icon: ShieldCheck, description: "Complete TDS Payment, Pendency & Returns", color: "text-red-600", isSpecial: true },
    { id: "income-tax-management", name: "Income Tax Management", icon: Calculator, description: "Tax Calculation, Advance Tax, Depreciation & ITR Filing", color: "text-indigo-600", isSpecial: true },
    { id: "eway-bill", name: "e-Way Bill Report", icon: FileText, description: "e-Way bill generation details", color: "text-orange-600" }
  ];

  // Banking Reports List
  const bankingReports = [
    { id: "bank-reconciliation", name: "Bank Reconciliation (BRS)", icon: FileCheck, description: "Match ledger with bank statement", color: "text-blue-600" },
    { id: "cheque-register", name: "Cheque Register", icon: ClipboardList, description: "Issued and received cheques", color: "text-green-600" },
    { id: "deposit-slip", name: "Deposit Slip", icon: Receipt, description: "Printable bank deposit slips", color: "text-purple-600" },
    { id: "payment-advice", name: "Payment Advice", icon: FileText, description: "Vendor payment communication", color: "text-emerald-600" }
  ];

  // MIS Reports List
  const misReports = [
    { id: "financial-overview", name: "Financial Overview", icon: Wallet, description: "Comprehensive assets, investments & liabilities", color: "text-indigo-600" },
    { id: "cost-centre", name: "Cost Centre Reports", icon: PieChart, description: "Department-wise tracking", color: "text-blue-600" },
    { id: "cost-category", name: "Cost Category Summary", icon: BarChart3, description: "Multi-level cost tracking", color: "text-green-600" },
    { id: "budget-variance", name: "Budget Variance Report", icon: Calculator, description: "Actual vs budgeted financials", color: "text-purple-600" },
    { id: "scenario-management", name: "Scenario Management", icon: Activity, description: "Forecasting and projections", color: "text-emerald-600" }
  ];

  // Audit Reports List
  const auditReports = [
    { id: "audit-trail", name: "Audit Trail", icon: ShieldCheck, description: "Track all voucher changes", color: "text-blue-600" },
    { id: "verification", name: "Verification Reports", icon: FileCheck, description: "Identify discrepancies", color: "text-green-600" },
    { id: "voucher-analysis", name: "Voucher Types Analysis", icon: FileBarChart, description: "Transaction type analysis", color: "text-purple-600" }
  ];

  const allReports = {
    financial: financialReports,
    inventory: inventoryReports,
    accounting: accountingReports,
    statutory: statutoryReports,
    banking: bankingReports,
    mis: misReports,
    audit: auditReports
  };

  const getCategoryReports = () => {
    return allReports[reportCategory as keyof typeof allReports] || [];
  };

  const filteredReports = getCategoryReports().filter(report =>
    report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDrillDown = (targetReport: string, data: any) => {
    // Save current state to history
    if (selectedReport) {
      setReportHistory(prev => [...prev, { report: selectedReport, data: drillDownData }]);
    }
    // Navigate to new report with data
    setSelectedReport(targetReport);
    setDrillDownData(data);
  };

  const handleDrillUp = () => {
    if (reportHistory.length > 0) {
      const previous = reportHistory[reportHistory.length - 1];
      setSelectedReport(previous.report);
      setDrillDownData(previous.data);
      setReportHistory(prev => prev.slice(0, -1));
    } else {
      setSelectedReport(null);
      setDrillDownData(null);
    }
  };

  const handleCloseReport = () => {
    setSelectedReport(null);
    setDrillDownData(null);
    setReportHistory([]);
  };

  const renderReportComponent = () => {
    // Get report details for generic fallback
    const getReportDetails = () => {
      const allReportsFlat = Object.values(allReports).flat();
      const report = allReportsFlat.find(r => r.id === selectedReport);
      return report || { name: "Report", description: "" };
    };

    switch (selectedReport) {
      // Financial Reports
      case "trial-balance":
        return <TrialBalanceReport 
          onClose={handleCloseReport} 
          onDrillDown={handleDrillDown}
        />;
      case "profit-loss":
        return <ProfitLossReport 
          onClose={handleCloseReport}
          onDrillDown={handleDrillDown}
        />;
      case "balance-sheet":
        return <BalanceSheetReport 
          onClose={handleCloseReport}
          onDrillDown={handleDrillDown}
        />;
      case "cash-flow":
        return <CashFlowReport onClose={handleCloseReport} />;
      case "fund-flow":
        return <FundFlowReport onClose={handleCloseReport} />;
      case "ratio-analysis":
        return <RatioAnalysisReport onClose={handleCloseReport} />;
      
      // Inventory Reports
      case "stock-summary":
        return <StockSummaryReport onClose={handleCloseReport} />;
      case "stock-movement":
        return <StockMovementReport onClose={handleCloseReport} />;
      case "godown-summary":
        return <GodownSummaryReport onClose={handleCloseReport} />;
      case "stock-group":
        return <StockGroupReport onClose={handleCloseReport} />;
      case "batch-wise":
        return <BatchWiseReport onClose={handleCloseReport} />;
      case "reorder-status":
        return <ReorderStatusReport onClose={handleCloseReport} />;
      case "ageing-analysis":
        return <InventoryAgeingReport onClose={handleCloseReport} />; 
      
      // Accounting Reports
      case "day-book":
        return <DayBookReport 
          onClose={handleCloseReport} 
          onDrillDown={handleDrillDown}
        />;
      case "ledger":
        return <LedgerReport 
          onClose={reportHistory.length > 0 ? handleDrillUp : handleCloseReport}
          onDrillDown={handleDrillDown}
          accountData={drillDownData}
        />;
      case "group-summary":
        return <GroupSummaryReport 
          onClose={handleCloseReport}
          onDrillDown={handleDrillDown}
        />;
      case "cash-bank-book":
        return <CashBankBookReport 
          onClose={handleCloseReport}
          onDrillDown={handleDrillDown}
        />;
      case "sales-purchase-register":
        return <SalesPurchaseRegisterReport 
          onClose={handleCloseReport}
          onDrillDown={handleDrillDown}
        />;
      case "receipts-payments":
        return <ReceiptsPaymentsReport 
          onClose={handleCloseReport}
          onDrillDown={handleDrillDown}
        />;
      case "contra-register":
        return <ContraRegisterReport 
          onClose={handleCloseReport}
          onDrillDown={handleDrillDown}
        />;
      case "journal-register":
        return <JournalRegisterReport 
          onClose={handleCloseReport}
          onDrillDown={handleDrillDown}
        />;
      case "outstanding-report":
        return <OutstandingReport onClose={handleCloseReport} />;
      case "ageing-report":
        return <AgeingAnalysisReport onClose={handleCloseReport} />;
      
      // Statutory Reports
      case "gst-summary":
      case "gstr-1":
      case "gstr-2":
      case "gstr-3b":
      case "hsn-sac":
        return <GSTReport type={selectedReport} onClose={handleCloseReport} />;
      case "tds-report":
        return <TDSReport onClose={handleCloseReport} />;
      case "tds-management":
      case "eway-bill":
        const statReport = getReportDetails();
        return <GenericReport title={statReport.name} description={statReport.description} onClose={handleCloseReport} />;
      case "income-tax-management":
        const statReport3 = getReportDetails();
        return <GenericReport title={statReport3.name} description={statReport3.description} onClose={handleCloseReport} />;
      case "eway-bill":
        const statReport2 = getReportDetails();
        return <GenericReport title={statReport2.name} description={statReport2.description} onClose={handleCloseReport} />;
      // Banking Reports
      case "bank-reconciliation":
        return <BankReconciliationReport onClose={handleCloseReport} />;
      case "cheque-register":
        return <ChequeRegisterReport onClose={handleCloseReport} />;
      case "deposit-slip":
      case "payment-advice":
        const bankReport = getReportDetails();
        return <GenericReport title={bankReport.name} description={bankReport.description} onClose={handleCloseReport} />;
      
      // MIS Reports
      case "financial-overview":
        return <FinancialOverviewReport onClose={handleCloseReport} onPrint={() => window.print()} onExport={() => {}} />;
      case "cost-centre":
        return <CostCentreReport onClose={handleCloseReport} />;
      case "budget-variance":
        return <BudgetVarianceReport onClose={handleCloseReport} />;
      case "cost-category":
        return <CostCategoryReport onClose={handleCloseReport} />;
      case "scenario-management":
        return <ScenarioManagementReport onClose={handleCloseReport} />;
      
      // Audit Reports
      case "audit-trail":
        return <AuditTrailReport onClose={handleCloseReport} />;
      case "voucher-analysis":
        return <VoucherTypeAnalysisReport onClose={handleCloseReport} />;
      case "verification":
        const auditReport = getReportDetails();
        return <GenericReport title={auditReport.name} description={auditReport.description} onClose={handleCloseReport} />;
      
      // Voucher View
      case "voucher":
        return <VoucherViewReport 
          onClose={reportHistory.length > 0 ? handleDrillUp : handleCloseReport}
          voucherData={drillDownData}
        />;
      
      default:
        return <GenericReport title="Report" description="Report details" onClose={handleCloseReport} />;
    }
  };

  if (selectedReport) {
    return renderReportComponent();
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="p-3 saffron-gradient rounded-xl shadow-lg">
            <BarChart3 className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-foreground">Reports & Analytics</h2>
            <p className="text-muted-foreground">रिपोर्ट और विश्लेषण | Comprehensive business reports and statements</p>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search reports..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </Card>

      {/* Report Categories Tabs */}
      <Tabs value={reportCategory} onValueChange={setReportCategory} className="w-full">
        <TabsList className="grid grid-cols-7 w-full">
          <TabsTrigger value="financial" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Financial
          </TabsTrigger>
          <TabsTrigger value="inventory" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            Inventory
          </TabsTrigger>
          <TabsTrigger value="accounting" className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            Accounting
          </TabsTrigger>
          <TabsTrigger value="statutory" className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" />
            Statutory
          </TabsTrigger>
          <TabsTrigger value="banking" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            Banking
          </TabsTrigger>
          <TabsTrigger value="mis" className="flex items-center gap-2">
            <PieChart className="h-4 w-4" />
            MIS
          </TabsTrigger>
          <TabsTrigger value="audit" className="flex items-center gap-2">
            <FileCheck className="h-4 w-4" />
            Audit
          </TabsTrigger>
        </TabsList>

        {/* Reports Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredReports.map((report) => {
            const IconComponent = report.icon;
            return (
              <Card
                key={report.id}
                className="traditional-card p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group"
                onClick={() => {
                  // Special handling for TDS Management - navigate to separate page
                  if (report.id === 'tds-management') {
                    navigate('/tds-management');
                  } else if (report.id === 'income-tax-management') {
                    navigate('/income-tax-management');
                  } else {
                    setSelectedReport(report.id);
                  }
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className={`p-2 bg-gradient-to-br from-orange-100 to-amber-100 rounded-lg group-hover:scale-110 transition-transform`}>
                        <IconComponent className={`h-5 w-5 ${report.color}`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{report.name}</h3>
                        {(report as any).isSpecial && (
                          <Badge className="ml-2 bg-red-100 text-red-700 border-red-300">
                            New!
                          </Badge>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{report.description}</p>
                  </div>
                  <div className="flex flex-col gap-2 ml-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-8 w-8 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle print
                      }}
                    >
                      <Printer className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-8 w-8 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle download
                      }}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredReports.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No reports found matching your search</p>
          </div>
        )}
      </Tabs>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="traditional-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Reports</p>
              <p className="text-2xl font-bold">33</p>
            </div>
            <FileText className="h-8 w-8 text-orange-600" />
          </div>
        </Card>
        <Card className="traditional-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Generated Today</p>
              <p className="text-2xl font-bold">8</p>
            </div>
            <Activity className="h-8 w-8 text-green-600" />
          </div>
        </Card>
        <Card className="traditional-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Scheduled</p>
              <p className="text-2xl font-bold">5</p>
            </div>
            <Calendar className="h-8 w-8 text-blue-600" />
          </div>
        </Card>
        <Card className="traditional-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Favorites</p>
              <p className="text-2xl font-bold">12</p>
            </div>
            <ShieldCheck className="h-8 w-8 text-purple-600" />
          </div>
        </Card>
      </div>
    </div>
  );
}