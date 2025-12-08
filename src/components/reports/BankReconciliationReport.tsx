import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ArrowLeft, Printer, Download, Calendar, CheckCircle, XCircle } from "lucide-react";

interface BankReconciliationReportProps {
  onClose: () => void;
}

export function BankReconciliationReport({ onClose }: BankReconciliationReportProps) {
  const [bankAccount, setBankAccount] = useState("sbi-current");
  const [asOnDate, setAsOnDate] = useState(new Date().toISOString().split('T')[0]);
  const [showPrint, setShowPrint] = useState(false);

  // Mock BRS data
  const bankAccounts = [
    { value: "sbi-current", label: "State Bank of India - Current A/c" },
    { value: "hdfc-savings", label: "HDFC Bank - Savings A/c" },
    { value: "icici-od", label: "ICICI Bank - Overdraft A/c" }
  ];

  const ledgerBalance = 450000;
  const bankStatementBalance = 425000;

  const uncleared = {
    cheques: [
      { date: "2024-01-20", chqNo: "456789", party: "ABC Suppliers", amount: 35000 },
      { date: "2024-01-25", chqNo: "456790", party: "XYZ Traders", amount: 15000 }
    ],
    deposits: [
      { date: "2024-01-28", refNo: "DEP-001", party: "Customer A", amount: 25000 }
    ]
  };

  const bankCharges = [
    { date: "2024-01-15", description: "Bank Charges", amount: 500 },
    { date: "2024-01-20", description: "Interest Charged", amount: 2500 }
  ];

  const directCredits = [
    { date: "2024-01-18", description: "Interest Credited", amount: 3000 }
  ];

  const totalUnclearedCheques = uncleared.cheques.reduce((sum, c) => sum + c.amount, 0);
  const totalUnclearedDeposits = uncleared.deposits.reduce((sum, d) => sum + d.amount, 0);
  const totalBankCharges = bankCharges.reduce((sum, b) => sum + b.amount, 0);
  const totalDirectCredits = directCredits.reduce((sum, d) => sum + d.amount, 0);

  const reconciledBalance = ledgerBalance - totalUnclearedCheques + totalUnclearedDeposits - totalBankCharges + totalDirectCredits;
  const difference = Math.abs(reconciledBalance - bankStatementBalance);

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
            <h1 className="text-2xl font-bold">Bank Reconciliation Statement</h1>
            <p className="text-muted-foreground">Match ledger entries with bank statement</p>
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
            <Label>Bank Account</Label>
            <Select value={bankAccount} onValueChange={setBankAccount}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {bankAccounts.map(acc => (
                  <SelectItem key={acc.value} value={acc.value}>{acc.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>As on Date</Label>
            <Input type="date" value={asOnDate} onChange={(e) => setAsOnDate(e.target.value)} />
          </div>
          <div className="flex items-end">
            <Button className="w-full saffron-gradient"><Calendar className="h-4 w-4 mr-2" />Generate</Button>
          </div>
        </div>
      </Card>

      {/* Status Card */}
      <Card className={`p-4 ${difference === 0 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {difference === 0 ? (
              <CheckCircle className="h-8 w-8 text-green-600" />
            ) : (
              <XCircle className="h-8 w-8 text-red-600" />
            )}
            <div>
              <p className={`font-semibold ${difference === 0 ? 'text-green-800' : 'text-red-800'}`}>
                {difference === 0 ? 'Bank Reconciliation Matched' : 'Reconciliation Difference Found'}
              </p>
              <p className={`text-sm ${difference === 0 ? 'text-green-700' : 'text-red-700'}`}>
                {difference === 0 ? 'Ledger and bank statement are in agreement' : `Difference: ₹${difference.toLocaleString('en-IN')}`}
              </p>
            </div>
          </div>
        </div>
      </Card>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <p className="text-sm">123 Business Street, City, State - 400001</p>
            <h2 className="text-xl font-bold mt-4">BANK RECONCILIATION STATEMENT</h2>
            <p className="text-sm font-semibold">{bankAccounts.find(a => a.value === bankAccount)?.label}</p>
            <p className="text-sm">As on {formatDate(asOnDate)}</p>
          </div>

          {/* BRS Calculation */}
          <div className="space-y-6">
            {/* Starting Balances */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4 bg-blue-50 border-blue-200">
                <p className="text-sm text-blue-700 mb-2">Balance as per Books</p>
                <p className="text-2xl font-bold text-blue-800">₹{ledgerBalance.toLocaleString('en-IN')}</p>
              </Card>
              <Card className="p-4 bg-purple-50 border-purple-200">
                <p className="text-sm text-purple-700 mb-2">Balance as per Bank Statement</p>
                <p className="text-2xl font-bold text-purple-800">₹{bankStatementBalance.toLocaleString('en-IN')}</p>
              </Card>
            </div>

            {/* Reconciliation Items */}
            <div>
              <h3 className="font-bold text-lg mb-3">Reconciliation Items:</h3>
              
              {/* Uncleared Cheques */}
              <div className="mb-4">
                <h4 className="font-semibold text-base mb-2 text-red-700">Less: Cheques Issued but not Presented</h4>
                <table className="w-full border-collapse text-sm mb-2">
                  <thead>
                    <tr className="bg-red-100">
                      <th className="text-left p-2 border">Date</th>
                      <th className="text-left p-2 border">Cheque No</th>
                      <th className="text-left p-2 border">Party</th>
                      <th className="text-right p-2 border">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {uncleared.cheques.map((chq, i) => (
                      <tr key={i} className="border-b">
                        <td className="p-2 border">{formatDate(chq.date)}</td>
                        <td className="p-2 border font-mono">{chq.chqNo}</td>
                        <td className="p-2 border">{chq.party}</td>
                        <td className="p-2 border text-right">{chq.amount.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-red-200 font-semibold">
                      <td colSpan={3} className="p-2 border text-right">Total:</td>
                      <td className="p-2 border text-right">₹{totalUnclearedCheques.toLocaleString('en-IN')}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Uncleared Deposits */}
              <div className="mb-4">
                <h4 className="font-semibold text-base mb-2 text-green-700">Add: Deposits not yet Credited</h4>
                <table className="w-full border-collapse text-sm mb-2">
                  <thead>
                    <tr className="bg-green-100">
                      <th className="text-left p-2 border">Date</th>
                      <th className="text-left p-2 border">Reference No</th>
                      <th className="text-left p-2 border">Party</th>
                      <th className="text-right p-2 border">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {uncleared.deposits.map((dep, i) => (
                      <tr key={i} className="border-b">
                        <td className="p-2 border">{formatDate(dep.date)}</td>
                        <td className="p-2 border font-mono">{dep.refNo}</td>
                        <td className="p-2 border">{dep.party}</td>
                        <td className="p-2 border text-right">{dep.amount.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-green-200 font-semibold">
                      <td colSpan={3} className="p-2 border text-right">Total:</td>
                      <td className="p-2 border text-right">₹{totalUnclearedDeposits.toLocaleString('en-IN')}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Bank Charges */}
              <div className="mb-4">
                <h4 className="font-semibold text-base mb-2 text-orange-700">Less: Bank Charges not Recorded</h4>
                <table className="w-full border-collapse text-sm mb-2">
                  <thead>
                    <tr className="bg-orange-100">
                      <th className="text-left p-2 border">Date</th>
                      <th className="text-left p-2 border">Description</th>
                      <th className="text-right p-2 border">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bankCharges.map((charge, i) => (
                      <tr key={i} className="border-b">
                        <td className="p-2 border">{formatDate(charge.date)}</td>
                        <td className="p-2 border">{charge.description}</td>
                        <td className="p-2 border text-right">{charge.amount.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-orange-200 font-semibold">
                      <td colSpan={2} className="p-2 border text-right">Total:</td>
                      <td className="p-2 border text-right">₹{totalBankCharges.toLocaleString('en-IN')}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Direct Credits */}
              <div className="mb-4">
                <h4 className="font-semibold text-base mb-2 text-blue-700">Add: Direct Credits not Recorded</h4>
                <table className="w-full border-collapse text-sm mb-2">
                  <thead>
                    <tr className="bg-blue-100">
                      <th className="text-left p-2 border">Date</th>
                      <th className="text-left p-2 border">Description</th>
                      <th className="text-right p-2 border">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {directCredits.map((credit, i) => (
                      <tr key={i} className="border-b">
                        <td className="p-2 border">{formatDate(credit.date)}</td>
                        <td className="p-2 border">{credit.description}</td>
                        <td className="p-2 border text-right">{credit.amount.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-blue-200 font-semibold">
                      <td colSpan={2} className="p-2 border text-right">Total:</td>
                      <td className="p-2 border text-right">₹{totalDirectCredits.toLocaleString('en-IN')}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Final Reconciliation */}
            <div className="border-t-2 border-gray-400 pt-4">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b">
                    <td className="py-2 font-semibold">Balance as per Books</td>
                    <td className="py-2 text-right">₹{ledgerBalance.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Less: Uncleared Cheques</td>
                    <td className="py-2 text-right text-red-600">(₹{totalUnclearedCheques.toLocaleString('en-IN')})</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Add: Uncleared Deposits</td>
                    <td className="py-2 text-right text-green-600">₹{totalUnclearedDeposits.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Less: Bank Charges</td>
                    <td className="py-2 text-right text-red-600">(₹{totalBankCharges.toLocaleString('en-IN')})</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Add: Direct Credits</td>
                    <td className="py-2 text-right text-green-600">₹{totalDirectCredits.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="bg-blue-200 font-bold border-t-2 border-blue-400">
                    <td className="py-3">Reconciled Balance</td>
                    <td className="py-3 text-right text-lg">₹{reconciledBalance.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="bg-purple-100 font-semibold">
                    <td className="py-2">Balance as per Bank Statement</td>
                    <td className="py-2 text-right">₹{bankStatementBalance.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className={`font-bold ${difference === 0 ? 'bg-green-200' : 'bg-red-200'}`}>
                    <td className="py-3">Difference</td>
                    <td className="py-3 text-right text-lg">{difference === 0 ? 'NIL' : `₹${difference.toLocaleString('en-IN')}`}</td>
                  </tr>
                </tbody>
              </table>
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
