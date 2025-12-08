import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ArrowLeft, Printer, Download, Calendar, ShoppingCart, Package } from "lucide-react";

interface SalesPurchaseRegisterReportProps {
  onClose: () => void;
  onDrillDown?: (targetReport: string, data: any) => void;
}

export function SalesPurchaseRegisterReport({ onClose, onDrillDown }: SalesPurchaseRegisterReportProps) {
  const [fromDate, setFromDate] = useState(new Date(new Date().getFullYear(), 3, 1).toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [activeTab, setActiveTab] = useState("sales");
  const [showPrint, setShowPrint] = useState(false);

  const salesRegister = [
    { date: "2024-01-15", invoiceNo: "INV-2024-001", customer: "ABC Traders Ltd", gstin: "27AAAAA1234A1Z5", taxableValue: 100000, cgst: 9000, sgst: 9000, igst: 0, total: 118000 },
    { date: "2024-01-18", invoiceNo: "INV-2024-002", customer: "XYZ Enterprises", gstin: "29BBBBB5678B1Z3", taxableValue: 75000, cgst: 0, sgst: 0, igst: 13500, total: 88500 },
    { date: "2024-01-22", invoiceNo: "INV-2024-003", customer: "PQR Industries", gstin: "27CCCCC9012C1Z1", taxableValue: 150000, cgst: 13500, sgst: 13500, igst: 0, total: 177000 },
    { date: "2024-01-25", invoiceNo: "INV-2024-004", customer: "LMN Solutions", gstin: "27DDDDD3456D1Z8", taxableValue: 85000, cgst: 7650, sgst: 7650, igst: 0, total: 100300 },
    { date: "2024-01-28", invoiceNo: "INV-2024-005", customer: "RST Pvt Ltd", gstin: "36EEEEE7890E1Z2", taxableValue: 125000, cgst: 0, sgst: 0, igst: 22500, total: 147500 }
  ];

  const purchaseRegister = [
    { date: "2024-01-10", invoiceNo: "PINV-001", supplier: "Supplier A Ltd", gstin: "27FFFFF1234F1Z9", taxableValue: 80000, cgst: 7200, sgst: 7200, igst: 0, total: 94400 },
    { date: "2024-01-14", invoiceNo: "PINV-002", supplier: "Supplier B Pvt", gstin: "29GGGGG5678G1Z4", taxableValue: 60000, cgst: 0, sgst: 0, igst: 10800, total: 70800 },
    { date: "2024-01-20", invoiceNo: "PINV-003", supplier: "Supplier C Corp", gstin: "27HHHHH9012H1Z6", taxableValue: 120000, cgst: 10800, sgst: 10800, igst: 0, total: 141600 },
    { date: "2024-01-24", invoiceNo: "PINV-004", supplier: "Supplier D Traders", gstin: "27IIIII3456I1Z0", taxableValue: 45000, cgst: 4050, sgst: 4050, igst: 0, total: 53100 },
    { date: "2024-01-30", invoiceNo: "PINV-005", supplier: "Supplier E Enterprises", gstin: "19JJJJJ7890J1Z7", taxableValue: 95000, cgst: 0, sgst: 0, igst: 17100, total: 112100 }
  ];

  const salesTotals = {
    taxableValue: salesRegister.reduce((sum, s) => sum + s.taxableValue, 0),
    cgst: salesRegister.reduce((sum, s) => sum + s.cgst, 0),
    sgst: salesRegister.reduce((sum, s) => sum + s.sgst, 0),
    igst: salesRegister.reduce((sum, s) => sum + s.igst, 0),
    total: salesRegister.reduce((sum, s) => sum + s.total, 0)
  };

  const purchaseTotals = {
    taxableValue: purchaseRegister.reduce((sum, p) => sum + p.taxableValue, 0),
    cgst: purchaseRegister.reduce((sum, p) => sum + p.cgst, 0),
    sgst: purchaseRegister.reduce((sum, p) => sum + p.sgst, 0),
    igst: purchaseRegister.reduce((sum, p) => sum + p.igst, 0),
    total: purchaseRegister.reduce((sum, p) => sum + p.total, 0)
  };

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
            <h1 className="text-2xl font-bold">Sales & Purchase Register</h1>
            <p className="text-muted-foreground">Complete sales and purchase transactions with GST details</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}><Printer className="h-4 w-4 mr-2" />Print</Button>
          <Button variant="outline"><Download className="h-4 w-4 mr-2" />Export to Excel</Button>
        </div>
      </div>

      <Card className="p-4 print:hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div><Label>From Date</Label><Input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} /></div>
          <div><Label>To Date</Label><Input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} /></div>
          <div className="flex items-end"><Button className="w-full saffron-gradient"><Calendar className="h-4 w-4 mr-2" />Generate</Button></div>
        </div>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-2 w-full md:w-96">
          <TabsTrigger value="sales" className="flex items-center gap-2">
            <ShoppingCart className="h-4 w-4" />
            Sales Register
          </TabsTrigger>
          <TabsTrigger value="purchase" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            Purchase Register
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sales" className="space-y-4">
          <div className="grid grid-cols-3 gap-4 print:hidden">
            <Card className="p-4 bg-green-50">
              <p className="text-sm text-green-700">Total Sales</p>
              <p className="text-2xl font-bold text-green-800">₹{salesTotals.total.toLocaleString('en-IN')}</p>
            </Card>
            <Card className="p-4 bg-blue-50">
              <p className="text-sm text-blue-700">Taxable Value</p>
              <p className="text-2xl font-bold text-blue-800">₹{salesTotals.taxableValue.toLocaleString('en-IN')}</p>
            </Card>
            <Card className="p-4 bg-purple-50">
              <p className="text-sm text-purple-700">Total GST</p>
              <p className="text-2xl font-bold text-purple-800">₹{(salesTotals.cgst + salesTotals.sgst + salesTotals.igst).toLocaleString('en-IN')}</p>
            </Card>
          </div>

          <div className={showPrint ? "print-content" : ""}>
            <Card className="p-6">
              <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
                <h1 className="text-2xl font-bold">Your Company Name</h1>
                <h2 className="text-xl font-bold mt-4">SALES REGISTER</h2>
                <p className="text-sm">From {formatDate(fromDate)} to {formatDate(toDate)}</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-green-100 border-b-2 border-green-300">
                      <th className="text-left p-3 border">Date</th>
                      <th className="text-left p-3 border">Invoice No</th>
                      <th className="text-left p-3 border">Customer Name</th>
                      <th className="text-left p-3 border">GSTIN</th>
                      <th className="text-right p-3 border">Taxable Value</th>
                      <th className="text-right p-3 border">CGST</th>
                      <th className="text-right p-3 border">SGST</th>
                      <th className="text-right p-3 border">IGST</th>
                      <th className="text-right p-3 border">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salesRegister.map((sale, index) => (
                      <tr key={index} className="border-b hover:bg-green-50">
                        <td className="p-3 border">{formatDate(sale.date)}</td>
                        <td 
                          className="p-3 border font-mono text-blue-600 hover:text-blue-800 hover:underline cursor-pointer print:text-black print:no-underline"
                          onClick={() => onDrillDown && onDrillDown('voucher', { voucherNo: sale.invoiceNo, voucherType: 'Sales', date: sale.date })}
                          title="Click to view invoice"
                        >
                          {sale.invoiceNo}
                        </td>
                        <td className="p-3 border">{sale.customer}</td>
                        <td className="p-3 border font-mono text-xs">{sale.gstin}</td>
                        <td className="p-3 border text-right">₹{sale.taxableValue.toLocaleString('en-IN')}</td>
                        <td className="p-3 border text-right">{sale.cgst > 0 ? `₹${sale.cgst.toLocaleString('en-IN')}` : '-'}</td>
                        <td className="p-3 border text-right">{sale.sgst > 0 ? `₹${sale.sgst.toLocaleString('en-IN')}` : '-'}</td>
                        <td className="p-3 border text-right">{sale.igst > 0 ? `₹${sale.igst.toLocaleString('en-IN')}` : '-'}</td>
                        <td className="p-3 border text-right font-semibold">₹{sale.total.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-green-200 font-bold border-t-2 border-green-400">
                      <td colSpan={4} className="p-3 border text-right">TOTAL:</td>
                      <td className="p-3 border text-right">₹{salesTotals.taxableValue.toLocaleString('en-IN')}</td>
                      <td className="p-3 border text-right">₹{salesTotals.cgst.toLocaleString('en-IN')}</td>
                      <td className="p-3 border text-right">₹{salesTotals.sgst.toLocaleString('en-IN')}</td>
                      <td className="p-3 border text-right">₹{salesTotals.igst.toLocaleString('en-IN')}</td>
                      <td className="p-3 border text-right">₹{salesTotals.total.toLocaleString('en-IN')}</td>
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

        <TabsContent value="purchase" className="space-y-4">
          <div className="grid grid-cols-3 gap-4 print:hidden">
            <Card className="p-4 bg-orange-50">
              <p className="text-sm text-orange-700">Total Purchases</p>
              <p className="text-2xl font-bold text-orange-800">₹{purchaseTotals.total.toLocaleString('en-IN')}</p>
            </Card>
            <Card className="p-4 bg-blue-50">
              <p className="text-sm text-blue-700">Taxable Value</p>
              <p className="text-2xl font-bold text-blue-800">₹{purchaseTotals.taxableValue.toLocaleString('en-IN')}</p>
            </Card>
            <Card className="p-4 bg-purple-50">
              <p className="text-sm text-purple-700">Total GST</p>
              <p className="text-2xl font-bold text-purple-800">₹{(purchaseTotals.cgst + purchaseTotals.sgst + purchaseTotals.igst).toLocaleString('en-IN')}</p>
            </Card>
          </div>

          <div className={showPrint ? "print-content" : ""}>
            <Card className="p-6">
              <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
                <h1 className="text-2xl font-bold">Your Company Name</h1>
                <h2 className="text-xl font-bold mt-4">PURCHASE REGISTER</h2>
                <p className="text-sm">From {formatDate(fromDate)} to {formatDate(toDate)}</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-orange-100 border-b-2 border-orange-300">
                      <th className="text-left p-3 border">Date</th>
                      <th className="text-left p-3 border">Invoice No</th>
                      <th className="text-left p-3 border">Supplier Name</th>
                      <th className="text-left p-3 border">GSTIN</th>
                      <th className="text-right p-3 border">Taxable Value</th>
                      <th className="text-right p-3 border">CGST</th>
                      <th className="text-right p-3 border">SGST</th>
                      <th className="text-right p-3 border">IGST</th>
                      <th className="text-right p-3 border">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {purchaseRegister.map((purchase, index) => (
                      <tr key={index} className="border-b hover:bg-orange-50">
                        <td className="p-3 border">{formatDate(purchase.date)}</td>
                        <td 
                          className="p-3 border font-mono text-blue-600 hover:text-blue-800 hover:underline cursor-pointer print:text-black print:no-underline"
                          onClick={() => onDrillDown && onDrillDown('voucher', { voucherNo: purchase.invoiceNo, voucherType: 'Purchase', date: purchase.date })}
                          title="Click to view invoice"
                        >
                          {purchase.invoiceNo}
                        </td>
                        <td className="p-3 border">{purchase.supplier}</td>
                        <td className="p-3 border font-mono text-xs">{purchase.gstin}</td>
                        <td className="p-3 border text-right">₹{purchase.taxableValue.toLocaleString('en-IN')}</td>
                        <td className="p-3 border text-right">{purchase.cgst > 0 ? `₹${purchase.cgst.toLocaleString('en-IN')}` : '-'}</td>
                        <td className="p-3 border text-right">{purchase.sgst > 0 ? `₹${purchase.sgst.toLocaleString('en-IN')}` : '-'}</td>
                        <td className="p-3 border text-right">{purchase.igst > 0 ? `₹${purchase.igst.toLocaleString('en-IN')}` : '-'}</td>
                        <td className="p-3 border text-right font-semibold">₹{purchase.total.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-orange-200 font-bold border-t-2 border-orange-400">
                      <td colSpan={4} className="p-3 border text-right">TOTAL:</td>
                      <td className="p-3 border text-right">₹{purchaseTotals.taxableValue.toLocaleString('en-IN')}</td>
                      <td className="p-3 border text-right">₹{purchaseTotals.cgst.toLocaleString('en-IN')}</td>
                      <td className="p-3 border text-right">₹{purchaseTotals.sgst.toLocaleString('en-IN')}</td>
                      <td className="p-3 border text-right">₹{purchaseTotals.igst.toLocaleString('en-IN')}</td>
                      <td className="p-3 border text-right">₹{purchaseTotals.total.toLocaleString('en-IN')}</td>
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
