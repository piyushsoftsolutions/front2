import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download, Calendar, PieChart } from "lucide-react";

interface CostCentreReportProps {
  onClose: () => void;
}

export function CostCentreReport({ onClose }: CostCentreReportProps) {
  const [fromDate, setFromDate] = useState(new Date(new Date().getFullYear(), 3, 1).toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [showPrint, setShowPrint] = useState(false);

  const costCentres = [
    { name: "Sales & Marketing", revenue: 8500000, expenses: 3200000, profit: 5300000, margin: 62.35 },
    { name: "Production", revenue: 12000000, expenses: 9500000, profit: 2500000, margin: 20.83 },
    { name: "Administration", revenue: 0, expenses: 1800000, profit: -1800000, margin: 0 },
    { name: "R&D", revenue: 500000, expenses: 2100000, profit: -1600000, margin: 0 },
    { name: "IT & Technology", revenue: 1200000, expenses: 850000, profit: 350000, margin: 29.17 }
  ];

  const totalRevenue = costCentres.reduce((sum, c) => sum + c.revenue, 0);
  const totalExpenses = costCentres.reduce((sum, c) => sum + c.expenses, 0);
  const totalProfit = costCentres.reduce((sum, c) => sum + c.profit, 0);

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
            <h1 className="text-2xl font-bold">Cost Centre Report</h1>
            <p className="text-muted-foreground">Department-wise profitability analysis</p>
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

      <div className="grid grid-cols-3 gap-4 print:hidden">
        <Card className="p-4 bg-blue-50"><div className="flex items-center justify-between"><div><p className="text-sm text-blue-700">Total Revenue</p><p className="text-2xl font-bold text-blue-800">₹{totalRevenue.toLocaleString('en-IN')}</p></div><PieChart className="h-8 w-8 text-blue-600" /></div></Card>
        <Card className="p-4 bg-red-50"><div className="flex items-center justify-between"><div><p className="text-sm text-red-700">Total Expenses</p><p className="text-2xl font-bold text-red-800">₹{totalExpenses.toLocaleString('en-IN')}</p></div><PieChart className="h-8 w-8 text-red-600" /></div></Card>
        <Card className="p-4 bg-green-50"><div className="flex items-center justify-between"><div><p className="text-sm text-green-700">Net Profit</p><p className="text-2xl font-bold text-green-800">₹{totalProfit.toLocaleString('en-IN')}</p></div><PieChart className="h-8 w-8 text-green-600" /></div></Card>
      </div>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <h2 className="text-xl font-bold mt-4">COST CENTRE ANALYSIS REPORT</h2>
            <p className="text-sm">From {formatDate(fromDate)} to {formatDate(toDate)}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-teal-100 border-b-2 border-teal-300">
                  <th className="text-left p-3 border">Cost Centre</th>
                  <th className="text-right p-3 border">Revenue (₹)</th>
                  <th className="text-right p-3 border">Expenses (₹)</th>
                  <th className="text-right p-3 border">Profit/Loss (₹)</th>
                  <th className="text-right p-3 border">Margin %</th>
                  <th className="text-right p-3 border">% of Total</th>
                </tr>
              </thead>
              <tbody>
                {costCentres.map((centre, index) => (
                  <tr key={index} className="border-b hover:bg-teal-50">
                    <td className="p-3 border font-semibold">{centre.name}</td>
                    <td className="p-3 border text-right">₹{centre.revenue.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right">₹{centre.expenses.toLocaleString('en-IN')}</td>
                    <td className={`p-3 border text-right font-semibold ${centre.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {centre.profit >= 0 ? '₹' : '(₹'}{Math.abs(centre.profit).toLocaleString('en-IN')}{centre.profit < 0 ? ')' : ''}
                    </td>
                    <td className="p-3 border text-right">{centre.margin > 0 ? centre.margin.toFixed(2) + '%' : '-'}</td>
                    <td className="p-3 border text-right">{((centre.profit / totalProfit) * 100).toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-teal-200 font-bold border-t-2 border-teal-400">
                  <td className="p-3 border">TOTAL</td>
                  <td className="p-3 border text-right">₹{totalRevenue.toLocaleString('en-IN')}</td>
                  <td className="p-3 border text-right">₹{totalExpenses.toLocaleString('en-IN')}</td>
                  <td className="p-3 border text-right text-green-600">₹{totalProfit.toLocaleString('en-IN')}</td>
                  <td className="p-3 border text-right">{((totalProfit / totalRevenue) * 100).toFixed(2)}%</td>
                  <td className="p-3 border text-right">100.00%</td>
                </tr>
              </tfoot>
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
