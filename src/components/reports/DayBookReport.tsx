import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download, Calendar } from "lucide-react";

interface DayBookReportProps {
  onClose: () => void;
  onDrillDown?: (targetReport: string, data: any) => void;
}

export function DayBookReport({ onClose, onDrillDown }: DayBookReportProps) {
  const [fromDate, setFromDate] = useState(new Date().toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [showPrint, setShowPrint] = useState(false);

  // Mock transaction data
  const transactions = [
    {
      date: new Date().toISOString().split('T')[0],
      voucherType: "Receipt",
      voucherNo: "RV-001",
      particulars: "Cash received from ABC Traders",
      debitAccount: "Cash in Hand",
      creditAccount: "ABC Traders",
      amount: 50000,
      narration: "Payment against invoice INV-2024-001"
    },
    {
      date: new Date().toISOString().split('T')[0],
      voucherType: "Payment",
      voucherNo: "PV-001",
      particulars: "Office rent paid",
      debitAccount: "Rent Expenses",
      creditAccount: "Cash in Hand",
      amount: 20000,
      narration: "Monthly rent for January 2024"
    },
    {
      date: new Date().toISOString().split('T')[0],
      voucherType: "Journal",
      voucherNo: "JV-001",
      particulars: "Salary expenses booked",
      debitAccount: "Salary Expenses",
      creditAccount: "Outstanding Expenses",
      amount: 180000,
      narration: "Staff salary for January 2024"
    },
    {
      date: new Date().toISOString().split('T')[0],
      voucherType: "Purchase",
      voucherNo: "PUR-001",
      particulars: "Purchase from XYZ Suppliers",
      debitAccount: "Purchase Account",
      creditAccount: "XYZ Suppliers",
      amount: 85000,
      narration: "Purchase of raw materials"
    },
    {
      date: new Date().toISOString().split('T')[0],
      voucherType: "Sales",
      voucherNo: "SAL-001",
      particulars: "Sales to Customer Ltd",
      debitAccount: "Customer Ltd",
      creditAccount: "Sales Account",
      amount: 125000,
      narration: "Sales invoice INV-2024-005"
    },
    {
      date: new Date().toISOString().split('T')[0],
      voucherType: "Contra",
      voucherNo: "CV-001",
      particulars: "Cash deposited to bank",
      debitAccount: "Bank Account - SBI",
      creditAccount: "Cash in Hand",
      amount: 100000,
      narration: "Cash deposit to current account"
    }
  ];

  const totalDebit = transactions.reduce((sum, t) => sum + t.amount, 0);
  const totalCredit = transactions.reduce((sum, t) => sum + t.amount, 0);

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

  const getVoucherColor = (type: string) => {
    switch (type) {
      case "Receipt": return "text-green-600";
      case "Payment": return "text-red-600";
      case "Journal": return "text-purple-600";
      case "Purchase": return "text-orange-600";
      case "Sales": return "text-blue-600";
      case "Contra": return "text-indigo-600";
      default: return "text-gray-600";
    }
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
            <h1 className="text-2xl font-bold">Day Book</h1>
            <p className="text-muted-foreground">All transactions for selected date range</p>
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
            <h2 className="text-xl font-bold mt-4">DAY BOOK</h2>
            <p className="text-sm">
              From {formatDate(fromDate)} to {formatDate(toDate)}
            </p>
          </div>

          {/* Transactions Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-blue-100 border-b-2 border-blue-300">
                  <th className="text-left p-3 border">Date</th>
                  <th className="text-left p-3 border">Type</th>
                  <th className="text-left p-3 border">Voucher No</th>
                  <th className="text-left p-3 border">Particulars</th>
                  <th className="text-left p-3 border">Debit Account</th>
                  <th className="text-left p-3 border">Credit Account</th>
                  <th className="text-right p-3 border">Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction, index) => (
                  <tr key={index} className="border-b hover:bg-blue-50">
                    <td className="p-3 border">{formatDate(transaction.date)}</td>
                    <td className={`p-3 border font-semibold ${getVoucherColor(transaction.voucherType)}`}>
                      {transaction.voucherType}
                    </td>
                    <td 
                      className="p-3 border font-mono text-blue-600 hover:text-blue-800 hover:underline cursor-pointer print:text-black print:no-underline"
                      onClick={() => onDrillDown && onDrillDown('voucher', {
                        voucherNo: transaction.voucherNo,
                        voucherType: transaction.voucherType,
                        date: transaction.date
                      })}
                      title="Click to view voucher"
                    >
                      {transaction.voucherNo}
                    </td>
                    <td className="p-3 border">
                      <div>{transaction.particulars}</div>
                      <div className="text-xs text-muted-foreground italic">{transaction.narration}</div>
                    </td>
                    <td className="p-3 border">{transaction.debitAccount}</td>
                    <td className="p-3 border">{transaction.creditAccount}</td>
                    <td className="p-3 border text-right font-medium">
                      ₹{transaction.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-blue-200 font-bold border-t-2 border-blue-400">
                  <td colSpan={6} className="p-3 border text-right">TOTAL:</td>
                  <td className="p-3 border text-right">
                    ₹{totalDebit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Summary */}
          <div className="mt-6 grid grid-cols-3 gap-4">
            <Card className="p-4 bg-green-50 border-green-200">
              <p className="text-sm text-green-700">Total Receipts</p>
              <p className="text-xl font-bold text-green-800">
                ₹{transactions.filter(t => t.voucherType === "Receipt").reduce((sum, t) => sum + t.amount, 0).toLocaleString('en-IN')}
              </p>
            </Card>
            <Card className="p-4 bg-red-50 border-red-200">
              <p className="text-sm text-red-700">Total Payments</p>
              <p className="text-xl font-bold text-red-800">
                ₹{transactions.filter(t => t.voucherType === "Payment").reduce((sum, t) => sum + t.amount, 0).toLocaleString('en-IN')}
              </p>
            </Card>
            <Card className="p-4 bg-blue-50 border-blue-200">
              <p className="text-sm text-blue-700">Total Transactions</p>
              <p className="text-xl font-bold text-blue-800">{transactions.length}</p>
            </Card>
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
