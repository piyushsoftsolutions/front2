import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, CheckCircle, AlertTriangle, Plus, Eye, Download, IndianRupee } from 'lucide-react';
import { toast } from 'sonner';

interface AdvanceTaxPayment {
  installment: string;
  dueDate: string;
  percentage: string;
  estimatedAmount: number;
  paidAmount: number;
  status: 'paid' | 'pending' | 'overdue';
  paymentDate?: string;
  challanNo?: string;
  bsrCode?: string;
}

export function AdvanceTaxModule() {
  const [financialYear, setFinancialYear] = useState('2024-25');
  
  // Mock data for advance tax payments
  const advanceTaxPayments: AdvanceTaxPayment[] = [
    {
      installment: '1st Installment',
      dueDate: '15-Jun-2024',
      percentage: '15%',
      estimatedAmount: 281250,
      paidAmount: 281250,
      status: 'paid',
      paymentDate: '10-Jun-2024',
      challanNo: 'CHL-001/2024',
      bsrCode: '0123456',
    },
    {
      installment: '2nd Installment',
      dueDate: '15-Sep-2024',
      percentage: '45%',
      estimatedAmount: 843750,
      paidAmount: 843750,
      status: 'paid',
      paymentDate: '12-Sep-2024',
      challanNo: 'CHL-002/2024',
      bsrCode: '0123457',
    },
    {
      installment: '3rd Installment',
      dueDate: '15-Dec-2024',
      percentage: '75%',
      estimatedAmount: 1406250,
      paidAmount: 1406250,
      status: 'paid',
      paymentDate: '10-Dec-2024',
      challanNo: 'CHL-003/2024',
      bsrCode: '0123458',
    },
    {
      installment: '4th Installment',
      dueDate: '15-Mar-2025',
      percentage: '100%',
      estimatedAmount: 1875000,
      paidAmount: 0,
      status: 'pending',
    },
  ];

  const totalEstimated = advanceTaxPayments.reduce((sum, payment) => sum + payment.estimatedAmount, 0);
  const totalPaid = advanceTaxPayments.reduce((sum, payment) => sum + payment.paidAmount, 0);
  const totalPending = totalEstimated - totalPaid;
  const paidPercentage = ((totalPaid / totalEstimated) * 100).toFixed(1);

  const handleViewChallan = (payment: AdvanceTaxPayment) => {
    toast.info(`Viewing challan for ${payment.installment}`, {
      description: `Challan No: ${payment.challanNo}, BSR: ${payment.bsrCode}`
    });
    console.log('Challan Details:', payment);
  };

  const handleDownloadChallan = (payment: AdvanceTaxPayment) => {
    toast.success(`Downloading challan for ${payment.installment}`, {
      description: `Amount: ₹${payment.paidAmount.toLocaleString('en-IN')}`
    });
    console.log('Download Challan:', payment);
  };

  const handleMakePayment = (payment: AdvanceTaxPayment) => {
    toast.info(`Initiating payment for ${payment.installment}`, {
      description: `Amount: ₹${payment.estimatedAmount.toLocaleString('en-IN')}`
    });
    console.log('Make Payment:', payment);
  };

  const handleExportReport = () => {
    const report = `
ADVANCE TAX PAYMENT REPORT - FY ${financialYear}
═══════════════════════════════════════════════════

Total Estimated Tax: ₹${totalEstimated.toLocaleString('en-IN')}
Total Paid: ₹${totalPaid.toLocaleString('en-IN')} (${paidPercentage}%)
Pending: ₹${totalPending.toLocaleString('en-IN')}

INSTALLMENT DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${advanceTaxPayments.map(p => `
${p.installment} - Due: ${p.dueDate}
  Estimated Amount: ₹${p.estimatedAmount.toLocaleString('en-IN')}
  Paid Amount: ₹${p.paidAmount.toLocaleString('en-IN')}
  Status: ${p.status === 'paid' ? 'PAID ✓' : 'PENDING'}
  ${p.challanNo ? `Challan No: ${p.challanNo}` : ''}
  ${p.bsrCode ? `BSR Code: ${p.bsrCode}` : ''}
`).join('\n')}

Generated on: ${new Date().toLocaleString()}
    `;
    
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Advance_Tax_Report_FY${financialYear}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('Advance tax report downloaded successfully!');
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="p-4 bg-indigo-50 border-indigo-200">
          <p className="text-sm text-muted-foreground mb-1">Total Estimated Tax</p>
          <p className="text-2xl font-bold text-indigo-700">₹{totalEstimated.toLocaleString('en-IN')}</p>
          <Badge variant="outline" className="mt-2 text-xs">FY {financialYear}</Badge>
        </Card>

        <Card className="p-4 bg-green-50 border-green-200">
          <p className="text-sm text-muted-foreground mb-1">Total Paid</p>
          <p className="text-2xl font-bold text-green-700">₹{totalPaid.toLocaleString('en-IN')}</p>
          <Badge variant="outline" className="mt-2 text-xs text-green-700">{paidPercentage}% Completed</Badge>
        </Card>

        <Card className="p-4 bg-orange-50 border-orange-200">
          <p className="text-sm text-muted-foreground mb-1">Pending Payment</p>
          <p className="text-2xl font-bold text-orange-700">₹{totalPending.toLocaleString('en-IN')}</p>
          <Badge variant="destructive" className="mt-2 text-xs">Due: 15-Mar-2025</Badge>
        </Card>

        <Card className="p-4 bg-blue-50 border-blue-200">
          <p className="text-sm text-muted-foreground mb-1">Installments</p>
          <p className="text-2xl font-bold text-blue-700">
            {advanceTaxPayments.filter(p => p.status === 'paid').length}/4
          </p>
          <Badge variant="outline" className="mt-2 text-xs">Quarterly</Badge>
        </Card>
      </div>

      {/* Payment Schedule */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Calendar className="h-6 w-6 text-indigo-600" />
              Advance Tax Payment Schedule
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Track and manage quarterly advance tax installments
            </p>
          </div>
          <div className="flex gap-3">
            <select
              value={financialYear}
              onChange={(e) => setFinancialYear(e.target.value)}
              className="px-4 py-2 border rounded-md"
            >
              <option value="2024-25">FY 2024-25</option>
              <option value="2023-24">FY 2023-24</option>
              <option value="2022-23">FY 2022-23</option>
            </select>
            <Button variant="outline" onClick={handleExportReport}>
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          {advanceTaxPayments.map((payment, index) => (
            <Card 
              key={index} 
              className={`p-5 ${
                payment.status === 'paid' 
                  ? 'bg-green-50 border-green-200' 
                  : payment.status === 'overdue'
                  ? 'bg-red-50 border-red-200'
                  : 'bg-amber-50 border-amber-200'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      payment.status === 'paid' 
                        ? 'bg-green-600 text-white' 
                        : 'bg-amber-600 text-white'
                    }`}>
                      {payment.status === 'paid' ? (
                        <CheckCircle className="h-6 w-6" />
                      ) : (
                        <AlertTriangle className="h-6 w-6" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{payment.installment}</h4>
                      <p className="text-sm text-muted-foreground">
                        Due Date: <span className="font-medium">{payment.dueDate}</span>
                      </p>
                    </div>
                    <Badge 
                      variant={payment.status === 'paid' ? 'default' : 'destructive'}
                      className="ml-4"
                    >
                      {payment.status === 'paid' ? 'Paid' : 'Pending'}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-4 gap-6 ml-15">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Tax Percentage</p>
                      <p className="font-semibold text-lg">{payment.percentage}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Estimated Amount</p>
                      <p className="font-semibold text-lg">₹{payment.estimatedAmount.toLocaleString('en-IN')}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Paid Amount</p>
                      <p className={`font-semibold text-lg ${
                        payment.paidAmount > 0 ? 'text-green-700' : 'text-muted-foreground'
                      }`}>
                        {payment.paidAmount > 0 
                          ? `₹${payment.paidAmount.toLocaleString('en-IN')}` 
                          : '-'
                        }
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Balance</p>
                      <p className={`font-semibold text-lg ${
                        payment.estimatedAmount - payment.paidAmount > 0 
                          ? 'text-orange-700' 
                          : 'text-green-700'
                      }`}>
                        ₹{(payment.estimatedAmount - payment.paidAmount).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  {payment.status === 'paid' && payment.challanNo && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Payment Date</p>
                          <p className="font-medium">{payment.paymentDate}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Challan No.</p>
                          <p className="font-medium font-mono">{payment.challanNo}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">BSR Code</p>
                          <p className="font-medium font-mono">{payment.bsrCode}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  {payment.status === 'paid' ? (
                    <>
                      <Button variant="outline" size="sm" onClick={() => handleViewChallan(payment)}>
                        <Eye className="h-4 w-4 mr-2" />
                        View Challan
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDownloadChallan(payment)}>
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </>
                  ) : (
                    <Button 
                      className="bg-gradient-to-r from-indigo-600 to-purple-600"
                      size="sm"
                      onClick={() => handleMakePayment(payment)}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Make Payment
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* Payment Guidelines */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <IndianRupee className="h-5 w-5 text-blue-600" />
          Advance Tax Payment Guidelines
        </h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-medium mb-2">Who Should Pay Advance Tax?</h4>
            <ul className="space-y-1 text-muted-foreground list-disc list-inside">
              <li>Individuals with tax liability exceeding ₹10,000 in a year</li>
              <li>Businesses and professionals (except 44AD/44ADA)</li>
              <li>Applicable to salary, business, or other income sources</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Interest on Late/Short Payment</h4>
            <ul className="space-y-1 text-muted-foreground list-disc list-inside">
              <li>Section 234B: 1% per month on unpaid tax</li>
              <li>Section 234C: 1% per month on short payment of installment</li>
              <li>Calculate interest from the due date till the payment date</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
