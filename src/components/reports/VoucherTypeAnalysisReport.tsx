import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download, Calendar, FileText } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface VoucherTypeAnalysisReportProps {
  onClose: () => void;
}

export function VoucherTypeAnalysisReport({ onClose }: VoucherTypeAnalysisReportProps) {
  const [fromDate, setFromDate] = useState(new Date(new Date().getFullYear(), 3, 1).toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [showPrint, setShowPrint] = useState(false);

  const voucherData = [
    { type: "Sales Invoice", count: 145, totalAmount: 2150000, avgAmount: 14827, color: "#10b981" },
    { type: "Purchase Invoice", count: 98, totalAmount: 1680000, avgAmount: 17143, color: "#f59e0b" },
    { type: "Payment Voucher", count: 82, totalAmount: 985000, avgAmount: 12012, color: "#ef4444" },
    { type: "Receipt Voucher", count: 115, totalAmount: 1820000, avgAmount: 15826, color: "#3b82f6" },
    { type: "Journal Voucher", count: 35, totalAmount: 425000, avgAmount: 12143, color: "#8b5cf6" },
    { type: "Contra Voucher", count: 28, totalAmount: 550000, avgAmount: 19643, color: "#ec4899" },
    { type: "Debit Note", count: 12, totalAmount: 85000, avgAmount: 7083, color: "#f97316" },
    { type: "Credit Note", count: 18, totalAmount: 125000, avgAmount: 6944, color: "#06b6d4" }
  ];

  const totalVouchers = voucherData.reduce((sum, v) => sum + v.count, 0);
  const totalAmount = voucherData.reduce((sum, v) => sum + v.totalAmount, 0);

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
            <h1 className="text-2xl font-bold">Voucher Type Analysis</h1>
            <p className="text-muted-foreground">Analysis of vouchers by type</p>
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

      <div className="grid grid-cols-2 gap-4 print:hidden">
        <Card className="p-4 bg-blue-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-blue-700">Total Vouchers</p><p className="text-2xl font-bold text-blue-800">{totalVouchers}</p></div>
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
        </Card>
        <Card className="p-4 bg-purple-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-purple-700">Total Amount</p><p className="text-2xl font-bold text-purple-800">₹{totalAmount.toLocaleString('en-IN')}</p></div>
            <FileText className="h-8 w-8 text-purple-600" />
          </div>
        </Card>
      </div>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <h2 className="text-xl font-bold mt-4">VOUCHER TYPE ANALYSIS</h2>
            <p className="text-sm">From {formatDate(fromDate)} to {formatDate(toDate)}</p>
          </div>

          <div className="overflow-x-auto mb-6">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-slate-100 border-b-2 border-slate-300">
                  <th className="text-left p-3 border">Voucher Type</th>
                  <th className="text-right p-3 border">Count</th>
                  <th className="text-right p-3 border">Total Amount (₹)</th>
                  <th className="text-right p-3 border">Avg Amount (₹)</th>
                  <th className="text-right p-3 border">Percentage</th>
                </tr>
              </thead>
              <tbody>
                {voucherData.map((voucher, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-3 border font-semibold flex items-center gap-2">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: voucher.color }}></div>
                      {voucher.type}
                    </td>
                    <td className="p-3 border text-right">{voucher.count}</td>
                    <td className="p-3 border text-right font-semibold">₹{voucher.totalAmount.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right">₹{voucher.avgAmount.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right">{((voucher.count / totalVouchers) * 100).toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-200 font-bold border-t-2 border-slate-400">
                  <td className="p-3 border">TOTAL</td>
                  <td className="p-3 border text-right">{totalVouchers}</td>
                  <td className="p-3 border text-right">₹{totalAmount.toLocaleString('en-IN')}</td>
                  <td className="p-3 border text-right">₹{Math.round(totalAmount / totalVouchers).toLocaleString('en-IN')}</td>
                  <td className="p-3 border text-right">100.0%</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="print:hidden">
            <h3 className="font-semibold mb-4">Distribution Chart</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={voucherData} dataKey="count" nameKey="type" cx="50%" cy="50%" outerRadius={100} label>
                  {voucherData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value} vouchers`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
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
