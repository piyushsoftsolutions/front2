import { useState } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { Alert, AlertDescription } from "./ui/alert";
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  FileText,
  Users,
  Receipt,
  Calendar,
  AlertTriangle,
  LayoutDashboard,
  Package,
  ShoppingCart,
  FileCheck,
  Wallet,
  Activity,
  BarChart3,
  PieChart,
  Calculator,
  Building2,
  ShieldCheck,
  IndianRupee,
  CreditCard,
  BookOpen,
  FileBarChart,
  ClipboardList,
  Archive,
  Boxes,
  ChevronRight,
  ArrowRight,
  FileSpreadsheet,
  Coins,
  TrendingDownIcon,
  UserCheck,
  X
} from "lucide-react";

interface DashboardProps {
  onNavigate: (module: string, subModule?: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const [showGuestBanner, setShowGuestBanner] = useState(() => {
    const session = localStorage.getItem('erpSession');
    if (session) {
      try {
        const { user } = JSON.parse(session);
        return user?.id === 'guest-user';
      } catch {
        return false;
      }
    }
    return false;
  });

  const stats = [
    {
      title: "Total Revenue",
      value: "₹12,45,920",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-600",
      gradient: "from-green-500 to-green-600",
      onClick: () => onNavigate('reports', 'profit-loss')
    },
    {
      title: "Outstanding Invoices",
      value: "₹1,84,290",
      change: "+3.2%",
      trend: "up",
      icon: FileText,
      color: "text-blue-600",
      gradient: "from-blue-500 to-blue-600",
      onClick: () => onNavigate('invoices')
    },
    {
      title: "Monthly Expenses",
      value: "₹3,21,450",
      change: "-8.1%",
      trend: "down",
      icon: Receipt,
      color: "text-red-600",
      gradient: "from-red-500 to-red-600",
      onClick: () => onNavigate('vouchers')
    },
    {
      title: "Active Customers",
      value: "247",
      change: "+5.4%",
      trend: "up",
      icon: Users,
      color: "text-purple-600",
      gradient: "from-purple-500 to-purple-600",
      onClick: () => onNavigate('customers')
    }
  ];

  const quickAccessModules = [
    { name: "Invoices", icon: FileText, color: "text-blue-600", bg: "bg-blue-100", module: "invoices", count: 156 },
    { name: "Vouchers", icon: Receipt, color: "text-green-600", bg: "bg-green-100", module: "vouchers", count: 284 },
    { name: "Customers", icon: Users, color: "text-purple-600", bg: "bg-purple-100", module: "customers", count: 247 },
    { name: "Suppliers", icon: Building2, color: "text-orange-600", bg: "bg-orange-100", module: "suppliers", count: 89 },
    { name: "Products", icon: Package, color: "text-teal-600", bg: "bg-teal-100", module: "products", count: 432 },
    { name: "Accounts", icon: Wallet, color: "text-indigo-600", bg: "bg-indigo-100", module: "accounts", count: 145 },
    { name: "Purchase Orders", icon: ShoppingCart, color: "text-cyan-600", bg: "bg-cyan-100", module: "purchase-orders", count: 67 },
    { name: "Sales Orders", icon: FileCheck, color: "text-pink-600", bg: "bg-pink-100", module: "sales-orders", count: 92 },
  ];

  const recentInvoices = [
    { id: "INV-001", customer: "Acme Corporation", amount: "₹2,45,000", status: "paid", dueDate: "2024-01-15" },
    { id: "INV-002", customer: "Tech Solutions Ltd", amount: "₹1,89,000", status: "pending", dueDate: "2024-01-20" },
    { id: "INV-003", customer: "Global Industries", amount: "₹3,20,000", status: "overdue", dueDate: "2024-01-10" },
    { id: "INV-004", customer: "Digital Agency Pro", amount: "₹87,500", status: "draft", dueDate: "2024-01-25" },
  ];

  const upcomingPayments = [
    { vendor: "ABC Suppliers", amount: "₹45,000", dueDate: "2024-01-18", type: "expense" },
    { vendor: "Software License", amount: "₹1,20,000", dueDate: "2024-01-20", type: "subscription" },
    { vendor: "Utilities Bill", amount: "₹32,000", dueDate: "2024-01-22", type: "utility" },
  ];

  // Financial Reports
  const financialReports = [
    { id: "trial-balance", name: "Trial Balance", icon: FileCheck, color: "text-blue-600" },
    { id: "profit-loss", name: "Profit & Loss", icon: TrendingUp, color: "text-green-600" },
    { id: "balance-sheet", name: "Balance Sheet", icon: FileBarChart, color: "text-purple-600" },
    { id: "cash-flow", name: "Cash Flow", icon: Wallet, color: "text-emerald-600" },
    { id: "fund-flow", name: "Fund Flow", icon: Activity, color: "text-indigo-600" },
    { id: "ratio-analysis", name: "Ratio Analysis", icon: Calculator, color: "text-amber-600" }
  ];

  // Inventory Reports
  const inventoryReports = [
    { id: "stock-summary", name: "Stock Summary", icon: Package, color: "text-orange-600" },
    { id: "stock-movement", name: "Stock Movement", icon: Activity, color: "text-teal-600" },
    { id: "reorder-status", name: "Reorder Status", icon: AlertTriangle, color: "text-red-600" },
    { id: "godown-summary", name: "Godown Summary", icon: Building2, color: "text-cyan-600" },
  ];

  // Accounting Reports
  const accountingReports = [
    { id: "day-book", name: "Day Book", icon: BookOpen, color: "text-blue-600" },
    { id: "ledger", name: "Ledger", icon: FileText, color: "text-green-600" },
    { id: "cash-bank-book", name: "Cash/Bank Book", icon: Wallet, color: "text-emerald-600" },
    { id: "sales-purchase-register", name: "Sales & Purchase", icon: FileBarChart, color: "text-cyan-600" },
  ];

  // Statutory Reports
  const statutoryReports = [
    { id: "gst-summary", name: "GST Summary", icon: Receipt, color: "text-blue-600" },
    { id: "tds-report", name: "TDS Report", icon: IndianRupee, color: "text-amber-600" },
    { id: "bank-reconciliation", name: "Bank Reconciliation", icon: FileCheck, color: "text-blue-600" },
    { id: "audit-trail", name: "Audit Trail", icon: ShieldCheck, color: "text-blue-600" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "overdue": return "bg-red-100 text-red-800";
      case "draft": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Guest Mode Banner */}
      {showGuestBanner && (
        <Alert className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-300">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3">
              <UserCheck className="h-5 w-5 text-blue-600 mt-0.5" />
              <div className="flex-1">
                <AlertDescription className="text-blue-900">
                  <span className="font-semibold">Guest Mode Active</span> - You have full administrator access without authentication. 
                  <span className="block mt-1 text-sm text-blue-700">
                    Perfect for exploring features! All changes are temporary and will be lost on logout.
                  </span>
                </AlertDescription>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowGuestBanner(false)}
              className="h-6 w-6 p-0 hover:bg-blue-100"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </Alert>
      )}

      {/* Header */}
      <div className="relative">
        <div className="flex items-center space-x-4 mb-6">
          <div className="p-3 saffron-gradient rounded-xl shadow-lg">
            <LayoutDashboard className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-1">Dashboard</h2>
            <p className="text-muted-foreground">नमस्ते! Welcome back to your business overview</p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-24 h-1 bg-gradient-to-r from-primary via-warm-amber to-golden-yellow rounded-full"></div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown;
          
          return (
            <Card 
              key={stat.title} 
              className="traditional-card p-6 hover:shadow-xl transition-all duration-300 group cursor-pointer"
              onClick={stat.onClick}
            >
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.title}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  <div className="flex items-center mt-3 space-x-2">
                    <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${stat.trend === "up" ? "bg-green-100" : "bg-red-100"}`}>
                      <TrendIcon className={`h-3 w-3 ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`} />
                      <span className={`text-xs font-medium ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                        {stat.change}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">vs last month</span>
                  </div>
                </div>
                <div className={`p-4 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}>
                  <Icon className="h-7 w-7 text-white" />
                </div>
              </div>
              <div className="mt-4 h-1 bg-gradient-to-r from-primary/20 via-warm-amber/30 to-golden-yellow/20 rounded-full"></div>
            </Card>
          );
        })}
      </div>

      {/* Quick Access Modules */}
      <Card className="traditional-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 saffron-gradient rounded-lg shadow-md">
              <LayoutDashboard className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Quick Access</h3>
          </div>
          <Badge className="bg-primary/10 text-primary border-primary/20 font-medium">
            {quickAccessModules.length} modules
          </Badge>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {quickAccessModules.map((module) => {
            const Icon = module.icon;
            return (
              <button
                key={module.name}
                onClick={() => onNavigate(module.module)}
                className="flex flex-col items-center p-4 rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-200 hover:shadow-lg bg-gradient-to-br from-white to-cream/30 group"
              >
                <div className={`p-3 rounded-xl ${module.bg} group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className={`h-6 w-6 ${module.color}`} />
                </div>
                <span className="text-xs font-medium text-foreground mt-2 text-center">{module.name}</span>
                <Badge variant="outline" className="mt-1 text-xs">{module.count}</Badge>
              </button>
            );
          })}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Invoices */}
        <Card className="lg:col-span-2 traditional-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 saffron-gradient rounded-lg shadow-md">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Recent Invoices</h3>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate('invoices')}
              className="gap-2"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-3">
            {recentInvoices.map((invoice, index) => (
              <div 
                key={invoice.id} 
                className="flex items-center justify-between p-4 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-200 hover:shadow-md bg-gradient-to-r from-white to-cream/30 cursor-pointer"
                onClick={() => onNavigate('invoices')}
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
                    <FileText className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{invoice.id}</p>
                    <p className="text-sm text-muted-foreground font-medium">{invoice.customer}</p>
                  </div>
                </div>
                <div className="text-right space-y-2">
                  <p className="font-bold text-lg text-foreground">{invoice.amount}</p>
                  <div className="flex items-center space-x-2">
                    <Badge className={`${getStatusColor(invoice.status)} font-medium shadow-sm`}>
                      {invoice.status}
                    </Badge>
                    <span className="text-xs text-muted-foreground font-medium">Due: {invoice.dueDate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Payments */}
        <Card className="traditional-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg shadow-md">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Upcoming Payments</h3>
            </div>
            <div className="p-2 bg-orange-100 rounded-lg">
              <AlertTriangle className="h-4 w-4 text-orange-600" />
            </div>
          </div>
          <div className="space-y-3">
            {upcomingPayments.map((payment, index) => (
              <div 
                key={index} 
                className="flex items-center justify-between p-4 rounded-xl border border-border/50 hover:border-orange-300 transition-all duration-200 hover:shadow-md bg-gradient-to-r from-white to-orange-50/30 cursor-pointer"
                onClick={() => onNavigate('vouchers')}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200">
                    <Receipt className="h-4 w-4 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{payment.vendor}</p>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{payment.type}</p>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-sm font-bold text-foreground">{payment.amount}</p>
                  <p className="text-xs text-muted-foreground font-medium">{payment.dueDate}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Reports Quick Access */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Financial Reports */}
        <Card className="traditional-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md">
                <FileBarChart className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Financial Reports</h3>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate('reports', 'financial')}
              className="gap-2"
            >
              View All
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {financialReports.map((report) => {
              const Icon = report.icon;
              return (
                <button
                  key={report.id}
                  onClick={() => onNavigate('reports', report.id)}
                  className="flex items-center space-x-3 p-3 rounded-lg border border-border/50 hover:border-primary/50 transition-all duration-200 hover:shadow-md bg-gradient-to-r from-white to-cream/20 group text-left"
                >
                  <Icon className={`h-5 w-5 ${report.color} group-hover:scale-110 transition-transform`} />
                  <span className="text-sm font-medium text-foreground">{report.name}</span>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Inventory Reports */}
        <Card className="traditional-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg shadow-md">
                <Package className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Inventory Reports</h3>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate('reports', 'inventory')}
              className="gap-2"
            >
              View All
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {inventoryReports.map((report) => {
              const Icon = report.icon;
              return (
                <button
                  key={report.id}
                  onClick={() => onNavigate('reports', report.id)}
                  className="flex items-center space-x-3 p-3 rounded-lg border border-border/50 hover:border-primary/50 transition-all duration-200 hover:shadow-md bg-gradient-to-r from-white to-cream/20 group text-left"
                >
                  <Icon className={`h-5 w-5 ${report.color} group-hover:scale-110 transition-transform`} />
                  <span className="text-sm font-medium text-foreground">{report.name}</span>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Accounting Reports */}
        <Card className="traditional-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-md">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Accounting Reports</h3>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate('reports', 'accounting')}
              className="gap-2"
            >
              View All
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {accountingReports.map((report) => {
              const Icon = report.icon;
              return (
                <button
                  key={report.id}
                  onClick={() => onNavigate('reports', report.id)}
                  className="flex items-center space-x-3 p-3 rounded-lg border border-border/50 hover:border-primary/50 transition-all duration-200 hover:shadow-md bg-gradient-to-r from-white to-cream/20 group text-left"
                >
                  <Icon className={`h-5 w-5 ${report.color} group-hover:scale-110 transition-transform`} />
                  <span className="text-sm font-medium text-foreground">{report.name}</span>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Statutory Reports */}
        <Card className="traditional-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-md">
                <ShieldCheck className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Statutory & Audit</h3>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onNavigate('reports', 'statutory')}
              className="gap-2"
            >
              View All
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {statutoryReports.map((report) => {
              const Icon = report.icon;
              return (
                <button
                  key={report.id}
                  onClick={() => onNavigate('reports', report.id)}
                  className="flex items-center space-x-3 p-3 rounded-lg border border-border/50 hover:border-primary/50 transition-all duration-200 hover:shadow-md bg-gradient-to-r from-white to-cream/20 group text-left"
                >
                  <Icon className={`h-5 w-5 ${report.color} group-hover:scale-110 transition-transform`} />
                  <span className="text-sm font-medium text-foreground">{report.name}</span>
                </button>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Cash Flow Overview */}
      <Card className="traditional-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-md">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Cash Flow Overview</h3>
          </div>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => onNavigate('reports', 'cash-flow')}
            className="gap-2"
          >
            View Report
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-foreground flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>Revenue</span>
              </span>
              <span className="text-lg font-bold text-green-600">₹12,45,920</span>
            </div>
            <Progress value={75} className="h-3 bg-green-100" />
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-foreground flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span>Expenses</span>
              </span>
              <span className="text-lg font-bold text-red-600">₹3,21,450</span>
            </div>
            <Progress value={25} className="h-3 bg-red-100" />
          </div>
          
          <div className="flex justify-between items-center pt-4 border-t border-border/50 bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl">
            <span className="text-lg font-bold text-foreground">Net Profit</span>
            <span className="text-2xl font-bold text-green-600">₹9,24,470</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
