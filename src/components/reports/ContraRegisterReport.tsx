import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download, Calendar, ArrowLeftRight } from "lucide-react";

interface ContraRegisterReportProps {
  onClose: () => void;
  onDrillDown?: (targetReport: string, data: any) => void;
}

export function ContraRegisterReport({ onClose, onDrillDown }: ContraRegisterReportProps) {
  const [fromDate, setFromDate] = useState(new Date(new Date().getFullYear(), 3, 1).toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [showPrint, setShowPrint] = useState(false);

  const contraEntries = [
    { date: "2024-04-15", voucherNo: "CV-001", from: "Cash in Hand", to: "SBI Current A/c", amount: 50000, narration: "Cash deposited to bank" },
    { date: "2024-04-22", voucherNo: "CV-002", from: "HDFC Bank A/c", to: "Cash in Hand", amount: 25000, narration: "Cash withdrawn for office expenses" },
    { date: "2024-05-10", voucherNo: "CV-003", from: "Cash in Hand", to: "ICICI Bank A/c", amount: 35000, narration: "Cash deposited" },
    { date: "2024-05-18", voucherNo: "CV-004", from: "SBI Current A/c", to: "HDFC Bank A/c", amount: 100000, narration: "Fund transfer between banks" },
    { date: "2024-06-05", voucherNo: "CV-005", from: "ICICI Bank A/c", to: "Cash in Hand", amount: 15000, narration: "Cash withdrawal" },
    { date: "2024-06-20", voucherNo: "CV-006", from: "Cash in Hand", to: "SBI Current A/c", amount: 75000, narration: "Cash deposited" },
    { date: "2024-07-08", voucherNo: "CV-007", from: "HDFC Bank A/c", to: "ICICI Bank A/c", amount: 50000, narration: "Inter-bank transfer" },
    { date: "2024-07-25", voucherNo: "CV-008", from: "SBI Current A/c", to: "Cash in Hand", amount: 20000, narration: "Petty cash withdrawal" }
  ];

  const totalAmount = contraEntries.reduce((sum, entry) => sum + entry.amount, 0);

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
            <h1 className="text-2xl font-bold">Contra Register</h1>
            <p className="text-muted-foreground">All contra vouchers - Cash & bank transfers</p>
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
        <Card className="p-4 bg-purple-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-purple-700">Total Entries</p><p className="text-2xl font-bold text-purple-800">{contraEntries.length}</p></div>
            <ArrowLeftRight className="h-8 w-8 text-purple-600" />
          </div>
        </Card>
        <Card className="p-4 bg-blue-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-blue-700">Total Amount</p><p className="text-2xl font-bold text-blue-800">₹{totalAmount.toLocaleString('en-IN')}</p></div>
            <ArrowLeftRight className="h-8 w-8 text-blue-600" />
          </div>
        </Card>
      </div>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <h2 className="text-xl font-bold mt-4">CONTRA REGISTER</h2>
            <p className="text-sm">From {formatDate(fromDate)} to {formatDate(toDate)}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-purple-100 border-b-2 border-purple-300">
                  <th className="text-left p-3 border">Date</th>
                  <th className="text-left p-3 border">Voucher No</th>
                  <th className="text-left p-3 border">From Account</th>
                  <th className="text-center p-3 border"><ArrowLeftRight className="h-4 w-4 inline" /></th>
                  <th className="text-left p-3 border">To Account</th>
                  <th className="text-right p-3 border">Amount (₹)</th>
                  <th className="text-left p-3 border">Narration</th>
                </tr>
              </thead>
              <tbody>
                {contraEntries.map((entry, index) => (
                  <tr key={index} className="border-b hover:bg-purple-50">
                    <td className="p-3 border">{formatDate(entry.date)}</td>
                    <td 
                      className="p-3 border font-mono text-blue-600 hover:text-blue-800 hover:underline cursor-pointer print:text-black print:no-underline"
                      onClick={() => onDrillDown && onDrillDown('voucher', { voucherNo: entry.voucherNo, voucherType: 'Contra', date: entry.date })}
                      title="Click to view voucher"
                    >
                      {entry.voucherNo}
                    </td>
                    <td className="p-3 border font-semibold text-red-700">{entry.from}</td>
                    <td className="p-3 border text-center"><ArrowLeftRight className="h-4 w-4 inline text-purple-600" /></td>
                    <td className="p-3 border font-semibold text-green-700">{entry.to}</td>
                    <td className="p-3 border text-right font-semibold">₹{entry.amount.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-sm text-muted-foreground">{entry.narration}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-purple-200 font-bold border-t-2 border-purple-400">
                  <td colSpan={5} className="p-3 border text-right">TOTAL:</td>
                  <td className="p-3 border text-right">₹{totalAmount.toLocaleString('en-IN')}</td>
                  <td className="p-3 border"></td>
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
