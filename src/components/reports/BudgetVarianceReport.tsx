import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download, Calendar, TrendingUp, TrendingDown } from "lucide-react";

interface BudgetVarianceReportProps {
  onClose: () => void;
}

export function BudgetVarianceReport({ onClose }: BudgetVarianceReportProps) {
  const [fromDate, setFromDate] = useState(new Date(new Date().getFullYear(), 3, 1).toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [showPrint, setShowPrint] = useState(false);

  const budgetData = [
    { account: "Sales Revenue", budgeted: 1000000, actual: 1150000, variance: 150000, variancePct: 15.0, status: "favorable" },
    { account: "Cost of Goods Sold", budgeted: 600000, actual: 650000, variance: -50000, variancePct: -8.3, status: "unfavorable" },
    { account: "Salaries & Wages", budgeted: 150000, actual: 145000, variance: 5000, variancePct: 3.3, status: "favorable" },
    { account: "Rent Expenses", budgeted: 60000, actual: 60000, variance: 0, variancePct: 0, status: "ontrack" },
    { account: "Marketing Expenses", budgeted: 80000, actual: 95000, variance: -15000, variancePct: -18.8, status: "unfavorable" },
    { account: "Utilities", budgeted: 25000, actual: 22000, variance: 3000, variancePct: 12.0, status: "favorable" },
    { account: "Office Supplies", budgeted: 15000, actual: 18000, variance: -3000, variancePct: -20.0, status: "unfavorable" },
    { account: "Depreciation", budgeted: 40000, actual: 40000, variance: 0, variancePct: 0, status: "ontrack" }
  ];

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
          <Button variant="ghost" size="sm" onClick={onClose}><ArrowLeft className="h-4 w-4" /></Button>
          <div>
            <h1 className="text-2xl font-bold">Budget Variance Analysis</h1>
            <p className="text-muted-foreground">Budget vs Actual comparison</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}><Printer className="h-4 w-4 mr-2" />Print</Button>
          <Button variant="outline"><Download className="h-4 w-4 mr-2" />Export</Button>
        </div>
      </div>

      <Card className="p-4 print:hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div><Label>From Date</Label><Input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} /></div>
          <div><Label>To Date</Label><Input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} /></div>
          <div className="flex items-end"><Button className="w-full saffron-gradient"><Calendar className="h-4 w-4 mr-2" />Generate</Button></div>
        </div>
      </Card>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <h2 className="text-xl font-bold mt-4">BUDGET VARIANCE ANALYSIS</h2>
            <p className="text-sm">From {formatDate(fromDate)} to {formatDate(toDate)}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-blue-100 border-b-2 border-blue-300">
                  <th className="text-left p-3 border">Account</th>
                  <th className="text-right p-3 border">Budgeted (₹)</th>
                  <th className="text-right p-3 border">Actual (₹)</th>
                  <th className="text-right p-3 border">Variance (₹)</th>
                  <th className="text-right p-3 border">Variance %</th>
                  <th className="text-center p-3 border">Status</th>
                </tr>
              </thead>
              <tbody>
                {budgetData.map((item, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-3 border font-semibold">{item.account}</td>
                    <td className="p-3 border text-right">₹{item.budgeted.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right font-medium">₹{item.actual.toLocaleString('en-IN')}</td>
                    <td className={`p-3 border text-right font-semibold ${item.variance >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                      {item.variance >= 0 ? '+' : ''}₹{item.variance.toLocaleString('en-IN')}
                    </td>
                    <td className={`p-3 border text-right font-semibold ${item.variancePct >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                      {item.variancePct >= 0 ? '+' : ''}{item.variancePct.toFixed(1)}%
                    </td>
                    <td className="p-3 border text-center">
                      {item.status === "favorable" ? (
                        <span className="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-800 flex items-center justify-center gap-1">
                          <TrendingUp className="h-3 w-3" />Favorable
                        </span>
                      ) : item.status === "unfavorable" ? (
                        <span className="px-2 py-1 rounded text-xs font-semibold bg-red-100 text-red-800 flex items-center justify-center gap-1">
                          <TrendingDown className="h-3 w-3" />Unfavorable
                        </span>
                      ) : (
                        <span className="px-2 py-1 rounded text-xs font-semibold bg-blue-100 text-blue-800">On Track</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="hidden print:block mt-8 text-right text-sm">
            <p>Generated on: {new Date().toLocaleString('en-IN')}</p>
            <div className="mt-12 border-t pt-4"><p className="font-semibold">Authorized Signatory</p></div>
          </div>
        </Card>
      </div>

      <style>{`@media print { body * { visibility: hidden; } .print-content, .print-content * { visibility: visible; } .print-content { position: absolute; left: 0; top: 0; width: 100%; } }`}</style>
    </div>
  );
}
