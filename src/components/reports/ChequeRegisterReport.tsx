import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ArrowLeft, Printer, Download, Calendar } from "lucide-react";

interface ChequeRegisterReportProps {
  onClose: () => void;
}

export function ChequeRegisterReport({ onClose }: ChequeRegisterReportProps) {
  const [fromDate, setFromDate] = useState(new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [status, setStatus] = useState("all");
  const [showPrint, setShowPrint] = useState(false);

  const cheques = [
    { date: "2024-01-15", chequeNo: "456789", type: "Issued", party: "ABC Suppliers", bank: "SBI Current", amount: 85000, status: "Cleared", clearDate: "2024-01-20" },
    { date: "2024-01-18", chequeNo: "456790", type: "Issued", party: "XYZ Traders", bank: "SBI Current", amount: 45000, status: "Pending", clearDate: null },
    { date: "2024-01-20", chequeNo: "CH123456", type: "Received", party: "Customer A", bank: "HDFC", amount: 125000, status: "Cleared", clearDate: "2024-01-25" },
    { date: "2024-01-22", chequeNo: "456791", type: "Issued", party: "PQR Services", bank: "SBI Current", amount: 28000, status: "Cleared", clearDate: "2024-01-28" },
    { date: "2024-01-25", chequeNo: "CH789012", type: "Received", party: "Customer B", bank: "ICICI", amount: 95000, status: "Pending", clearDate: null },
    { date: "2024-01-28", chequeNo: "456792", type: "Issued", party: "LMN Contractors", bank: "SBI Current", amount: 150000, status: "Bounced", clearDate: null },
    { date: "2024-01-30", chequeNo: "CH345678", type: "Received", party: "Customer C", bank: "Axis", amount: 75000, status: "Cleared", clearDate: "2024-02-05" }
  ];

  const filteredCheques = status === "all" ? cheques : cheques.filter(c => c.status.toLowerCase() === status);

  const totalIssued = cheques.filter(c => c.type === "Issued").reduce((sum, c) => sum + c.amount, 0);
  const totalReceived = cheques.filter(c => c.type === "Received").reduce((sum, c) => sum + c.amount, 0);
  const pendingCount = cheques.filter(c => c.status === "Pending").length;

  const handlePrint = () => {
    setShowPrint(true);
    setTimeout(() => { window.print(); setShowPrint(false); }, 100);
  };

  const formatDate = (date: string | null) => {
    return date ? new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '-';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Cleared": return <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Cleared</span>;
      case "Pending": return <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">Pending</span>;
      case "Bounced": return <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Bounced</span>;
      default: return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onClose}><ArrowLeft className="h-4 w-4" /></Button>
          <div>
            <h1 className="text-2xl font-bold">Cheque Register</h1>
            <p className="text-muted-foreground">Track issued and received cheques</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}><Printer className="h-4 w-4 mr-2" />Print</Button>
          <Button variant="outline"><Download className="h-4 w-4 mr-2" />Export</Button>
        </div>
      </div>

      <Card className="p-4 print:hidden">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div><Label>From Date</Label><Input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} /></div>
          <div><Label>To Date</Label><Input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} /></div>
          <div>
            <Label>Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="cleared">Cleared</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="bounced">Bounced</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end"><Button className="w-full saffron-gradient"><Calendar className="h-4 w-4 mr-2" />Generate</Button></div>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-4 print:hidden">
        <Card className="p-4 bg-red-50"><div><p className="text-sm text-red-700">Cheques Issued</p><p className="text-2xl font-bold text-red-800">₹{totalIssued.toLocaleString('en-IN')}</p></div></Card>
        <Card className="p-4 bg-green-50"><div><p className="text-sm text-green-700">Cheques Received</p><p className="text-2xl font-bold text-green-800">₹{totalReceived.toLocaleString('en-IN')}</p></div></Card>
        <Card className="p-4 bg-yellow-50"><div><p className="text-sm text-yellow-700">Pending Clearance</p><p className="text-2xl font-bold text-yellow-800">{pendingCount}</p></div></Card>
      </div>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <h2 className="text-xl font-bold mt-4">CHEQUE REGISTER</h2>
            <p className="text-sm">From {formatDate(fromDate)} to {formatDate(toDate)}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-indigo-100 border-b-2 border-indigo-300">
                  <th className="text-left p-3 border">Date</th>
                  <th className="text-left p-3 border">Cheque No</th>
                  <th className="text-left p-3 border">Type</th>
                  <th className="text-left p-3 border">Party Name</th>
                  <th className="text-left p-3 border">Bank</th>
                  <th className="text-right p-3 border">Amount (₹)</th>
                  <th className="text-center p-3 border">Status</th>
                  <th className="text-left p-3 border">Clear Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredCheques.map((cheque, index) => (
                  <tr key={index} className="border-b hover:bg-indigo-50">
                    <td className="p-3 border">{formatDate(cheque.date)}</td>
                    <td className="p-3 border font-mono">{cheque.chequeNo}</td>
                    <td className="p-3 border"><span className={`font-semibold ${cheque.type === "Issued" ? "text-red-600" : "text-green-600"}`}>{cheque.type}</span></td>
                    <td className="p-3 border">{cheque.party}</td>
                    <td className="p-3 border">{cheque.bank}</td>
                    <td className="p-3 border text-right font-medium">₹{cheque.amount.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-center">{getStatusBadge(cheque.status)}</td>
                    <td className="p-3 border">{formatDate(cheque.clearDate)}</td>
                  </tr>
                ))}
              </tbody>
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
