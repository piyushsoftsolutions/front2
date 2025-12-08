import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ArrowLeft, Printer, Download, Calendar, PackageSearch } from "lucide-react";

interface BatchWiseReportProps {
  onClose: () => void;
}

export function BatchWiseReport({ onClose }: BatchWiseReportProps) {
  const [asOnDate, setAsOnDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedProduct, setSelectedProduct] = useState("all");
  const [showPrint, setShowPrint] = useState(false);

  const batchData = [
    { product: "Widget A", batch: "BATCH-2024-001", mfgDate: "2024-01-15", expiryDate: "2025-01-15", qty: 450, rate: 100, value: 45000 },
    { product: "Widget A", batch: "BATCH-2024-015", mfgDate: "2024-03-20", expiryDate: "2025-03-20", qty: 320, rate: 105, value: 33600 },
    { product: "Widget B", batch: "BATCH-2024-008", mfgDate: "2024-02-10", expiryDate: "2025-02-10", qty: 280, rate: 150, value: 42000 },
    { product: "Widget B", batch: "BATCH-2024-022", mfgDate: "2024-04-05", expiryDate: "2025-04-05", qty: 195, rate: 155, value: 30225 },
    { product: "Gadget X", batch: "BATCH-2024-012", mfgDate: "2024-02-28", expiryDate: "2026-02-28", qty: 175, rate: 250, value: 43750 },
    { product: "Gadget X", batch: "BATCH-2024-019", mfgDate: "2024-03-15", expiryDate: "2026-03-15", qty: 145, rate: 255, value: 36975 },
    { product: "Gadget Y", batch: "BATCH-2024-005", mfgDate: "2024-01-25", expiryDate: "2025-07-25", qty: 225, rate: 300, value: 67500 },
    { product: "Gadget Z", batch: "BATCH-2024-018", mfgDate: "2024-03-10", expiryDate: "2026-03-10", qty: 165, rate: 350, value: 57750 }
  ];

  const totalQty = batchData.reduce((sum, b) => sum + b.qty, 0);
  const totalValue = batchData.reduce((sum, b) => sum + b.value, 0);

  const handlePrint = () => {
    setShowPrint(true);
    setTimeout(() => { window.print(); setShowPrint(false); }, 100);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const isNearExpiry = (expiryDate: string) => {
    const expiry = new Date(expiryDate);
    const today = new Date();
    const daysUntilExpiry = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 3600 * 24));
    return daysUntilExpiry <= 90;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onClose}><ArrowLeft className="h-4 w-4" /></Button>
          <div>
            <h1 className="text-2xl font-bold">Batch-wise Stock Report</h1>
            <p className="text-muted-foreground">Batch tracking with manufacturing and expiry dates</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}><Printer className="h-4 w-4 mr-2" />Print</Button>
          <Button variant="outline"><Download className="h-4 w-4 mr-2" />Export</Button>
        </div>
      </div>

      <Card className="p-4 print:hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label>Product</Label>
            <Select value={selectedProduct} onValueChange={setSelectedProduct}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Products</SelectItem>
                <SelectItem value="widget-a">Widget A</SelectItem>
                <SelectItem value="widget-b">Widget B</SelectItem>
                <SelectItem value="gadget-x">Gadget X</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div><Label>As On Date</Label><Input type="date" value={asOnDate} onChange={(e) => setAsOnDate(e.target.value)} /></div>
          <div className="flex items-end"><Button className="w-full saffron-gradient"><Calendar className="h-4 w-4 mr-2" />Generate</Button></div>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-4 print:hidden">
        <Card className="p-4 bg-cyan-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-cyan-700">Total Batches</p><p className="text-2xl font-bold text-cyan-800">{batchData.length}</p></div>
            <PackageSearch className="h-8 w-8 text-cyan-600" />
          </div>
        </Card>
        <Card className="p-4 bg-blue-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-blue-700">Total Quantity</p><p className="text-2xl font-bold text-blue-800">{totalQty}</p></div>
            <PackageSearch className="h-8 w-8 text-blue-600" />
          </div>
        </Card>
        <Card className="p-4 bg-purple-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-purple-700">Total Value</p><p className="text-2xl font-bold text-purple-800">₹{totalValue.toLocaleString('en-IN')}</p></div>
            <PackageSearch className="h-8 w-8 text-purple-600" />
          </div>
        </Card>
      </div>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <h2 className="text-xl font-bold mt-4">BATCH-WISE STOCK REPORT</h2>
            <p className="text-sm">As on {formatDate(asOnDate)}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-cyan-100 border-b-2 border-cyan-300">
                  <th className="text-left p-3 border">Product</th>
                  <th className="text-left p-3 border">Batch No</th>
                  <th className="text-left p-3 border">Mfg Date</th>
                  <th className="text-left p-3 border">Expiry Date</th>
                  <th className="text-right p-3 border">Quantity</th>
                  <th className="text-right p-3 border">Rate (₹)</th>
                  <th className="text-right p-3 border">Value (₹)</th>
                  <th className="text-center p-3 border print:hidden">Status</th>
                </tr>
              </thead>
              <tbody>
                {batchData.map((batch, index) => (
                  <tr key={index} className={`border-b hover:bg-cyan-50 ${isNearExpiry(batch.expiryDate) ? 'bg-orange-50' : ''}`}>
                    <td className="p-3 border font-semibold">{batch.product}</td>
                    <td className="p-3 border font-mono text-xs">{batch.batch}</td>
                    <td className="p-3 border">{formatDate(batch.mfgDate)}</td>
                    <td className="p-3 border">{formatDate(batch.expiryDate)}</td>
                    <td className="p-3 border text-right">{batch.qty}</td>
                    <td className="p-3 border text-right">₹{batch.rate.toFixed(2)}</td>
                    <td className="p-3 border text-right font-semibold">₹{batch.value.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-center print:hidden">
                      {isNearExpiry(batch.expiryDate) ? (
                        <span className="px-2 py-1 rounded text-xs font-semibold bg-orange-100 text-orange-800">
                          Near Expiry
                        </span>
                      ) : (
                        <span className="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-800">
                          Good
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-cyan-200 font-bold border-t-2 border-cyan-400">
                  <td colSpan={4} className="p-3 border text-right">TOTAL:</td>
                  <td className="p-3 border text-right">{totalQty}</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">₹{totalValue.toLocaleString('en-IN')}</td>
                  <td className="p-3 border print:hidden"></td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg text-sm print:hidden">
            <p className="font-semibold text-amber-800 mb-1">Note:</p>
            <p className="text-amber-700">Batches highlighted in orange are nearing expiry (within 90 days). Please prioritize dispatching these batches first.</p>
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
