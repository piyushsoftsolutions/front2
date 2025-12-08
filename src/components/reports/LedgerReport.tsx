import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ArrowLeft, Printer, Download, Calendar } from "lucide-react";
import { DrillDownHelper } from "./DrillDownHelper";

interface LedgerReportProps {
  onClose: () => void;
  onDrillDown?: (targetReport: string, data: any) => void;
  accountData?: {
    accountCode: string;
    accountName: string;
    group: string;
  };
}

export function LedgerReport({ onClose, onDrillDown, accountData }: LedgerReportProps) {
  const [fromDate, setFromDate] = useState(new Date(new Date().getFullYear(), 3, 1).toISOString().split('T')[0]); // FY start
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedAccount, setSelectedAccount] = useState(accountData?.accountCode || "cash-in-hand");
  const [showPrint, setShowPrint] = useState(false);

  // Mock accounts
  const accounts = [
    { value: "cash-in-hand", label: "Cash in Hand" },
    { value: "bank-sbi", label: "Bank Account - SBI" },
    { value: "sundry-debtors", label: "Sundry Debtors" },
    { value: "sundry-creditors", label: "Sundry Creditors" },
    { value: "sales-account", label: "Sales Account" },
    { value: "purchase-account", label: "Purchase Account" },
    { value: "salary-expenses", label: "Salary Expenses" }
  ];

  // Mock ledger entries
  const ledgerEntries = [
    {
      date: "2024-04-01",
      voucherType: "Opening Balance",
      voucherNo: "OB",
      particulars: "Opening Balance",
      debit: 100000,
      credit: 0,
      balance: 100000
    },
    {
      date: "2024-04-05",
      voucherType: "Receipt",
      voucherNo: "RV-001",
      particulars: "By ABC Traders",
      debit: 50000,
      credit: 0,
      balance: 150000
    },
    {
      date: "2024-04-10",
      voucherType: "Payment",
      voucherNo: "PV-001",
      particulars: "To Rent Expenses",
      debit: 0,
      credit: 20000,
      balance: 130000
    },
    {
      date: "2024-04-15",
      voucherType: "Contra",
      voucherNo: "CV-001",
      particulars: "To Bank Account - SBI",
      debit: 0,
      credit: 100000,
      balance: 30000
    },
    {
      date: "2024-04-20",
      voucherType: "Receipt",
      voucherNo: "RV-002",
      particulars: "By XYZ Ltd",
      debit: 75000,
      credit: 0,
      balance: 105000
    },
    {
      date: "2024-04-25",
      voucherType: "Payment",
      voucherNo: "PV-002",
      particulars: "To Electricity Expenses",
      debit: 0,
      credit: 5000,
      balance: 100000
    }
  ];

  const openingBalance = ledgerEntries[0].balance - ledgerEntries[0].debit + ledgerEntries[0].credit;
  const closingBalance = ledgerEntries[ledgerEntries.length - 1].balance;
  const totalDebit = ledgerEntries.reduce((sum, e) => sum + e.debit, 0);
  const totalCredit = ledgerEntries.reduce((sum, e) => sum + e.credit, 0);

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

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onClose}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">
              Ledger Report {accountData && `- ${accountData.accountName}`}
            </h1>
            <p className="text-muted-foreground">
              {accountData 
                ? `Account: ${accountData.accountCode} | Group: ${accountData.group}` 
                : "Individual account ledger with all transactions"}
            </p>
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

      {/* Drill-Down Helper */}
      {onDrillDown && <DrillDownHelper />}

      {/* Filters */}
      <Card className="p-4 print:hidden">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Label>Account</Label>
            <Select value={selectedAccount} onValueChange={setSelectedAccount}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {accounts.map(account => (
                  <SelectItem key={account.value} value={account.value}>
                    {account.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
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

      {/* Report Content */}
      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          {/* Print Header */}
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <p className="text-sm">123 Business Street, City, State - 400001</p>
            <h2 className="text-xl font-bold mt-4">LEDGER ACCOUNT</h2>
            <p className="text-sm font-semibold">{accounts.find(a => a.value === selectedAccount)?.label}</p>
            <p className="text-sm">
              From {formatDate(fromDate)} to {formatDate(toDate)}
            </p>
          </div>

          {/* Opening Balance */}
          <div className="mb-4 p-4 bg-blue-50 border-l-4 border-blue-500">
            <div className="flex justify-between">
              <span className="font-semibold text-blue-800">Opening Balance:</span>
              <span className="font-bold text-blue-900">
                ₹{openingBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Ledger Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-green-100 border-b-2 border-green-300">
                  <th className="text-left p-3 border">Date</th>
                  <th className="text-left p-3 border">Voucher Type</th>
                  <th className="text-left p-3 border">Voucher No</th>
                  <th className="text-left p-3 border">Particulars</th>
                  <th className="text-right p-3 border w-32">Debit (₹)</th>
                  <th className="text-right p-3 border w-32">Credit (₹)</th>
                  <th className="text-right p-3 border w-32">Balance (₹)</th>
                </tr>
              </thead>
              <tbody>
                {ledgerEntries.map((entry, index) => (
                  <tr key={index} className="border-b hover:bg-green-50">
                    <td className="p-3 border">{formatDate(entry.date)}</td>
                    <td className="p-3 border">{entry.voucherType}</td>
                    <td 
                      className="p-3 border font-mono text-blue-600 hover:text-blue-800 hover:underline cursor-pointer font-medium print:text-black print:no-underline"
                      onClick={() => onDrillDown && onDrillDown('voucher', {
                        voucherNo: entry.voucherNo,
                        voucherType: entry.voucherType,
                        date: entry.date
                      })}
                      title="Click to view voucher"
                    >
                      {entry.voucherNo}
                    </td>
                    <td className="p-3 border">{entry.particulars}</td>
                    <td className="p-3 border text-right">
                      {entry.debit > 0 ? entry.debit.toLocaleString('en-IN', { minimumFractionDigits: 2 }) : '-'}
                    </td>
                    <td className="p-3 border text-right">
                      {entry.credit > 0 ? entry.credit.toLocaleString('en-IN', { minimumFractionDigits: 2 }) : '-'}
                    </td>
                    <td className="p-3 border text-right font-semibold">
                      ₹{entry.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-green-200 font-bold border-t-2 border-green-400">
                  <td colSpan={4} className="p-3 border text-right">TOTAL:</td>
                  <td className="p-3 border text-right">
                    ₹{totalDebit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="p-3 border text-right">
                    ₹{totalCredit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="p-3 border text-right">
                    ₹{closingBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Closing Balance */}
          <div className="mt-4 p-4 bg-green-50 border-l-4 border-green-500">
            <div className="flex justify-between">
              <span className="font-semibold text-green-800">Closing Balance:</span>
              <span className="font-bold text-green-900">
                ₹{closingBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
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
