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
  Eye
} from 'lucide-react';
import { TDSPaymentVoucherIntegrated } from '../../components/TDSPaymentVoucherIntegrated';
import { TDSPendencyReport } from '../../components/TDSPendencyReport';
import { TDSReturnGenerator } from '../../components/TDSReturnGenerator';
import { Badge } from '../../components/ui/badge';

export function TDSManagementPage() {
  const [activeTab, setActiveTab] = useState('pendency');
  const [showPaymentVoucher, setShowPaymentVoucher] = useState(false);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Shield className="h-8 w-8 text-orange-600" />
            TDS Management & Compliance
          </h1>
          <p className="text-muted-foreground mt-2">
            Complete TDS lifecycle - Payment, Pendency Tracking, and CBDT Returns
          </p>
        </div>
        <div className="flex gap-3">
          <Button 
            onClick={() => setShowPaymentVoucher(true)}
            className="saffron-gradient"
          >
            <Plus className="h-4 w-4 mr-2" />
            New TDS Payment
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">TDS Deducted (This Quarter)</p>
              <p className="text-2xl font-bold text-blue-700">₹5,25,000</p>
            </div>
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
        </Card>

        <Card className="p-4 bg-green-50 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">TDS Deposited</p>
              <p className="text-2xl font-bold text-green-700">₹3,50,000</p>
            </div>
            <CreditCard className="h-8 w-8 text-green-600" />
          </div>
        </Card>

        <Card className="p-4 bg-orange-50 border-orange-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">TDS Pending</p>
              <p className="text-2xl font-bold text-orange-700">₹1,75,000</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-orange-600" />
          </div>
        </Card>

        <Card className="p-4 bg-purple-50 border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Returns Filed</p>
              <p className="text-2xl font-bold text-purple-700">2 / 4</p>
            </div>
            <Shield className="h-8 w-8 text-purple-600" />
          </div>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="pendency" className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            TDS Pendency
            <Badge variant="destructive" className="ml-2">3</Badge>
          </TabsTrigger>
          <TabsTrigger value="payments" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            Payment History
          </TabsTrigger>
          <TabsTrigger value="returns" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Generate Returns
          </TabsTrigger>
        </TabsList>

        {/* TDS Pendency Tab */}
        <TabsContent value="pendency" className="space-y-4">
          <TDSPendencyReport />
        </TabsContent>

        {/* Payment History Tab */}
        <TabsContent value="payments" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">TDS Payment History</h3>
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
                    <th className="text-left p-4 font-semibold">Section</th>
                    <th className="text-left p-4 font-semibold">Quarter</th>
                    <th className="text-right p-4 font-semibold">Amount</th>
                    <th className="text-center p-4 font-semibold">Status</th>
                    <th className="text-center p-4 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-4 font-medium">TDS-PAY-001</td>
                    <td className="p-4">15-Nov-2024</td>
                    <td className="p-4">ITNS281-123456789</td>
                    <td className="p-4">194C, 194J</td>
                    <td className="p-4">Q2 (2024-25)</td>
                    <td className="p-4 text-right">₹1,50,000</td>
                    <td className="p-4 text-center">
                      <Badge className="bg-green-100 text-green-700 border-green-300">
                        Deposited
                      </Badge>
                    </td>
                    <td className="p-4 text-center">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-4 font-medium">TDS-PAY-002</td>
                    <td className="p-4">20-Oct-2024</td>
                    <td className="p-4">ITNS281-987654321</td>
                    <td className="p-4">194C</td>
                    <td className="p-4">Q2 (2024-25)</td>
                    <td className="p-4 text-right">₹2,00,000</td>
                    <td className="p-4 text-center">
                      <Badge className="bg-green-100 text-green-700 border-green-300">
                        Deposited
                      </Badge>
                    </td>
                    <td className="p-4 text-center">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-4 font-medium">TDS-PAY-003</td>
                    <td className="p-4">07-Sep-2024</td>
                    <td className="p-4">ITNS281-456789123</td>
                    <td className="p-4">194J, 194H</td>
                    <td className="p-4">Q2 (2024-25)</td>
                    <td className="p-4 text-right">₹75,000</td>
                    <td className="p-4 text-center">
                      <Badge className="bg-green-100 text-green-700 border-green-300">
                        Deposited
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

        {/* Generate Returns Tab */}
        <TabsContent value="returns" className="space-y-4">
          <TDSReturnGenerator />
        </TabsContent>
      </Tabs>

      {/* TDS Payment Voucher Modal */}
      {showPaymentVoucher && (
        <TDSPaymentVoucherIntegrated
          onClose={() => setShowPaymentVoucher(false)}
          onSave={(data) => {
            console.log('TDS Payment saved:', data);
            setShowPaymentVoucher(false);
          }}
        />
      )}
    </div>
  );
}