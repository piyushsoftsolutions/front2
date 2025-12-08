import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download, Calendar, BookOpen } from "lucide-react";

interface JournalRegisterReportProps {
  onClose: () => void;
  onDrillDown?: (targetReport: string, data: any) => void;
}

export function JournalRegisterReport({ onClose, onDrillDown }: JournalRegisterReportProps) {
  const [fromDate, setFromDate] = useState(new Date(new Date().getFullYear(), 3, 1).toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [showPrint, setShowPrint] = useState(false);

  const journalEntries = [
    { date: "2024-04-10", voucherNo: "JV-001", particulars: "Depreciation on Machinery", debitAccount: "Depreciation", creditAccount: "Machinery", amount: 25000 },
    { date: "2024-04-18", voucherNo: "JV-002", particulars: "Bad Debts Written Off", debitAccount: "Bad Debts", creditAccount: "Sundry Debtors", amount: 8500 },
    { date: "2024-05-05", voucherNo: "JV-003", particulars: "Provision for Doubtful Debts", debitAccount: "P&L A/c", creditAccount: "Provision for Bad Debts", amount: 12000 },
    { date: "2024-05-22", voucherNo: "JV-004", particulars: "Interest on Capital", debitAccount: "Interest on Capital", creditAccount: "Capital A/c", amount: 15000 },
    { date: "2024-06-12", voucherNo: "JV-005", particulars: "Goods Transferred to Branch", debitAccount: "Branch Stock A/c", creditAccount: "Head Office Stock", amount: 75000 },
    { date: "2024-06-28", voucherNo: "JV-006", particulars: "Adjustment Entry - Prepaid Insurance", debitAccount: "Prepaid Insurance", creditAccount: "Insurance Expenses", amount: 6000 },
    { date: "2024-07-15", voucherNo: "JV-007", particulars: "Outstanding Expenses Provision", debitAccount: "Salary Expenses", creditAccount: "Outstanding Salary", amount: 45000 },
    { date: "2024-07-30", voucherNo: "JV-008", particulars: "Income Accrued but not Received", debitAccount: "Accrued Income", creditAccount: "Interest Income", amount: 3500 }
  ];

  const totalAmount = journalEntries.reduce((sum, entry) => sum + entry.amount, 0);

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
            <h1 className="text-2xl font-bold">Journal Register</h1>
            <p className="text-muted-foreground">All journal vouchers - Adjusting and non-cash entries</p>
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
        <Card className="p-4 bg-indigo-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-indigo-700">Total Entries</p><p className="text-2xl font-bold text-indigo-800">{journalEntries.length}</p></div>
            <BookOpen className="h-8 w-8 text-indigo-600" />
          </div>
        </Card>
        <Card className="p-4 bg-blue-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-blue-700">Total Amount</p><p className="text-2xl font-bold text-blue-800">₹{totalAmount.toLocaleString('en-IN')}</p></div>
            <BookOpen className="h-8 w-8 text-blue-600" />
          </div>
        </Card>
      </div>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <h2 className="text-xl font-bold mt-4">JOURNAL REGISTER</h2>
            <p className="text-sm">From {formatDate(fromDate)} to {formatDate(toDate)}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-indigo-100 border-b-2 border-indigo-300">
                  <th className="text-left p-3 border">Date</th>
                  <th className="text-left p-3 border">Voucher No</th>
                  <th className="text-left p-3 border">Particulars</th>
                  <th className="text-left p-3 border">Debit Account</th>
                  <th className="text-left p-3 border">Credit Account</th>
                  <th className="text-right p-3 border">Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                {journalEntries.map((entry, index) => (
                  <tr key={index} className="border-b hover:bg-indigo-50">
                    <td className="p-3 border">{formatDate(entry.date)}</td>
                    <td 
                      className="p-3 border font-mono text-blue-600 hover:text-blue-800 hover:underline cursor-pointer print:text-black print:no-underline"
                      onClick={() => onDrillDown && onDrillDown('voucher', { voucherNo: entry.voucherNo, voucherType: 'Journal', date: entry.date })}
                      title="Click to view voucher"
                    >
                      {entry.voucherNo}
                    </td>
                    <td className="p-3 border">{entry.particulars}</td>
                    <td className="p-3 border font-semibold text-blue-700">Dr. {entry.debitAccount}</td>
                    <td className="p-3 border font-semibold text-green-700 pl-6">To {entry.creditAccount}</td>
                    <td className="p-3 border text-right font-semibold">₹{entry.amount.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-indigo-200 font-bold border-t-2 border-indigo-400">
                  <td colSpan={5} className="p-3 border text-right">TOTAL:</td>
                  <td className="p-3 border text-right">₹{totalAmount.toLocaleString('en-IN')}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg text-sm">
            <p className="font-semibold text-amber-800 mb-1">Note:</p>
            <p className="text-amber-700">Journal entries are non-cash transactions including adjustments, corrections, depreciation, provisions, and other accounting entries that don't involve cash or bank movements.</p>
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
