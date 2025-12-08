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
  CheckCircle
} from 'lucide-react';
import { GSTPaymentVoucher } from '../../components/GSTPaymentVoucher';
import { GSTPendencyReport } from '../../components/GSTPendencyReport';
import { GSTReturnGenerator } from '../../components/GSTReturnGenerator';
import { GSTR2AReconciliation } from '../../components/GSTR2AReconciliation';
import { GSTCollectedDetailDrawer } from '../../components/GSTCollectedDetailDrawer';
import { InputTaxCreditDetailDrawer } from '../../components/InputTaxCreditDetailDrawer';
import { Badge } from '../../components/ui/badge';

export function GSTManagementPage() {
  const [activeTab, setActiveTab] = useState('pendency');
  const [showPaymentVoucher, setShowPaymentVoucher] = useState(false);
  const [showGSTCollectedDetail, setShowGSTCollectedDetail] = useState(false);
  const [showITCDetail, setShowITCDetail] = useState(false);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Shield className="h-8 w-8 text-blue-600" />
            GST Management & Compliance
          </h1>
          <p className="text-muted-foreground mt-2">
            Complete GST lifecycle - Returns Filing, GSTR-2A Reconciliation, and Payment Tracking
          </p>
        </div>
        <div className="flex gap-3">
          <Button 
            onClick={() => setShowPaymentVoucher(true)}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            New GST Payment
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="p-4 bg-blue-50 border-blue-200 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">GST Collected (This Month)</p>
              <p className="text-2xl font-bold text-blue-700">₹12,50,000</p>
            </div>
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
          <div className="mt-3">
            <Button 
              variant="ghost"
              size="sm"
              onClick={() => setShowGSTCollectedDetail(true)}
              className="text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-100 w-full justify-center"
            >
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </div>
        </Card>

        <Card className="p-4 bg-green-50 border-green-200 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Input Tax Credit</p>
              <p className="text-2xl font-bold text-green-700">₹8,75,000</p>
            </div>
            <CreditCard className="h-8 w-8 text-green-600" />
          </div>
          <div className="mt-3">
            <Button 
              variant="ghost"
              size="sm"
              onClick={() => setShowITCDetail(true)}
              className="text-xs text-green-600 hover:text-green-700 hover:bg-green-100 w-full justify-center"
            >
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </div>
        </Card>

        <Card className="p-4 bg-orange-50 border-orange-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">GST Payable</p>
              <p className="text-2xl font-bold text-orange-700">₹3,75,000</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-orange-600" />
          </div>
        </Card>

        <Card className="p-4 bg-purple-50 border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Returns Filed</p>
              <p className="text-2xl font-bold text-purple-700">8 / 12</p>
            </div>
            <Shield className="h-8 w-8 text-purple-600" />
          </div>
        </Card>

        <Card className="p-4 bg-teal-50 border-teal-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">2A Reconciled</p>
              <p className="text-2xl font-bold text-teal-700">95.5%</p>
            </div>
            <CheckCircle className="h-8 w-8 text-teal-600" />
          </div>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pendency" className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            GST Pendency
            <Badge variant="destructive" className="ml-2">2</Badge>
          </TabsTrigger>
          <TabsTrigger value="reconciliation" className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            GSTR-2A Reconciliation
          </TabsTrigger>
          <TabsTrigger value="returns" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            File Returns
          </TabsTrigger>
          <TabsTrigger value="payments" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            Payment History
          </TabsTrigger>
        </TabsList>

        {/* GST Pendency Tab */}
        <TabsContent value="pendency" className="space-y-4">
          <GSTPendencyReport />
        </TabsContent>

        {/* GSTR-2A Reconciliation Tab */}
        <TabsContent value="reconciliation" className="space-y-4">
          <GSTR2AReconciliation />
        </TabsContent>

        {/* Generate Returns Tab */}
        <TabsContent value="returns" className="space-y-4">
          <GSTReturnGenerator />
        </TabsContent>

        {/* Payment History Tab */}
        <TabsContent value="payments" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">GST Payment History</h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left p-4 font-semibold">Voucher No</th>
                    <th className="text-left p-4 font-semibold">Date</th>
                    <th className="text-left p-4 font-semibold">Challan No</th>
                    <th className="text-left p-4 font-semibold">Period</th>
                    <th className="text-right p-4 font-semibold">CGST</th>
                    <th className="text-right p-4 font-semibold">SGST</th>
                    <th className="text-right p-4 font-semibold">IGST</th>
                    <th className="text-right p-4 font-semibold">Total</th>
                    <th className="text-center p-4 font-semibold">Status</th>
                    <th className="text-center p-4 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-4 font-medium">GST-PAY-001</td>
                    <td className="p-4">20-Nov-2024</td>
                    <td className="p-4">PMT-06-123456</td>
                    <td className="p-4">Nov 2024</td>
                    <td className="p-4 text-right">₹1,25,000</td>
                    <td className="p-4 text-right">₹1,25,000</td>
                    <td className="p-4 text-right">₹50,000</td>
                    <td className="p-4 text-right font-semibold">₹3,00,000</td>
                    <td className="p-4 text-center">
                      <Badge className="bg-green-100 text-green-700 border-green-300">
                        Paid
                      </Badge>
                    </td>
                    <td className="p-4 text-center">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-4 font-medium">GST-PAY-002</td>
                    <td className="p-4">20-Oct-2024</td>
                    <td className="p-4">PMT-06-789012</td>
                    <td className="p-4">Oct 2024</td>
                    <td className="p-4 text-right">₹95,000</td>
                    <td className="p-4 text-right">₹95,000</td>
                    <td className="p-4 text-right">₹30,000</td>
                    <td className="p-4 text-right font-semibold">₹2,20,000</td>
                    <td className="p-4 text-center">
                      <Badge className="bg-green-100 text-green-700 border-green-300">
                        Paid
                      </Badge>
                    </td>
                    <td className="p-4 text-center">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-4 font-medium">GST-PAY-003</td>
                    <td className="p-4">20-Sep-2024</td>
                    <td className="p-4">PMT-06-345678</td>
                    <td className="p-4">Sep 2024</td>
                    <td className="p-4 text-right">₹1,50,000</td>
                    <td className="p-4 text-right">₹1,50,000</td>
                    <td className="p-4 text-right">₹75,000</td>
                    <td className="p-4 text-right font-semibold">₹3,75,000</td>
                    <td className="p-4 text-center">
                      <Badge className="bg-green-100 text-green-700 border-green-300">
                        Paid
                      </Badge>
                    </td>
                    <td className="p-4 text-center">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* GST Payment Voucher Modal */}
      {showPaymentVoucher && (
        <GSTPaymentVoucher
          onClose={() => setShowPaymentVoucher(false)}
          onSave={(data) => {
            console.log('GST Payment saved:', data);
            setShowPaymentVoucher(false);
          }}
        />
      )}

      {/* GST Collected Detail Drawer */}
      {showGSTCollectedDetail && (
        <GSTCollectedDetailDrawer
          onClose={() => setShowGSTCollectedDetail(false)}
          month="December 2024"
          totalAmount={1250000}
        />
      )}

      {/* Input Tax Credit Detail Drawer */}
      {showITCDetail && (
        <InputTaxCreditDetailDrawer
          onClose={() => setShowITCDetail(false)}
          month="December 2024"
          totalAmount={875000}
        />
      )}
    </div>
  );
}