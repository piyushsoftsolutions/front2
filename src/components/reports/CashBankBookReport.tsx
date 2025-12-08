import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ArrowLeft, Printer, Download, Calendar, Wallet } from "lucide-react";

interface CashBankBookReportProps {
  onClose: () => void;
  onDrillDown?: (targetReport: string, data: any) => void;
}

export function CashBankBookReport({ onClose, onDrillDown }: CashBankBookReportProps) {
  const [fromDate, setFromDate] = useState(new Date(new Date().getFullYear(), 3, 1).toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedBook, setSelectedBook] = useState("cash");
  const [showPrint, setShowPrint] = useState(false);

  const cashTransactions = [
    { date: "2024-04-01", voucherType: "Opening", voucherNo: "OB", particulars: "Opening Balance", receipts: 50000, payments: 0, balance: 50000 },
    { date: "2024-04-05", voucherType: "Receipt", voucherNo: "RV-001", particulars: "From ABC Traders", receipts: 25000, payments: 0, balance: 75000 },
    { date: "2024-04-08", voucherType: "Payment", voucherNo: "PV-001", particulars: "To Rent Expenses", receipts: 0, payments: 20000, balance: 55000 },
    { date: "2024-04-12", voucherType: "Receipt", voucherNo: "RV-002", particulars: "From XYZ Ltd", receipts: 35000, payments: 0, balance: 90000 },
    { date: "2024-04-15", voucherType: "Contra", voucherNo: "CV-001", particulars: "To Bank - SBI", receipts: 0, payments: 50000, balance: 40000 },
    { date: "2024-04-20", voucherType: "Payment", voucherNo: "PV-002", particulars: "To Salary Expenses", receipts: 0, payments: 15000, balance: 25000 },
    { date: "2024-04-25", voucherType: "Receipt", voucherNo: "RV-003", particulars: "From PQR Industries", receipts: 45000, payments: 0, balance: 70000 }
  ];

  const bankTransactions = [
    { date: "2024-04-01", voucherType: "Opening", voucherNo: "OB", particulars: "Opening Balance", receipts: 250000, payments: 0, balance: 250000 },
    { date: "2024-04-03", voucherType: "Receipt", voucherNo: "RV-001", particulars: "From Customer A", receipts: 125000, payments: 0, balance: 375000 },
    { date: "2024-04-07", voucherType: "Payment", voucherNo: "PV-001", particulars: "To Supplier B", receipts: 0, payments: 85000, balance: 290000 },
    { date: "2024-04-10", voucherType: "Payment", voucherNo: "PV-002", particulars: "To Utilities", receipts: 0, payments: 12000, balance: 278000 },
    { date: "2024-04-15", voucherType: "Contra", voucherNo: "CV-001", particulars: "From Cash", receipts: 50000, payments: 0, balance: 328000 },
    { date: "2024-04-18", voucherType: "Receipt", voucherNo: "RV-002", particulars: "From Customer C", receipts: 95000, payments: 0, balance: 423000 },
    { date: "2024-04-22", voucherType: "Payment", voucherNo: "PV-003", particulars: "To Loan EMI", receipts: 0, payments: 45000, balance: 378000 }
  ];

  const transactions = selectedBook === "cash" ? cashTransactions : bankTransactions;
  const totalReceipts = transactions.reduce((sum, t) => sum + t.receipts, 0) - (transactions[0]?.receipts || 0);
  const totalPayments = transactions.reduce((sum, t) => sum + t.payments, 0);
  const closingBalance = transactions[transactions.length - 1]?.balance || 0;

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
            <h1 className="text-2xl font-bold">Cash/Bank Book</h1>
            <p className="text-muted-foreground">All cash and bank transactions</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}><Printer className="h-4 w-4 mr-2" />Print</Button>
          <Button variant="outline"><Download className="h-4 w-4 mr-2" />Export</Button>
        </div>
      </div>

      <Card className="p-4 print:hidden">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Label>Select Book</Label>
            <Select value={selectedBook} onValueChange={setSelectedBook}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="cash">Cash Book</SelectItem>
                <SelectItem value="bank-sbi">Bank - SBI Current</SelectItem>
                <SelectItem value="bank-hdfc">Bank - HDFC Savings</SelectItem>
                <SelectItem value="bank-icici">Bank - ICICI Current</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div><Label>From Date</Label><Input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} /></div>
          <div><Label>To Date</Label><Input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} /></div>
          <div className="flex items-end"><Button className="w-full saffron-gradient"><Calendar className="h-4 w-4 mr-2" />Generate</Button></div>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-4 print:hidden">
        <Card className="p-4 bg-green-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-green-700">Total Receipts</p><p className="text-2xl font-bold text-green-800">₹{totalReceipts.toLocaleString('en-IN')}</p></div>
            <Wallet className="h-8 w-8 text-green-600" />
          </div>
        </Card>
        <Card className="p-4 bg-red-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-red-700">Total Payments</p><p className="text-2xl font-bold text-red-800">₹{totalPayments.toLocaleString('en-IN')}</p></div>
            <Wallet className="h-8 w-8 text-red-600" />
          </div>
        </Card>
        <Card className="p-4 bg-blue-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-blue-700">Closing Balance</p><p className="text-2xl font-bold text-blue-800">₹{closingBalance.toLocaleString('en-IN')}</p></div>
            <Wallet className="h-8 w-8 text-blue-600" />
          </div>
        </Card>
      </div>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <h2 className="text-xl font-bold mt-4">{selectedBook === "cash" ? "CASH BOOK" : "BANK BOOK"}</h2>
            <p className="text-sm">From {formatDate(fromDate)} to {formatDate(toDate)}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-emerald-100 border-b-2 border-emerald-300">
                  <th className="text-left p-3 border">Date</th>
                  <th className="text-left p-3 border">Voucher Type</th>
                  <th className="text-left p-3 border">Voucher No</th>
                  <th className="text-left p-3 border">Particulars</th>
                  <th className="text-right p-3 border">Receipts (₹)</th>
                  <th className="text-right p-3 border">Payments (₹)</th>
                  <th className="text-right p-3 border">Balance (₹)</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction, index) => (
                  <tr key={index} className="border-b hover:bg-emerald-50">
                    <td className="p-3 border">{formatDate(transaction.date)}</td>
                    <td className="p-3 border">{transaction.voucherType}</td>
                    <td 
                      className={`p-3 border font-mono ${transaction.voucherNo !== 'OB' ? 'text-blue-600 hover:text-blue-800 hover:underline cursor-pointer print:text-black print:no-underline' : ''}`}
                      onClick={() => transaction.voucherNo !== 'OB' && onDrillDown && onDrillDown('voucher', {
                        voucherNo: transaction.voucherNo,
                        voucherType: transaction.voucherType,
                        date: transaction.date
                      })}
                      title={transaction.voucherNo !== 'OB' ? "Click to view voucher" : ""}
                    >
                      {transaction.voucherNo}
                    </td>
                    <td className="p-3 border">{transaction.particulars}</td>
                    <td className="p-3 border text-right text-green-600 font-medium">{transaction.receipts > 0 ? `₹${transaction.receipts.toLocaleString('en-IN')}` : '-'}</td>
                    <td className="p-3 border text-right text-red-600 font-medium">{transaction.payments > 0 ? `₹${transaction.payments.toLocaleString('en-IN')}` : '-'}</td>
                    <td className="p-3 border text-right font-semibold">{transaction.balance.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-emerald-200 font-bold border-t-2 border-emerald-400">
                  <td colSpan={4} className="p-3 border text-right">CLOSING BALANCE:</td>
                  <td className="p-3 border text-right text-green-700">₹{totalReceipts.toLocaleString('en-IN')}</td>
                  <td className="p-3 border text-right text-red-700">₹{totalPayments.toLocaleString('en-IN')}</td>
                  <td className="p-3 border text-right">₹{closingBalance.toLocaleString('en-IN')}</td>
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
