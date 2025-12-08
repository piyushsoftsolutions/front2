import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download, Calendar, FolderTree } from "lucide-react";

interface GroupSummaryReportProps {
  onClose: () => void;
  onDrillDown?: (targetReport: string, data: any) => void;
}

export function GroupSummaryReport({ onClose, onDrillDown }: GroupSummaryReportProps) {
  const [fromDate, setFromDate] = useState(new Date(new Date().getFullYear(), 3, 1).toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [showPrint, setShowPrint] = useState(false);

  const groupData = [
    { group: "Current Assets", accounts: 8, debit: 750000, credit: 0, netBalance: 750000, type: "Dr" },
    { group: "Fixed Assets", accounts: 5, debit: 450000, credit: 0, netBalance: 450000, type: "Dr" },
    { group: "Current Liabilities", accounts: 6, debit: 0, credit: 320000, netBalance: 320000, type: "Cr" },
    { group: "Loans (Liability)", accounts: 3, debit: 0, credit: 500000, netBalance: 500000, type: "Cr" },
    { group: "Capital Account", accounts: 1, debit: 0, credit: 800000, netBalance: 800000, type: "Cr" },
    { group: "Sales Accounts", accounts: 4, debit: 0, credit: 850000, netBalance: 850000, type: "Cr" },
    { group: "Purchase Accounts", accounts: 3, debit: 550000, credit: 0, netBalance: 550000, type: "Dr" },
    { group: "Direct Expenses", accounts: 5, debit: 280000, credit: 0, netBalance: 280000, type: "Dr" },
    { group: "Indirect Expenses", accounts: 7, debit: 145000, credit: 0, netBalance: 145000, type: "Dr" },
    { group: "Indirect Income", accounts: 2, debit: 0, credit: 65000, netBalance: 65000, type: "Cr" }
  ];

  const totalAccounts = groupData.reduce((sum, g) => sum + g.accounts, 0);
  const totalDebit = groupData.reduce((sum, g) => sum + g.debit, 0);
  const totalCredit = groupData.reduce((sum, g) => sum + g.credit, 0);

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
            <h1 className="text-2xl font-bold">Group Summary</h1>
            <p className="text-muted-foreground">Summary of all account groups with balances</p>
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
        <Card className="p-4 bg-purple-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-purple-700">Total Groups</p><p className="text-2xl font-bold text-purple-800">{groupData.length}</p></div>
            <FolderTree className="h-8 w-8 text-purple-600" />
          </div>
        </Card>
        <Card className="p-4 bg-blue-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-blue-700">Total Accounts</p><p className="text-2xl font-bold text-blue-800">{totalAccounts}</p></div>
            <FolderTree className="h-8 w-8 text-blue-600" />
          </div>
        </Card>
        <Card className="p-4 bg-green-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-green-700">Accounts/Group</p><p className="text-2xl font-bold text-green-800">{(totalAccounts / groupData.length).toFixed(1)}</p></div>
            <FolderTree className="h-8 w-8 text-green-600" />
          </div>
        </Card>
      </div>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <h2 className="text-xl font-bold mt-4">GROUP SUMMARY</h2>
            <p className="text-sm">As on {formatDate(toDate)}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-purple-100 border-b-2 border-purple-300">
                  <th className="text-left p-3 border">Group Name</th>
                  <th className="text-center p-3 border">Accounts</th>
                  <th className="text-right p-3 border">Debit (₹)</th>
                  <th className="text-right p-3 border">Credit (₹)</th>
                  <th className="text-right p-3 border">Net Balance (₹)</th>
                  <th className="text-center p-3 border">Dr/Cr</th>
                </tr>
              </thead>
              <tbody>
                {groupData.map((group, index) => (
                  <tr key={index} className="border-b hover:bg-purple-50">
                    <td 
                      className="p-3 border font-semibold text-blue-600 hover:text-blue-800 hover:underline cursor-pointer print:text-black print:no-underline"
                      onClick={() => onDrillDown && onDrillDown('ledger', {
                        accountCode: `GRP-${index + 1}`,
                        accountName: group.group,
                        group: group.group
                      })}
                      title="Click to view group details"
                    >
                      {group.group}
                    </td>
                    <td className="p-3 border text-center">{group.accounts}</td>
                    <td className="p-3 border text-right">{group.debit > 0 ? `₹${group.debit.toLocaleString('en-IN')}` : '-'}</td>
                    <td className="p-3 border text-right">{group.credit > 0 ? `₹${group.credit.toLocaleString('en-IN')}` : '-'}</td>
                    <td className={`p-3 border text-right font-semibold ${group.type === 'Dr' ? 'text-blue-700' : 'text-green-700'}`}>
                      ₹{group.netBalance.toLocaleString('en-IN')}
                    </td>
                    <td className="p-3 border text-center">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${group.type === 'Dr' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                        {group.type}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-purple-200 font-bold border-t-2 border-purple-400">
                  <td className="p-3 border">TOTAL</td>
                  <td className="p-3 border text-center">{totalAccounts}</td>
                  <td className="p-3 border text-right">₹{totalDebit.toLocaleString('en-IN')}</td>
                  <td className="p-3 border text-right">₹{totalCredit.toLocaleString('en-IN')}</td>
                  <td className="p-3 border text-right" colSpan={2}>-</td>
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
