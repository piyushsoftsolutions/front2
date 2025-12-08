import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download, Calendar } from "lucide-react";

interface TDSReportProps {
  onClose: () => void;
}

export function TDSReport({ onClose }: TDSReportProps) {
  const [quarter, setQuarter] = useState("Q1");
  const [year, setYear] = useState("2024-25");
  const [showPrint, setShowPrint] = useState(false);

  // Mock TDS data
  const tdsData = [
    { deductee: "ABC Consultants", pan: "ABCDE1234F", section: "194J", paymentDate: "2024-04-15", amount: 100000, tdsRate: 10, tdsDeducted: 10000, deposited: true },
    { deductee: "XYZ Contractors", pan: "XYZAB5678C", section: "194C", paymentDate: "2024-05-20", amount: 500000, tdsRate: 2, tdsDeducted: 10000, deposited: true },
    { deductee: "LMN Services Pvt Ltd", pan: "LMNOP9012D", section: "194J", paymentDate: "2024-06-10", amount: 250000, tdsRate: 10, tdsDeducted: 25000, deposited: true },
    { deductee: "PQR Solutions", pan: "PQRST3456E", section: "194H", paymentDate: "2024-05-28", amount: 80000, tdsRate: 5, tdsDeducted: 4000, deposited: true },
    { deductee: "DEF Tech", pan: "DEFGH7890G", section: "194J", paymentDate: "2024-06-25", amount: 150000, tdsRate: 10, tdsDeducted: 15000, deposited: false }
  ];

  const totalPayment = tdsData.reduce((sum, item) => sum + item.amount, 0);
  const totalTDS = tdsData.reduce((sum, item) => sum + item.tdsDeducted, 0);
  const tdsDeposited = tdsData.filter(item => item.deposited).reduce((sum, item) => sum + item.tdsDeducted, 0);
  const tdsPending = totalTDS - tdsDeposited;

  const handlePrint = () => {
    setShowPrint(true);
    setTimeout(() => { window.print(); setShowPrint(false); }, 100);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onClose}><ArrowLeft className="h-4 w-4" /></Button>
          <div>
            <h1 className="text-2xl font-bold">TDS Report</h1>
            <p className="text-muted-foreground">Tax Deducted at Source reporting</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}><Printer className="h-4 w-4 mr-2" />Print</Button>
          <Button variant="outline"><Download className="h-4 w-4 mr-2" />Export</Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4 print:hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label>Quarter</Label>
            <select value={quarter} onChange={(e) => setQuarter(e.target.value)} className="w-full p-2 border rounded">
              <option value="Q1">Q1 (Apr-Jun)</option>
              <option value="Q2">Q2 (Jul-Sep)</option>
              <option value="Q3">Q3 (Oct-Dec)</option>
              <option value="Q4">Q4 (Jan-Mar)</option>
            </select>
          </div>
          <div>
            <Label>Financial Year</Label>
            <select value={year} onChange={(e) => setYear(e.target.value)} className="w-full p-2 border rounded">
              <option value="2024-25">2024-25</option>
              <option value="2023-24">2023-24</option>
            </select>
          </div>
          <div className="flex items-end">
            <Button className="w-full saffron-gradient"><Calendar className="h-4 w-4 mr-2" />Generate</Button>
          </div>
        </div>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 print:hidden">
        <Card className="p-4 bg-blue-50"><div><p className="text-sm text-blue-700">Total Payments</p><p className="text-2xl font-bold text-blue-800">₹{totalPayment.toLocaleString('en-IN')}</p></div></Card>
        <Card className="p-4 bg-orange-50"><div><p className="text-sm text-orange-700">Total TDS</p><p className="text-2xl font-bold text-orange-800">₹{totalTDS.toLocaleString('en-IN')}</p></div></Card>
        <Card className="p-4 bg-green-50"><div><p className="text-sm text-green-700">TDS Deposited</p><p className="text-2xl font-bold text-green-800">₹{tdsDeposited.toLocaleString('en-IN')}</p></div></Card>
        <Card className="p-4 bg-red-50"><div><p className="text-sm text-red-700">TDS Pending</p><p className="text-2xl font-bold text-red-800">₹{tdsPending.toLocaleString('en-IN')}</p></div></Card>
      </div>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <p className="text-sm">TAN: ABCD12345E | PAN: XXXXX1234X</p>
            <h2 className="text-xl font-bold mt-4">TDS STATEMENT - {quarter}</h2>
            <p className="text-sm">Financial Year: {year}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-purple-100 border-b-2 border-purple-300">
                  <th className="text-left p-3 border">Deductee Name</th>
                  <th className="text-left p-3 border">PAN</th>
                  <th className="text-left p-3 border">Section</th>
                  <th className="text-left p-3 border">Date</th>
                  <th className="text-right p-3 border">Amount (₹)</th>
                  <th className="text-center p-3 border">Rate %</th>
                  <th className="text-right p-3 border">TDS (₹)</th>
                  <th className="text-center p-3 border">Status</th>
                </tr>
              </thead>
              <tbody>
                {tdsData.map((item, index) => (
                  <tr key={index} className="border-b hover:bg-purple-50">
                    <td className="p-3 border">{item.deductee}</td>
                    <td className="p-3 border font-mono text-sm">{item.pan}</td>
                    <td className="p-3 border font-semibold">{item.section}</td>
                    <td className="p-3 border">{new Date(item.paymentDate).toLocaleDateString('en-IN')}</td>
                    <td className="p-3 border text-right">{item.amount.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-center">{item.tdsRate}%</td>
                    <td className="p-3 border text-right font-semibold">{item.tdsDeducted.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-center">
                      {item.deposited ? (
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Deposited</span>
                      ) : (
                        <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Pending</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-purple-200 font-bold border-t-2 border-purple-400">
                  <td colSpan={4} className="p-3 border text-right">TOTAL:</td>
                  <td className="p-3 border text-right">₹{totalPayment.toLocaleString('en-IN')}</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">₹{totalTDS.toLocaleString('en-IN')}</td>
                  <td className="p-3 border"></td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded">
            <h3 className="font-semibold text-amber-800 mb-2">Important Dates:</h3>
            <div className="text-sm text-amber-700 space-y-1">
              <p>• TDS Return Filing Due Date: 31st July 2024</p>
              <p>• Quarterly TDS Payment Due Date: 7th of following month</p>
              <p>• Form 26AS should be reconciled before filing</p>
            </div>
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
