import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download, Calendar, TrendingUp, TrendingDown } from "lucide-react";

interface CashFlowReportProps {
  onClose: () => void;
}

export function CashFlowReport({ onClose }: CashFlowReportProps) {
  const [fromDate, setFromDate] = useState(new Date(new Date().getFullYear(), 3, 1).toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [showPrint, setShowPrint] = useState(false);

  // Mock cash flow data
  const data = {
    operating: {
      cashReceivedFromCustomers: 6500000,
      cashPaidToSuppliers: -4200000,
      cashPaidToEmployees: -850000,
      cashPaidForExpenses: -450000,
      interestPaid: -50000,
      incomeTaxPaid: -180000,
      netOperatingCash: 770000
    },
    investing: {
      purchaseOfFixedAssets: -500000,
      saleOfFixedAssets: 100000,
      purchaseOfInvestments: -200000,
      saleOfInvestments: 150000,
      interestReceived: 30000,
      dividendReceived: 20000,
      netInvestingCash: -400000
    },
    financing: {
      proceedsFromLongTermBorrowings: 500000,
      repaymentOfLongTermBorrowings: -200000,
      proceedsFromShortTermBorrowings: 300000,
      repaymentOfShortTermBorrowings: -150000,
      dividendsPaid: -100000,
      netFinancingCash: 350000
    }
  };

  const netCashFlow = data.operating.netOperatingCash + data.investing.netInvestingCash + data.financing.netFinancingCash;
  const openingCash = 350000;
  const closingCash = openingCash + netCashFlow;

  const handlePrint = () => {
    setShowPrint(true);
    setTimeout(() => {
      window.print();
      setShowPrint(false);
    }, 100);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onClose}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Cash Flow Statement</h1>
            <p className="text-muted-foreground">Cash inflows and outflows by activity</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4 print:hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label>From Date</Label>
            <Input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
          </div>
          <div>
            <Label>To Date</Label>
            <Input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
          </div>
          <div className="flex items-end">
            <Button className="w-full saffron-gradient">
              <Calendar className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </div>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 print:hidden">
        <Card className="p-4 bg-green-50 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-700">Operating Activities</p>
              <p className="text-2xl font-bold text-green-800">
                ₹{data.operating.netOperatingCash.toLocaleString('en-IN')}
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
        </Card>
        <Card className="p-4 bg-red-50 border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-red-700">Investing Activities</p>
              <p className="text-2xl font-bold text-red-800">
                ₹{data.investing.netInvestingCash.toLocaleString('en-IN')}
              </p>
            </div>
            <TrendingDown className="h-8 w-8 text-red-600" />
          </div>
        </Card>
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-700">Financing Activities</p>
              <p className="text-2xl font-bold text-blue-800">
                ₹{data.financing.netFinancingCash.toLocaleString('en-IN')}
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-blue-600" />
          </div>
        </Card>
      </div>

      {/* Report Content */}
      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          {/* Print Header */}
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <p className="text-sm">123 Business Street, City, State - 400001</p>
            <h2 className="text-xl font-bold mt-4">CASH FLOW STATEMENT</h2>
            <p className="text-sm">
              For the period from {formatDate(fromDate)} to {formatDate(toDate)}
            </p>
          </div>

          {/* Cash Flow Statement */}
          <div className="space-y-6">
            {/* Operating Activities */}
            <div>
              <h3 className="font-bold text-lg mb-3 pb-2 border-b-2 border-green-300">CASH FLOW FROM OPERATING ACTIVITIES</h3>
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b">
                    <td className="py-2">Cash received from customers</td>
                    <td className="py-2 text-right">₹{data.operating.cashReceivedFromCustomers.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Cash paid to suppliers</td>
                    <td className="py-2 text-right">(₹{Math.abs(data.operating.cashPaidToSuppliers).toLocaleString('en-IN')})</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Cash paid to employees</td>
                    <td className="py-2 text-right">(₹{Math.abs(data.operating.cashPaidToEmployees).toLocaleString('en-IN')})</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Cash paid for operating expenses</td>
                    <td className="py-2 text-right">(₹{Math.abs(data.operating.cashPaidForExpenses).toLocaleString('en-IN')})</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Interest paid</td>
                    <td className="py-2 text-right">(₹{Math.abs(data.operating.interestPaid).toLocaleString('en-IN')})</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Income tax paid</td>
                    <td className="py-2 text-right">(₹{Math.abs(data.operating.incomeTaxPaid).toLocaleString('en-IN')})</td>
                  </tr>
                  <tr className="bg-green-100 font-semibold border-t-2 border-green-400">
                    <td className="py-2">Net cash from operating activities</td>
                    <td className="py-2 text-right">₹{data.operating.netOperatingCash.toLocaleString('en-IN')}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Investing Activities */}
            <div>
              <h3 className="font-bold text-lg mb-3 pb-2 border-b-2 border-blue-300">CASH FLOW FROM INVESTING ACTIVITIES</h3>
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b">
                    <td className="py-2">Purchase of fixed assets</td>
                    <td className="py-2 text-right">(₹{Math.abs(data.investing.purchaseOfFixedAssets).toLocaleString('en-IN')})</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Sale of fixed assets</td>
                    <td className="py-2 text-right">₹{data.investing.saleOfFixedAssets.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Purchase of investments</td>
                    <td className="py-2 text-right">(₹{Math.abs(data.investing.purchaseOfInvestments).toLocaleString('en-IN')})</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Sale of investments</td>
                    <td className="py-2 text-right">₹{data.investing.saleOfInvestments.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Interest received</td>
                    <td className="py-2 text-right">₹{data.investing.interestReceived.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Dividend received</td>
                    <td className="py-2 text-right">₹{data.investing.dividendReceived.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="bg-blue-100 font-semibold border-t-2 border-blue-400">
                    <td className="py-2">Net cash from investing activities</td>
                    <td className="py-2 text-right">(₹{Math.abs(data.investing.netInvestingCash).toLocaleString('en-IN')})</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Financing Activities */}
            <div>
              <h3 className="font-bold text-lg mb-3 pb-2 border-b-2 border-purple-300">CASH FLOW FROM FINANCING ACTIVITIES</h3>
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b">
                    <td className="py-2">Proceeds from long-term borrowings</td>
                    <td className="py-2 text-right">₹{data.financing.proceedsFromLongTermBorrowings.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Repayment of long-term borrowings</td>
                    <td className="py-2 text-right">(₹{Math.abs(data.financing.repaymentOfLongTermBorrowings).toLocaleString('en-IN')})</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Proceeds from short-term borrowings</td>
                    <td className="py-2 text-right">₹{data.financing.proceedsFromShortTermBorrowings.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Repayment of short-term borrowings</td>
                    <td className="py-2 text-right">(₹{Math.abs(data.financing.repaymentOfShortTermBorrowings).toLocaleString('en-IN')})</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Dividends paid</td>
                    <td className="py-2 text-right">(₹{Math.abs(data.financing.dividendsPaid).toLocaleString('en-IN')})</td>
                  </tr>
                  <tr className="bg-purple-100 font-semibold border-t-2 border-purple-400">
                    <td className="py-2">Net cash from financing activities</td>
                    <td className="py-2 text-right">₹{data.financing.netFinancingCash.toLocaleString('en-IN')}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Summary */}
            <div className="pt-4 border-t-2 border-gray-400">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b">
                    <td className="py-2 font-semibold">Net increase/(decrease) in cash and cash equivalents</td>
                    <td className="py-2 text-right font-semibold">₹{netCashFlow.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Cash and cash equivalents at beginning of period</td>
                    <td className="py-2 text-right">₹{openingCash.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="bg-orange-200 font-bold border-t-2 border-orange-400">
                    <td className="py-3">Cash and cash equivalents at end of period</td>
                    <td className="py-3 text-right text-lg">₹{closingCash.toLocaleString('en-IN')}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Print Footer */}
          <div className="hidden print:block mt-8 text-right text-sm">
            <p>Generated on: {new Date().toLocaleString('en-IN')}</p>
            <div className="mt-12 border-t pt-4">
              <p className="font-semibold">Authorized Signatory</p>
            </div>
          </div>
        </Card>
      </div>

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-content,
          .print-content * {
            visibility: visible;
          }
          .print-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
