/**
 * Authorization System Demo Page - Comprehensive demonstration
 */

import { useState } from 'react';
import { 
  Shield, 
  UserCheck, 
  UserCog, 
  Settings,
  History,
  AlertTriangle,
  Bell,
  CheckSquare,
  FileText,
  ArrowRight
} from 'lucide-react';
import { TraditionalCard } from '../../components/TraditionalCard';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { 
  MakerEntry, 
  MakerStatus, 
  CheckerDashboard,
  AdminAuthorizationSettings,
  AuditLog,
  ExceptionReport,
  AuthorizationNotifications
} from '../../features/authorization';

export default function AuthorizationDemoPage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="container mx-auto py-6 px-4 space-y-6">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Shield className="h-8 w-8 text-saffron" />
          <h1 className="text-3xl text-saffron">Maker-Checker Authorization System</h1>
        </div>
        <p className="text-muted-foreground">
          Complete authorization workflow with role-based access, approval limits, and comprehensive audit trail
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
          <TabsTrigger value="overview">
            <Shield className="h-4 w-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="maker">
            <UserCheck className="h-4 w-4 mr-2" />
            Maker
          </TabsTrigger>
          <TabsTrigger value="checker">
            <CheckSquare className="h-4 w-4 mr-2" />
            Checker
          </TabsTrigger>
          <TabsTrigger value="admin">
            <UserCog className="h-4 w-4 mr-2" />
            Admin
          </TabsTrigger>
          <TabsTrigger value="audit">
            <History className="h-4 w-4 mr-2" />
            Audit
          </TabsTrigger>
          <TabsTrigger value="exceptions">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Exceptions
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="h-4 w-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="workflow">
            <ArrowRight className="h-4 w-4 mr-2" />
            Workflow
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <Alert className="border-saffron/20 bg-cream/50">
            <Shield className="h-4 w-4 text-saffron" />
            <AlertDescription>
              This is a complete Maker-Checker authorization system for SmartKhata ERP with segregation of duties, 
              approval workflows, and comprehensive audit trails.
            </AlertDescription>
          </Alert>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <TraditionalCard>
              <div className="text-center space-y-3">
                <UserCheck className="h-12 w-12 mx-auto text-saffron" />
                <h3 className="font-medium">Maker Role</h3>
                <p className="text-sm text-muted-foreground">
                  Create and submit transactions for approval. Cannot post transactions to books.
                </p>
                <Badge className="bg-royal-blue/20 text-royal-blue">Create & Submit</Badge>
              </div>
            </TraditionalCard>

            <TraditionalCard>
              <div className="text-center space-y-3">
                <CheckSquare className="h-12 w-12 mx-auto text-forest-green" />
                <h3 className="font-medium">Checker Role</h3>
                <p className="text-sm text-muted-foreground">
                  Review, approve, reject, or send back transactions. Cannot create transactions.
                </p>
                <Badge className="bg-forest-green/10 text-forest-green">Review & Approve</Badge>
              </div>
            </TraditionalCard>

            <TraditionalCard>
              <div className="text-center space-y-3">
                <UserCog className="h-12 w-12 mx-auto text-warm-amber" />
                <h3 className="font-medium">Admin Role</h3>
                <p className="text-sm text-muted-foreground">
                  Configure approval limits, auto-posting rules, and system settings.
                </p>
                <Badge className="bg-warm-amber/20 text-warm-amber">Configure & Control</Badge>
              </div>
            </TraditionalCard>
          </div>

          {/* Status Flow */}
          <TraditionalCard title="Authorization Status Flow" icon={<ArrowRight className="h-5 w-5" />}>
            <div className="flex flex-wrap items-center justify-center gap-3 p-6">
              <Badge className="bg-gray-100 text-gray-700">Draft</Badge>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <Badge className="bg-royal-blue/20 text-royal-blue">Submitted</Badge>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <Badge className="bg-warm-amber/20 text-warm-amber">Pending Approval</Badge>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <div className="flex flex-col gap-2">
                <Badge className="bg-forest-green/10 text-forest-green">Approved</Badge>
                <Badge className="bg-destructive/10 text-destructive">Rejected</Badge>
                <Badge className="bg-royal-blue/20 text-royal-blue">Sent Back</Badge>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <Badge className="bg-forest-green/20 text-forest-green">Posted</Badge>
            </div>
          </TraditionalCard>

          {/* Key Features */}
          <TraditionalCard title="Key Features" icon={<FileText className="h-5 w-5" />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-medium text-saffron">Security & Compliance</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-forest-green mt-1">✓</span>
                    <span>Segregation of duties - Makers cannot approve their own transactions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-forest-green mt-1">✓</span>
                    <span>Mandatory rejection/send-back comments</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-forest-green mt-1">✓</span>
                    <span>Complete audit trail with timestamps and IP addresses</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-forest-green mt-1">✓</span>
                    <span>Multi-level approval based on amount thresholds</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium text-saffron">Smart Automation</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-forest-green mt-1">✓</span>
                    <span>Auto-posting rules for low-risk transactions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-forest-green mt-1">✓</span>
                    <span>Configurable approval limits by transaction type</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-forest-green mt-1">✓</span>
                    <span>Real-time notifications for all stakeholders</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-forest-green mt-1">✓</span>
                    <span>Exception reports for overdue and rejected items</span>
                  </li>
                </ul>
              </div>
            </div>
          </TraditionalCard>

          {/* Quick Navigation */}
          <TraditionalCard title="Quick Navigation">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Button 
                variant="outline" 
                className="h-auto py-4 flex flex-col gap-2"
                onClick={() => setActiveTab('maker')}
              >
                <UserCheck className="h-6 w-6" />
                <span>Maker Dashboard</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-auto py-4 flex flex-col gap-2"
                onClick={() => setActiveTab('checker')}
              >
                <CheckSquare className="h-6 w-6" />
                <span>Checker Dashboard</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-auto py-4 flex flex-col gap-2"
                onClick={() => setActiveTab('admin')}
              >
                <Settings className="h-6 w-6" />
                <span>Admin Settings</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-auto py-4 flex flex-col gap-2"
                onClick={() => setActiveTab('audit')}
              >
                <History className="h-6 w-6" />
                <span>Audit Log</span>
              </Button>
            </div>
            
            {/* New: Series Configuration Link */}
            <div className="mt-4 pt-4 border-t border-sidebar-border">
              <Button 
                variant="default"
                className="w-full saffron-gradient text-white h-auto py-4 flex items-center justify-center gap-3"
                onClick={() => window.location.href = '/series-authorization'}
              >
                <Settings className="h-6 w-6" />
                <div className="flex flex-col items-start">
                  <span className="font-semibold">Series Authorization Configuration</span>
                  <span className="text-xs opacity-90">Configure automatic approval workflows per series</span>
                </div>
                <ArrowRight className="h-5 w-5 ml-auto" />
              </Button>
            </div>
          </TraditionalCard>
        </TabsContent>

        {/* Maker Tab */}
        <TabsContent value="maker">
          <Tabs defaultValue="status">
            <TabsList className="mb-6">
              <TabsTrigger value="status">My Requests</TabsTrigger>
              <TabsTrigger value="create">Create New</TabsTrigger>
            </TabsList>
            <TabsContent value="status">
              <MakerStatus />
            </TabsContent>
            <TabsContent value="create">
              <MakerEntry />
            </TabsContent>
          </Tabs>
        </TabsContent>

        {/* Checker Tab */}
        <TabsContent value="checker">
          <CheckerDashboard />
        </TabsContent>

        {/* Admin Tab */}
        <TabsContent value="admin">
          <AdminAuthorizationSettings />
        </TabsContent>

        {/* Audit Tab */}
        <TabsContent value="audit">
          <AuditLog />
        </TabsContent>

        {/* Exceptions Tab */}
        <TabsContent value="exceptions">
          <ExceptionReport />
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <AuthorizationNotifications userId="user-001" />
        </TabsContent>

        {/* Workflow Tab */}
        <TabsContent value="workflow" className="space-y-6">
          <TraditionalCard title="Complete Workflow Diagram" icon={<ArrowRight className="h-5 w-5" />}>
            <div className="space-y-8 p-6">
              {/* Step 1: Maker Creates */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-royal-blue/20 flex items-center justify-center">
                  <span className="font-bold text-royal-blue">1</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium mb-2">Maker Creates Transaction</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Maker creates a new transaction (invoice, purchase, voucher, etc.) and saves as draft or submits directly for approval.
                  </p>
                  <Badge className="bg-royal-blue/20 text-royal-blue">Status: Draft / Submitted</Badge>
                </div>
              </div>

              <div className="ml-6 border-l-2 border-border h-8" />

              {/* Step 2: Checker Reviews */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-warm-amber/20 flex items-center justify-center">
                  <span className="font-bold text-warm-amber">2</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium mb-2">Checker Reviews</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Checker receives notification and reviews the transaction. Can approve, reject, or send back for revision.
                  </p>
                  <Badge className="bg-warm-amber/20 text-warm-amber">Status: Pending Approval</Badge>
                </div>
              </div>

              <div className="ml-6 border-l-2 border-border h-8" />

              {/* Step 3: Decision */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-forest-green/10 flex items-center justify-center">
                  <span className="font-bold text-forest-green">3</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium mb-2">Checker Decision</h4>
                  <div className="space-y-3">
                    <div className="bg-forest-green/10 p-3 rounded-lg">
                      <p className="text-sm font-medium text-forest-green">✓ APPROVED</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Transaction is valid and can proceed to posting
                      </p>
                    </div>
                    <div className="bg-destructive/10 p-3 rounded-lg">
                      <p className="text-sm font-medium text-destructive">✗ REJECTED</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Transaction is invalid. Mandatory rejection reason required.
                      </p>
                    </div>
                    <div className="bg-royal-blue/10 p-3 rounded-lg">
                      <p className="text-sm font-medium text-royal-blue">← SENT BACK</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Needs revision by maker. Mandatory reason required.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="ml-6 border-l-2 border-border h-8" />

              {/* Step 4: Posting */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-forest-green/20 flex items-center justify-center">
                  <span className="font-bold text-forest-green">4</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium mb-2">Transaction Posted</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Approved transaction is posted to books (manually or automatically based on auto-posting rules).
                  </p>
                  <Badge className="bg-forest-green/20 text-forest-green">Status: Posted</Badge>
                </div>
              </div>
            </div>
          </TraditionalCard>

          {/* Integration Points */}
          <TraditionalCard title="Integration with SmartKhata Modules">
            <div className="space-y-4">
              <Alert className="border-saffron/20 bg-cream/50">
                <AlertDescription>
                  The authorization system can be integrated with all SmartKhata transaction modules:
                </AlertDescription>
              </Alert>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  'Sales Invoices',
                  'Purchases',
                  'Payment Vouchers',
                  'Receipt Vouchers',
                  'Journal Entries',
                  'Sales Orders',
                  'Purchase Orders',
                  'Expenses',
                  'Debit Notes',
                  'Credit Notes',
                  'Bank Transfers',
                  'Petty Cash'
                ].map(module => (
                  <div key={module} className="border border-border rounded-lg p-3 text-center text-sm">
                    {module}
                  </div>
                ))}
              </div>
            </div>
          </TraditionalCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}