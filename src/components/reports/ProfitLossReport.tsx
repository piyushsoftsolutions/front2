import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download, Calendar, TrendingUp, TrendingDown } from "lucide-react";

interface ProfitLossReportProps {
  onClose: () => void;
  onDrillDown?: (targetReport: string, data: any) => void;
}

export function ProfitLossReport({ onClose, onDrillDown }: ProfitLossReportProps) {
  const [fromDate, setFromDate] = useState(new Date(new Date().getFullYear(), 3, 1).toISOString().split('T')[0]); // Financial year start
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [showPrint, setShowPrint] = useState(false);

  // Mock data
  const data = {
    income: {
      salesIncome: 6500000,
      serviceIncome: 1200000,
      interestReceived: 30000,
      otherIncome: 50000,
      total: 7780000
    },
    directExpenses: {
      purchases: 4500000,
      wages: 350000,
      freight: 120000,
      packingCharges: 80000,
      total: 5050000
    },
    indirectExpenses: {
      salaries: 720000,
      rent: 240000,
      electricity: 100000,
      telephone: 60000,
      stationery: 25000,
      insurance: 45000,
      depreciation: 150000,
      bankCharges: 15000,
      total: 1355000
    }
  };

  const grossProfit = data.income.total - data.directExpenses.total;
  const netProfit = grossProfit - data.indirectExpenses.total;
  const netProfitPercentage = ((netProfit / data.income.total) * 100).toFixed(2);

  const handlePrint = () => {
    setShowPrint(true);
    setTimeout(() => {
      window.print();
      setShowPrint(false);
    }, 100);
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
            <h1 className="text-2xl font-bold">Profit & Loss Account</h1>
            <p className="text-muted-foreground">Statement of income and expenditure</p>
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
            <Input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>
          <div>
            <Label>To Date</Label>
            <Input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>
          <div className="flex items-end">
            <Button className="w-full saffron-gradient">
              <Calendar className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </div>
      </Card>

      {/* Report Content */}
      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          {/* Print Header */}
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <p className="text-sm">123 Business Street, City, State - 400001</p>
            <h2 className="text-xl font-bold mt-4">PROFIT & LOSS ACCOUNT</h2>
            <p className="text-sm">
              For the period from {new Date(fromDate).toLocaleDateString('en-IN')} to {new Date(toDate).toLocaleDateString('en-IN')}
            </p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-3 gap-4 mb-6 print:hidden">
            <Card className="p-4 bg-green-50 border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-700">Gross Profit</p>
                  <p className="text-2xl font-bold text-green-800">
                    ₹{grossProfit.toLocaleString('en-IN')}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </Card>
            <Card className="p-4 bg-blue-50 border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-700">Net Profit</p>
                  <p className="text-2xl font-bold text-blue-800">
                    ₹{netProfit.toLocaleString('en-IN')}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-600" />
              </div>
            </Card>
            <Card className="p-4 bg-orange-50 border-orange-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-orange-700">Profit Margin</p>
                  <p className="text-2xl font-bold text-orange-800">
                    {netProfitPercentage}%
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-orange-600" />
              </div>
            </Card>
          </div>

          {/* P&L Statement */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Expenditure Side */}
            <div>
              <h3 className="font-bold text-lg mb-4 pb-2 border-b-2 border-orange-300">EXPENDITURE</h3>
              
              {/* Direct Expenses */}
              <div className="mb-4">
                <h4 className="font-semibold text-base mb-2 text-orange-700">Direct Expenses:</h4>
                <table className="w-full text-sm">
                  <tbody>
                    <tr className="border-b">
                      <td className="py-2">Purchases</td>
                      <td className="py-2 text-right">₹{data.directExpenses.purchases.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Wages</td>
                      <td className="py-2 text-right">₹{data.directExpenses.wages.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Freight & Carriage</td>
                      <td className="py-2 text-right">₹{data.directExpenses.freight.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Packing Charges</td>
                      <td className="py-2 text-right">₹{data.directExpenses.packingCharges.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="bg-orange-100 font-semibold">
                      <td className="py-2">Total Direct Expenses</td>
                      <td className="py-2 text-right">₹{data.directExpenses.total.toLocaleString('en-IN')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Indirect Expenses */}
              <div className="mb-4">
                <h4 className="font-semibold text-base mb-2 text-orange-700">Indirect Expenses:</h4>
                <table className="w-full text-sm">
                  <tbody>
                    <tr className="border-b">
                      <td className="py-2">Salaries</td>
                      <td className="py-2 text-right">₹{data.indirectExpenses.salaries.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Rent</td>
                      <td className="py-2 text-right">₹{data.indirectExpenses.rent.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Electricity</td>
                      <td className="py-2 text-right">₹{data.indirectExpenses.electricity.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Telephone & Internet</td>
                      <td className="py-2 text-right">₹{data.indirectExpenses.telephone.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Stationery</td>
                      <td className="py-2 text-right">₹{data.indirectExpenses.stationery.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Insurance</td>
                      <td className="py-2 text-right">₹{data.indirectExpenses.insurance.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Depreciation</td>
                      <td className="py-2 text-right">₹{data.indirectExpenses.depreciation.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Bank Charges</td>
                      <td className="py-2 text-right">₹{data.indirectExpenses.bankCharges.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="bg-orange-100 font-semibold">
                      <td className="py-2">Total Indirect Expenses</td>
                      <td className="py-2 text-right">₹{data.indirectExpenses.total.toLocaleString('en-IN')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Net Profit */}
              <div className="bg-green-100 border-2 border-green-400 p-3 rounded font-bold">
                <div className="flex justify-between text-green-800">
                  <span>NET PROFIT</span>
                  <span>₹{netProfit.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Income Side */}
            <div>
              <h3 className="font-bold text-lg mb-4 pb-2 border-b-2 border-green-300">INCOME</h3>
              
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b">
                    <td className="py-2">Sales Income</td>
                    <td className="py-2 text-right">₹{data.income.salesIncome.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Service Income</td>
                    <td className="py-2 text-right">₹{data.income.serviceIncome.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Interest Received</td>
                    <td className="py-2 text-right">₹{data.income.interestReceived.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Other Income</td>
                    <td className="py-2 text-right">₹{data.income.otherIncome.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="bg-green-100 font-semibold border-t-2 border-green-400">
                    <td className="py-2">TOTAL INCOME</td>
                    <td className="py-2 text-right">₹{data.income.total.toLocaleString('en-IN')}</td>
                  </tr>
                </tbody>
              </table>

              {/* Gross Profit */}
              <div className="mt-6 bg-blue-100 border-2 border-blue-400 p-3 rounded font-bold">
                <div className="flex justify-between text-blue-800">
                  <span>GROSS PROFIT</span>
                  <span>₹{grossProfit.toLocaleString('en-IN')}</span>
                </div>
                <div className="text-xs text-blue-600 mt-1">
                  (Total Income - Direct Expenses)
                </div>
              </div>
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
