import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download, Calendar, TrendingUp, TrendingDown } from "lucide-react";

interface FundFlowReportProps {
  onClose: () => void;
}

export function FundFlowReport({ onClose }: FundFlowReportProps) {
  const [fromDate, setFromDate] = useState(new Date(new Date().getFullYear(), 3, 1).toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [showPrint, setShowPrint] = useState(false);

  // Sources of Funds (Increases in Liabilities/Capital or Decreases in Assets)
  const sourcesOfFunds = [
    { category: "From Operations", items: [
      { name: "Net Profit for the year", amount: 285000 },
      { name: "Add: Depreciation", amount: 45000 },
      { name: "Add: Loss on Sale of Fixed Assets", amount: 5000 }
    ]},
    { category: "From Long-term Liabilities", items: [
      { name: "Issue of Debentures", amount: 200000 },
      { name: "Long-term Loan from Bank", amount: 150000 }
    ]},
    { category: "From Owners", items: [
      { name: "Fresh Capital Introduced", amount: 100000 }
    ]},
    { category: "From Sale of Fixed Assets", items: [
      { name: "Sale of Machinery", amount: 45000 }
    ]}
  ];

  // Applications of Funds (Decreases in Liabilities/Capital or Increases in Assets)
  const applicationsOfFunds = [
    { category: "Purchase of Fixed Assets", items: [
      { name: "Machinery", amount: 250000 },
      { name: "Furniture & Fixtures", amount: 80000 },
      { name: "Computers", amount: 60000 }
    ]},
    { category: "Repayment of Loans", items: [
      { name: "Bank Loan Repaid", amount: 120000 },
      { name: "Debentures Redeemed", amount: 50000 }
    ]},
    { category: "Payment of Dividends", items: [
      { name: "Dividend Paid to Shareholders", amount: 75000 }
    ]},
    { category: "Payment of Tax", items: [
      { name: "Income Tax Paid", amount: 45000 }
    ]}
  ];

  const totalSources = sourcesOfFunds.reduce((sum, cat) => 
    sum + cat.items.reduce((itemSum, item) => itemSum + item.amount, 0), 0
  );

  const totalApplications = applicationsOfFunds.reduce((sum, cat) => 
    sum + cat.items.reduce((itemSum, item) => itemSum + item.amount, 0), 0
  );

  const workingCapitalIncrease = totalSources - totalApplications;

  const handlePrint = () => {
    setShowPrint(true);
    setTimeout(() => { window.print(); setShowPrint(false); }, 100);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onClose}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Fund Flow Statement</h1>
            <p className="text-muted-foreground">Analysis of sources and applications of funds</p>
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
              Generate
            </Button>
          </div>
        </div>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 print:hidden">
        <Card className="p-4 bg-green-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-700">Total Sources</p>
              <p className="text-2xl font-bold text-green-800">
                ₹{totalSources.toLocaleString('en-IN')}
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
        </Card>
        <Card className="p-4 bg-red-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-red-700">Total Applications</p>
              <p className="text-2xl font-bold text-red-800">
                ₹{totalApplications.toLocaleString('en-IN')}
              </p>
            </div>
            <TrendingDown className="h-8 w-8 text-red-600" />
          </div>
        </Card>
        <Card className="p-4 bg-blue-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-700">
                {workingCapitalIncrease >= 0 ? "WC Increase" : "WC Decrease"}
              </p>
              <p className="text-2xl font-bold text-blue-800">
                ₹{Math.abs(workingCapitalIncrease).toLocaleString('en-IN')}
              </p>
            </div>
            {workingCapitalIncrease >= 0 ? (
              <TrendingUp className="h-8 w-8 text-blue-600" />
            ) : (
              <TrendingDown className="h-8 w-8 text-blue-600" />
            )}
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
            <h2 className="text-xl font-bold mt-4">FUND FLOW STATEMENT</h2>
            <p className="text-sm">
              For the period from {formatDate(fromDate)} to {formatDate(toDate)}
            </p>
          </div>

          {/* Fund Flow Statement - Two Column Format */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Sources of Funds - Left Side */}
            <div>
              <h3 className="font-bold text-lg mb-4 pb-2 border-b-2 border-green-300 bg-green-50 p-2">
                SOURCES OF FUNDS
              </h3>

              {sourcesOfFunds.map((category, catIndex) => (
                <div key={catIndex} className="mb-4">
                  <h4 className="font-semibold text-base mb-2 text-green-700">
                    {category.category}:
                  </h4>
                  <table className="w-full text-sm mb-2">
                    <tbody>
                      {category.items.map((item, itemIndex) => (
                        <tr key={itemIndex} className="border-b">
                          <td className="py-2 pl-4">{item.name}</td>
                          <td className="py-2 text-right">
                            ₹{item.amount.toLocaleString('en-IN')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="font-semibold bg-green-50">
                        <td className="py-2 pl-4">Subtotal</td>
                        <td className="py-2 text-right">
                          ₹{category.items.reduce((sum, item) => sum + item.amount, 0).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              ))}

              <div className="mt-4 pt-4 border-t-2 border-green-400 bg-green-100 p-3 rounded">
                <div className="flex justify-between font-bold text-lg">
                  <span>TOTAL SOURCES:</span>
                  <span className="text-green-700">₹{totalSources.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Applications of Funds - Right Side */}
            <div>
              <h3 className="font-bold text-lg mb-4 pb-2 border-b-2 border-red-300 bg-red-50 p-2">
                APPLICATIONS OF FUNDS
              </h3>

              {applicationsOfFunds.map((category, catIndex) => (
                <div key={catIndex} className="mb-4">
                  <h4 className="font-semibold text-base mb-2 text-red-700">
                    {category.category}:
                  </h4>
                  <table className="w-full text-sm mb-2">
                    <tbody>
                      {category.items.map((item, itemIndex) => (
                        <tr key={itemIndex} className="border-b">
                          <td className="py-2 pl-4">{item.name}</td>
                          <td className="py-2 text-right">
                            ₹{item.amount.toLocaleString('en-IN')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="font-semibold bg-red-50">
                        <td className="py-2 pl-4">Subtotal</td>
                        <td className="py-2 text-right">
                          ₹{category.items.reduce((sum, item) => sum + item.amount, 0).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              ))}

              {/* Add Working Capital Increase/Decrease to balance */}
              {workingCapitalIncrease > 0 && (
                <div className="mb-4">
                  <table className="w-full text-sm">
                    <tbody>
                      <tr className="border-b bg-blue-50">
                        <td className="py-2 pl-4 font-semibold">Increase in Working Capital</td>
                        <td className="py-2 text-right font-semibold text-blue-700">
                          ₹{workingCapitalIncrease.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              <div className="mt-4 pt-4 border-t-2 border-red-400 bg-red-100 p-3 rounded">
                <div className="flex justify-between font-bold text-lg">
                  <span>TOTAL APPLICATIONS:</span>
                  <span className="text-red-700">₹{(totalApplications + (workingCapitalIncrease > 0 ? workingCapitalIncrease : 0)).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Working Capital Analysis */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-bold text-base mb-3">Working Capital Analysis:</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold">Sources of Funds</p>
                <p className="text-2xl font-bold text-green-700">
                  ₹{totalSources.toLocaleString('en-IN')}
                </p>
              </div>
              <div>
                <p className="font-semibold">Applications of Funds</p>
                <p className="text-2xl font-bold text-red-700">
                  ₹{totalApplications.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-blue-300">
              <div className="flex justify-between items-center">
                <span className="font-bold">
                  {workingCapitalIncrease >= 0 ? "Net Increase in Working Capital:" : "Net Decrease in Working Capital:"}
                </span>
                <span className={`text-xl font-bold ${workingCapitalIncrease >= 0 ? 'text-blue-700' : 'text-orange-700'}`}>
                  ₹{Math.abs(workingCapitalIncrease).toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          {/* Verification Note */}
          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg text-sm">
            <p className="font-semibold text-amber-800 mb-1">Note:</p>
            <p className="text-amber-700">
              The Fund Flow Statement shows the movement of funds from various sources and their application 
              during the period. It helps in understanding how the company has financed its operations and 
              investments during the year.
            </p>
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
