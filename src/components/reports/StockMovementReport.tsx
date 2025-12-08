import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ArrowLeft, Printer, Download, Calendar, Package, TrendingUp, TrendingDown } from "lucide-react";

interface StockMovementReportProps {
  onClose: () => void;
}

export function StockMovementReport({ onClose }: StockMovementReportProps) {
  const [fromDate, setFromDate] = useState(new Date(new Date().getFullYear(), 3, 1).toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedProduct, setSelectedProduct] = useState("all");
  const [showPrint, setShowPrint] = useState(false);

  const stockMovements = [
    { date: "2024-04-01", voucherType: "Opening Stock", voucherNo: "OB", product: "Widget A", inQty: 500, outQty: 0, balance: 500, rate: 100, value: 50000 },
    { date: "2024-04-05", voucherType: "Purchase", voucherNo: "P-001", product: "Widget A", inQty: 200, outQty: 0, balance: 700, rate: 100, value: 70000 },
    { date: "2024-04-10", voucherType: "Sales", voucherNo: "S-001", product: "Widget A", inQty: 0, outQty: 150, balance: 550, rate: 100, value: 55000 },
    { date: "2024-04-15", voucherType: "Purchase", voucherNo: "P-002", product: "Widget A", inQty: 300, outQty: 0, balance: 850, rate: 105, value: 89250 },
    { date: "2024-04-20", voucherType: "Sales", voucherNo: "S-002", product: "Widget A", inQty: 0, outQty: 200, balance: 650, rate: 103, value: 66950 },
    { date: "2024-04-25", voucherType: "Sales Return", voucherNo: "SR-001", product: "Widget A", inQty: 25, outQty: 0, balance: 675, rate: 103, value: 69525 },
    { date: "2024-04-28", voucherType: "Purchase Return", voucherNo: "PR-001", product: "Widget A", inQty: 0, outQty: 50, balance: 625, rate: 105, value: 65625 }
  ];

  const totalInQty = stockMovements.reduce((sum, m) => sum + m.inQty, 0) - stockMovements[0].inQty;
  const totalOutQty = stockMovements.reduce((sum, m) => sum + m.outQty, 0);
  const closingQty = stockMovements[stockMovements.length - 1].balance;
  const closingValue = stockMovements[stockMovements.length - 1].value;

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
            <h1 className="text-2xl font-bold">Stock Movement Report</h1>
            <p className="text-muted-foreground">Item-wise stock movement analysis</p>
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
          <div><Label>From Date</Label><Input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} /></div>
          <div><Label>To Date</Label><Input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} /></div>
          <div className="flex items-end"><Button className="w-full saffron-gradient"><Calendar className="h-4 w-4 mr-2" />Generate</Button></div>
        </div>
      </Card>

      <div className="grid grid-cols-4 gap-4 print:hidden">
        <Card className="p-4 bg-green-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-green-700">Total Inward</p><p className="text-2xl font-bold text-green-800">{totalInQty}</p></div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
        </Card>
        <Card className="p-4 bg-red-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-red-700">Total Outward</p><p className="text-2xl font-bold text-red-800">{totalOutQty}</p></div>
            <TrendingDown className="h-8 w-8 text-red-600" />
          </div>
        </Card>
        <Card className="p-4 bg-blue-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-blue-700">Closing Qty</p><p className="text-2xl font-bold text-blue-800">{closingQty}</p></div>
            <Package className="h-8 w-8 text-blue-600" />
          </div>
        </Card>
        <Card className="p-4 bg-purple-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-purple-700">Closing Value</p><p className="text-2xl font-bold text-purple-800">₹{closingValue.toLocaleString('en-IN')}</p></div>
            <Package className="h-8 w-8 text-purple-600" />
          </div>
        </Card>
      </div>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <h2 className="text-xl font-bold mt-4">STOCK MOVEMENT REPORT</h2>
            <p className="text-sm">From {formatDate(fromDate)} to {formatDate(toDate)}</p>
            <p className="text-sm">Product: {selectedProduct === "all" ? "All Products" : "Widget A"}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-blue-100 border-b-2 border-blue-300">
                  <th className="text-left p-3 border">Date</th>
                  <th className="text-left p-3 border">Type</th>
                  <th className="text-left p-3 border">Voucher No</th>
                  <th className="text-left p-3 border">Product</th>
                  <th className="text-right p-3 border">Inward Qty</th>
                  <th className="text-right p-3 border">Outward Qty</th>
                  <th className="text-right p-3 border">Balance Qty</th>
                  <th className="text-right p-3 border">Rate (₹)</th>
                  <th className="text-right p-3 border">Value (₹)</th>
                </tr>
              </thead>
              <tbody>
                {stockMovements.map((movement, index) => (
                  <tr key={index} className="border-b hover:bg-blue-50">
                    <td className="p-3 border">{formatDate(movement.date)}</td>
                    <td className="p-3 border">
                      <span className={`px-2 py-1 rounded text-xs ${
                        movement.voucherType.includes('Purchase') ? 'bg-green-100 text-green-800' :
                        movement.voucherType.includes('Sales') ? 'bg-red-100 text-red-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {movement.voucherType}
                      </span>
                    </td>
                    <td className="p-3 border font-mono">{movement.voucherNo}</td>
                    <td className="p-3 border font-semibold">{movement.product}</td>
                    <td className="p-3 border text-right text-green-700 font-medium">{movement.inQty > 0 ? movement.inQty : '-'}</td>
                    <td className="p-3 border text-right text-red-700 font-medium">{movement.outQty > 0 ? movement.outQty : '-'}</td>
                    <td className="p-3 border text-right font-semibold">{movement.balance}</td>
                    <td className="p-3 border text-right">₹{movement.rate.toFixed(2)}</td>
                    <td className="p-3 border text-right font-semibold">₹{movement.value.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-blue-200 font-bold border-t-2 border-blue-400">
                  <td colSpan={4} className="p-3 border text-right">TOTALS:</td>
                  <td className="p-3 border text-right text-green-700">{totalInQty}</td>
                  <td className="p-3 border text-right text-red-700">{totalOutQty}</td>
                  <td className="p-3 border text-right">{closingQty}</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">₹{closingValue.toLocaleString('en-IN')}</td>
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
