import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ArrowLeft, Printer, Download, Calendar, Users, Building } from "lucide-react";

interface OutstandingReportProps {
  onClose: () => void;
}

export function OutstandingReport({ onClose }: OutstandingReportProps) {
  const [asOnDate, setAsOnDate] = useState(new Date().toISOString().split('T')[0]);
  const [activeTab, setActiveTab] = useState("receivables");
  const [showPrint, setShowPrint] = useState(false);

  const receivables = [
    { customer: "ABC Traders Ltd", invoiceNo: "INV-2024-045", invoiceDate: "2024-06-15", dueDate: "2024-07-15", amount: 125000, days: 25, ageing: "0-30" },
    { customer: "XYZ Enterprises", invoiceNo: "INV-2024-038", invoiceDate: "2024-05-20", dueDate: "2024-06-20", amount: 85000, days: 50, ageing: "31-60" },
    { customer: "PQR Industries", invoiceNo: "INV-2024-052", invoiceDate: "2024-07-01", dueDate: "2024-08-01", amount: 200000, days: 9, ageing: "0-30" },
    { customer: "LMN Solutions", invoiceNo: "INV-2024-028", invoiceDate: "2024-04-10", dueDate: "2024-05-10", amount: 65000, days: 91, ageing: "91-180" },
    { customer: "RST Pvt Ltd", invoiceNo: "INV-2024-049", invoiceDate: "2024-06-25", dueDate: "2024-07-25", amount: 150000, days: 15, ageing: "0-30" }
  ];

  const payables = [
    { supplier: "Supplier A Ltd", invoiceNo: "PINV-2024-101", invoiceDate: "2024-06-10", dueDate: "2024-07-10", amount: 95000, days: 30, ageing: "0-30" },
    { supplier: "Supplier B Corp", invoiceNo: "PINV-2024-095", invoiceDate: "2024-05-15", dueDate: "2024-06-15", amount: 120000, days: 55, ageing: "31-60" },
    { supplier: "Supplier C Traders", invoiceNo: "PINV-2024-108", invoiceDate: "2024-07-05", dueDate: "2024-08-05", amount: 75000, days: 5, ageing: "0-30" },
    { supplier: "Supplier D Pvt Ltd", invoiceNo: "PINV-2024-088", invoiceDate: "2024-04-20", dueDate: "2024-05-20", amount: 55000, days: 81, ageing: "61-90" },
    { supplier: "Supplier E Inc", invoiceNo: "PINV-2024-102", invoiceDate: "2024-06-18", dueDate: "2024-07-18", amount: 110000, days: 22, ageing: "0-30" }
  ];

  const totalReceivables = receivables.reduce((sum, r) => sum + r.amount, 0);
  const totalPayables = payables.reduce((sum, p) => sum + p.amount, 0);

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
            <h1 className="text-2xl font-bold">Outstanding Report</h1>
            <p className="text-muted-foreground">Receivables and payables analysis</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}><Printer className="h-4 w-4 mr-2" />Print</Button>
          <Button variant="outline"><Download className="h-4 w-4 mr-2" />Export</Button>
        </div>
      </div>

      <Card className="p-4 print:hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><Label>As On Date</Label><Input type="date" value={asOnDate} onChange={(e) => setAsOnDate(e.target.value)} /></div>
          <div className="flex items-end"><Button className="w-full saffron-gradient"><Calendar className="h-4 w-4 mr-2" />Generate</Button></div>
        </div>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-2 w-full md:w-96">
          <TabsTrigger value="receivables" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Receivables
          </TabsTrigger>
          <TabsTrigger value="payables" className="flex items-center gap-2">
            <Building className="h-4 w-4" />
            Payables
          </TabsTrigger>
        </TabsList>

        <TabsContent value="receivables" className="space-y-4">
          <div className="grid grid-cols-3 gap-4 print:hidden">
            <Card className="p-4 bg-green-50">
              <p className="text-sm text-green-700">Total Receivables</p>
              <p className="text-2xl font-bold text-green-800">₹{totalReceivables.toLocaleString('en-IN')}</p>
            </Card>
            <Card className="p-4 bg-blue-50">
              <p className="text-sm text-blue-700">Total Customers</p>
              <p className="text-2xl font-bold text-blue-800">{receivables.length}</p>
            </Card>
            <Card className="p-4 bg-orange-50">
              <p className="text-sm text-orange-700">Avg Days Outstanding</p>
              <p className="text-2xl font-bold text-orange-800">{Math.round(receivables.reduce((sum, r) => sum + r.days, 0) / receivables.length)}</p>
            </Card>
          </div>

          <div className={showPrint ? "print-content" : ""}>
            <Card className="p-6">
              <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
                <h1 className="text-2xl font-bold">Your Company Name</h1>
                <h2 className="text-xl font-bold mt-4">OUTSTANDING RECEIVABLES</h2>
                <p className="text-sm">As on {formatDate(asOnDate)}</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-green-100 border-b-2 border-green-300">
                      <th className="text-left p-3 border">Customer</th>
                      <th className="text-left p-3 border">Invoice No</th>
                      <th className="text-left p-3 border">Invoice Date</th>
                      <th className="text-left p-3 border">Due Date</th>
                      <th className="text-right p-3 border">Amount (₹)</th>
                      <th className="text-center p-3 border">Days</th>
                      <th className="text-center p-3 border">Ageing</th>
                    </tr>
                  </thead>
                  <tbody>
                    {receivables.map((item, index) => (
                      <tr key={index} className="border-b hover:bg-green-50">
                        <td className="p-3 border font-semibold">{item.customer}</td>
                        <td className="p-3 border font-mono text-blue-600">{item.invoiceNo}</td>
                        <td className="p-3 border">{formatDate(item.invoiceDate)}</td>
                        <td className="p-3 border">{formatDate(item.dueDate)}</td>
                        <td className="p-3 border text-right font-semibold">₹{item.amount.toLocaleString('en-IN')}</td>
                        <td className="p-3 border text-center">{item.days}</td>
                        <td className="p-3 border text-center">
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            item.ageing === '0-30' ? 'bg-green-100 text-green-800' :
                            item.ageing === '31-60' ? 'bg-yellow-100 text-yellow-800' :
                            item.ageing === '61-90' ? 'bg-orange-100 text-orange-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {item.ageing}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-green-200 font-bold border-t-2 border-green-400">
                      <td colSpan={4} className="p-3 border text-right">TOTAL:</td>
                      <td className="p-3 border text-right">₹{totalReceivables.toLocaleString('en-IN')}</td>
                      <td colSpan={2} className="p-3 border"></td>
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
        </TabsContent>

        <TabsContent value="payables" className="space-y-4">
          <div className="grid grid-cols-3 gap-4 print:hidden">
            <Card className="p-4 bg-red-50">
              <p className="text-sm text-red-700">Total Payables</p>
              <p className="text-2xl font-bold text-red-800">₹{totalPayables.toLocaleString('en-IN')}</p>
            </Card>
            <Card className="p-4 bg-blue-50">
              <p className="text-sm text-blue-700">Total Suppliers</p>
              <p className="text-2xl font-bold text-blue-800">{payables.length}</p>
            </Card>
            <Card className="p-4 bg-orange-50">
              <p className="text-sm text-orange-700">Avg Days Outstanding</p>
              <p className="text-2xl font-bold text-orange-800">{Math.round(payables.reduce((sum, p) => sum + p.days, 0) / payables.length)}</p>
            </Card>
          </div>

          <div className={showPrint ? "print-content" : ""}>
            <Card className="p-6">
              <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
                <h1 className="text-2xl font-bold">Your Company Name</h1>
                <h2 className="text-xl font-bold mt-4">OUTSTANDING PAYABLES</h2>
                <p className="text-sm">As on {formatDate(asOnDate)}</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-red-100 border-b-2 border-red-300">
                      <th className="text-left p-3 border">Supplier</th>
                      <th className="text-left p-3 border">Invoice No</th>
                      <th className="text-left p-3 border">Invoice Date</th>
                      <th className="text-left p-3 border">Due Date</th>
                      <th className="text-right p-3 border">Amount (₹)</th>
                      <th className="text-center p-3 border">Days</th>
                      <th className="text-center p-3 border">Ageing</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payables.map((item, index) => (
                      <tr key={index} className="border-b hover:bg-red-50">
                        <td className="p-3 border font-semibold">{item.supplier}</td>
                        <td className="p-3 border font-mono text-blue-600">{item.invoiceNo}</td>
                        <td className="p-3 border">{formatDate(item.invoiceDate)}</td>
                        <td className="p-3 border">{formatDate(item.dueDate)}</td>
                        <td className="p-3 border text-right font-semibold">₹{item.amount.toLocaleString('en-IN')}</td>
                        <td className="p-3 border text-center">{item.days}</td>
                        <td className="p-3 border text-center">
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            item.ageing === '0-30' ? 'bg-green-100 text-green-800' :
                            item.ageing === '31-60' ? 'bg-yellow-100 text-yellow-800' :
                            item.ageing === '61-90' ? 'bg-orange-100 text-orange-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {item.ageing}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-red-200 font-bold border-t-2 border-red-400">
                      <td colSpan={4} className="p-3 border text-right">TOTAL:</td>
                      <td className="p-3 border text-right">₹{totalPayables.toLocaleString('en-IN')}</td>
                      <td colSpan={2} className="p-3 border"></td>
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
        </TabsContent>
      </Tabs>

      <style>{`@media print { body * { visibility: hidden; } .print-content, .print-content * { visibility: visible; } .print-content { position: absolute; left: 0; top: 0; width: 100%; } }`}</style>
    </div>
  );
}
