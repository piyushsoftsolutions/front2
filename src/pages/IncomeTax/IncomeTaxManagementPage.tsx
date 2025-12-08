import { useState } from 'react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { 
  FileText, 
  CreditCard, 
  AlertTriangle, 
  Shield,
  Plus,
  Download,
  Eye,
  RefreshCw,
  CheckCircle,
  Calculator,
  TrendingDown,
  Calendar,
  Building2,
  User
} from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import { IncomeTaxCalculator } from '../../components/IncomeTaxCalculator';
import { AdvanceTaxModule } from '../../components/AdvanceTaxModule';
import { DepreciationModule } from '../../components/DepreciationModule';
import { ITRFilingModule } from '../../components/ITRFilingModule';
import { Form16Generator } from '../../components/Form16Generator';
import { IncomeTaxPaymentVoucher } from '../../components/IncomeTaxPaymentVoucher';
import { toast } from 'sonner';

export function IncomeTaxManagementPage() {
  const [activeTab, setActiveTab] = useState('calculator');
  const [showPaymentVoucher, setShowPaymentVoucher] = useState(false);
  const [showAdvanceTax, setShowAdvanceTax] = useState(false);
  const [showDepreciation, setShowDepreciation] = useState(false);
  const [showITRFiling, setShowITRFiling] = useState(false);
  const [showForm16, setShowForm16] = useState(false);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Shield className="h-8 w-8 text-indigo-600" />
            Income Tax Management & Compliance
          </h1>
          <p className="text-muted-foreground mt-2">
            Complete Income Tax lifecycle - Tax Calculation, Advance Tax, Depreciation, ITR Filing & Form 16 Generation
          </p>
        </div>
        <div className="flex gap-3">
          <Button 
            onClick={() => setShowPaymentVoucher(true)}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Tax Payment
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="p-4 bg-indigo-50 border-indigo-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Tax Liability</p>
              <p className="text-2xl font-bold text-indigo-700">₹18,75,000</p>
            </div>
            <Calculator className="h-8 w-8 text-indigo-600" />
          </div>
          <div className="mt-3">
            <Badge variant="outline" className="text-xs">FY 2024-25</Badge>
          </div>
        </Card>

        <Card className="p-4 bg-green-50 border-green-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Advance Tax Paid</p>
              <p className="text-2xl font-bold text-green-700">₹12,50,000</p>
            </div>
            <CreditCard className="h-8 w-8 text-green-600" />
          </div>
          <div className="mt-3">
            <Badge variant="outline" className="text-xs text-green-700">66.67% Paid</Badge>
          </div>
        </Card>

        <Card className="p-4 bg-orange-50 border-orange-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Pending Tax</p>
              <p className="text-2xl font-bold text-orange-700">₹6,25,000</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-orange-600" />
          </div>
          <div className="mt-3">
            <Badge variant="destructive" className="text-xs">Due: 15-Mar-2025</Badge>
          </div>
        </Card>

        <Card className="p-4 bg-purple-50 border-purple-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Depreciation</p>
              <p className="text-2xl font-bold text-purple-700">₹4,35,000</p>
            </div>
            <TrendingDown className="h-8 w-8 text-purple-600" />
          </div>
          <div className="mt-3">
            <Badge variant="outline" className="text-xs text-purple-700">This Year</Badge>
          </div>
        </Card>

        <Card className="p-4 bg-blue-50 border-blue-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">ITR Status</p>
              <p className="text-lg font-bold text-blue-700">Not Filed</p>
            </div>
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
          <div className="mt-3">
            <Badge variant="outline" className="text-xs text-blue-700">Due: 31-Jul-2025</Badge>
          </div>
        </Card>
      </div>

      {/* Advance Tax Schedule */}
      <Card className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-amber-600" />
              Advance Tax Payment Schedule - FY 2024-25
            </h3>
            <div className="grid grid-cols-4 gap-4">
              {[
                { installment: '1st', dueDate: '15-Jun-2024', percentage: '15%', amount: 281250, status: 'paid' },
                { installment: '2nd', dueDate: '15-Sep-2024', percentage: '45%', amount: 843750, status: 'paid' },
                { installment: '3rd', dueDate: '15-Dec-2024', percentage: '75%', amount: 1406250, status: 'paid' },
                { installment: '4th', dueDate: '15-Mar-2025', percentage: '100%', amount: 1875000, status: 'pending' },
              ].map((item, idx) => (
                <div key={idx} className="bg-white rounded-lg p-4 border border-amber-200">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-xs text-muted-foreground">{item.installment} Installment</p>
                      <p className="font-bold text-lg">{item.percentage}</p>
                    </div>
                    {item.status === 'paid' ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-orange-600" />
                    )}
                  </div>
                  <p className="text-sm font-semibold text-amber-700">₹{item.amount.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-muted-foreground mt-1">Due: {item.dueDate}</p>
                  <Badge 
                    variant={item.status === 'paid' ? 'default' : 'destructive'} 
                    className="mt-2 text-xs w-full justify-center"
                  >
                    {item.status === 'paid' ? 'Paid' : 'Pending'}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 flex gap-3">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => {
              setActiveTab('advance-tax');
              toast.info('Switching to Advance Tax module');
            }}
          >
            <Eye className="h-4 w-4 mr-2" />
            View All Details
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setShowPaymentVoucher(true)}
          >
            <Plus className="h-4 w-4 mr-2" />
            Record Payment
          </Button>
        </div>
      </Card>

      {/* Tabs for Different Modules */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="calculator">
            <Calculator className="h-4 w-4 mr-2" />
            Tax Calculator
          </TabsTrigger>
          <TabsTrigger value="advance-tax">
            <Calendar className="h-4 w-4 mr-2" />
            Advance Tax
          </TabsTrigger>
          <TabsTrigger value="depreciation">
            <TrendingDown className="h-4 w-4 mr-2" />
            Depreciation
          </TabsTrigger>
          <TabsTrigger value="itr-filing">
            <FileText className="h-4 w-4 mr-2" />
            ITR Filing
          </TabsTrigger>
          <TabsTrigger value="form16">
            <User className="h-4 w-4 mr-2" />
            Form 16
          </TabsTrigger>
        </TabsList>

        {/* Tax Calculator Tab */}
        <TabsContent value="calculator" className="space-y-4">
          <IncomeTaxCalculator />
        </TabsContent>

        {/* Advance Tax Tab */}
        <TabsContent value="advance-tax" className="space-y-4">
          <AdvanceTaxModule />
        </TabsContent>

        {/* Depreciation Tab */}
        <TabsContent value="depreciation" className="space-y-4">
          <DepreciationModule />
        </TabsContent>

        {/* ITR Filing Tab */}
        <TabsContent value="itr-filing" className="space-y-4">
          <ITRFilingModule />
        </TabsContent>

        {/* Form 16 Tab */}
        <TabsContent value="form16" className="space-y-4">
          <Form16Generator />
        </TabsContent>
      </Tabs>

      {/* Modals/Drawers */}
      {showPaymentVoucher && (
        <IncomeTaxPaymentVoucher onClose={() => setShowPaymentVoucher(false)} />
      )}
    </div>
  );
}
