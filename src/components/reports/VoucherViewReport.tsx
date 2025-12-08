import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { ArrowLeft, Printer, Download } from "lucide-react";

interface VoucherViewReportProps {
  onClose: () => void;
  voucherData?: {
    voucherNo: string;
    voucherType: string;
    date: string;
  };
}

export function VoucherViewReport({ onClose, voucherData }: VoucherViewReportProps) {
  // Mock voucher details based on voucher number
  const voucherDetails = {
    voucherNo: voucherData?.voucherNo || "RV-001",
    voucherType: voucherData?.voucherType || "Receipt",
    date: voucherData?.date || "2024-04-05",
    narration: "Payment received against invoice INV-2024-001",
    entries: [
      { account: "Cash in Hand", debit: 50000, credit: 0 },
      { account: "ABC Traders", debit: 0, credit: 50000 }
    ],
    createdBy: "admin@company.com",
    createdOn: "2024-04-05 10:30:00",
    modifiedBy: null,
    modifiedOn: null
  };

  const totalDebit = voucherDetails.entries.reduce((sum, e) => sum + e.debit, 0);
  const totalCredit = voucherDetails.entries.reduce((sum, e) => sum + e.credit, 0);

  const handlePrint = () => {
    window.print();
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const getVoucherColor = () => {
    switch (voucherDetails.voucherType) {
      case "Receipt": return "bg-green-50 border-green-200";
      case "Payment": return "bg-red-50 border-red-200";
      case "Journal": return "bg-purple-50 border-purple-200";
      case "Contra": return "bg-indigo-50 border-indigo-200";
      case "Sales": return "bg-blue-50 border-blue-200";
      case "Purchase": return "bg-orange-50 border-orange-200";
      default: return "bg-gray-50 border-gray-200";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onClose}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Voucher Details</h1>
            <p className="text-muted-foreground">{voucherDetails.voucherType} Voucher - {voucherDetails.voucherNo}</p>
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

      <Card className={`p-6 ${getVoucherColor()}`}>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-muted-foreground">Voucher Number</p>
            <p className="text-xl font-bold">{voucherDetails.voucherNo}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Voucher Type</p>
            <p className="text-xl font-bold">{voucherDetails.voucherType}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Date</p>
            <p className="text-lg font-semibold">{formatDate(voucherDetails.date)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Created By</p>
            <p className="text-lg font-semibold">{voucherDetails.createdBy}</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-lg font-bold mb-4">Accounting Entries</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b-2 border-slate-300">
                <th className="text-left p-3 border">Account</th>
                <th className="text-right p-3 border w-40">Debit (₹)</th>
                <th className="text-right p-3 border w-40">Credit (₹)</th>
              </tr>
            </thead>
            <tbody>
              {voucherDetails.entries.map((entry, index) => (
                <tr key={index} className="border-b hover:bg-slate-50">
                  <td className="p-3 border font-medium">{entry.account}</td>
                  <td className="p-3 border text-right">
                    {entry.debit > 0 ? `₹${entry.debit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '-'}
                  </td>
                  <td className="p-3 border text-right">
                    {entry.credit > 0 ? `₹${entry.credit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-slate-200 font-bold border-t-2 border-slate-400">
                <td className="p-3 border text-right">TOTAL:</td>
                <td className="p-3 border text-right">₹{totalDebit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                <td className="p-3 border text-right">₹{totalCredit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Narration */}
        <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded">
          <p className="text-sm text-muted-foreground mb-1">Narration:</p>
          <p className="font-medium">{voucherDetails.narration}</p>
        </div>

        {/* Verification */}
        {totalDebit === totalCredit ? (
          <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded flex items-center gap-2">
            <span className="text-green-600 text-xl">✓</span>
            <span className="font-semibold text-green-800">Voucher is balanced (Debit = Credit)</span>
          </div>
        ) : (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded flex items-center gap-2">
            <span className="text-red-600 text-xl">⚠</span>
            <span className="font-semibold text-red-800">Warning: Voucher is not balanced!</span>
          </div>
        )}

        {/* Audit Info */}
        <div className="mt-6 pt-4 border-t text-sm text-muted-foreground">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-semibold">Created By:</p>
              <p>{voucherDetails.createdBy}</p>
              <p className="text-xs">{voucherDetails.createdOn}</p>
            </div>
            {voucherDetails.modifiedBy && (
              <div>
                <p className="font-semibold">Last Modified By:</p>
                <p>{voucherDetails.modifiedBy}</p>
                <p className="text-xs">{voucherDetails.modifiedOn}</p>
              </div>
            )}
          </div>
        </div>
      </Card>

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
