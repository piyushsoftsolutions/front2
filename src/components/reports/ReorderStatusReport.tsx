import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download, AlertTriangle, CheckCircle, XCircle } from "lucide-react";

interface ReorderStatusReportProps {
  onClose: () => void;
}

export function ReorderStatusReport({ onClose }: ReorderStatusReportProps) {
  const [asOnDate, setAsOnDate] = useState(new Date().toISOString().split('T')[0]);
  const [showPrint, setShowPrint] = useState(false);

  const reorderData = [
    { product: "Widget A", currentStock: 125, reorderLevel: 200, reorderQty: 500, status: "below", value: 12500 },
    { product: "Widget B", currentStock: 480, reorderLevel: 300, reorderQty: 500, status: "safe", value: 72000 },
    { product: "Widget C", currentStock: 45, reorderLevel: 150, reorderQty: 400, status: "critical", value: 9000 },
    { product: "Gadget X", currentStock: 380, reorderLevel: 250, reorderQty: 500, status: "safe", value: 95000 },
    { product: "Gadget Y", currentStock: 175, reorderLevel: 200, reorderQty: 400, status: "below", value: 52500 },
    { product: "Gadget Z", currentStock: 25, reorderLevel: 100, reorderQty: 300, status: "critical", value: 8750 },
    { product: "Component A", currentStock: 580, reorderLevel: 400, reorderQty: 1000, status: "safe", value: 29000 },
    { product: "Component B", currentStock: 320, reorderLevel: 350, reorderQty: 800, status: "below", value: 19200 },
    { product: "Component C", currentStock: 18, reorderLevel: 80, reorderQty: 500, status: "critical", value: 2160 }
  ];

  const criticalItems = reorderData.filter(item => item.status === "critical");
  const belowReorderItems = reorderData.filter(item => item.status === "below");
  const safeItems = reorderData.filter(item => item.status === "safe");

  const handlePrint = () => {
    setShowPrint(true);
    setTimeout(() => { window.print(); setShowPrint(false); }, 100);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const getStatusBadge = (status: string) => {
    if (status === "critical") {
      return <span className="px-3 py-1 rounded text-xs font-semibold bg-red-100 text-red-800 flex items-center gap-1"><XCircle className="h-3 w-3" />Critical</span>;
    } else if (status === "below") {
      return <span className="px-3 py-1 rounded text-xs font-semibold bg-orange-100 text-orange-800 flex items-center gap-1"><AlertTriangle className="h-3 w-3" />Below ROL</span>;
    } else {
      return <span className="px-3 py-1 rounded text-xs font-semibold bg-green-100 text-green-800 flex items-center gap-1"><CheckCircle className="h-3 w-3" />Safe</span>;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onClose}><ArrowLeft className="h-4 w-4" /></Button>
          <div>
            <h1 className="text-2xl font-bold">Reorder Status Report</h1>
            <p className="text-muted-foreground">Stock reorder level monitoring</p>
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
          <div className="flex items-end"><Button className="w-full saffron-gradient">Generate Report</Button></div>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-4 print:hidden">
        <Card className="p-4 bg-red-50 border-red-200 border-2">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-red-700">Critical Stock</p><p className="text-3xl font-bold text-red-800">{criticalItems.length}</p><p className="text-xs text-red-600 mt-1">Immediate action required</p></div>
            <XCircle className="h-10 w-10 text-red-600" />
          </div>
        </Card>
        <Card className="p-4 bg-orange-50 border-orange-200 border-2">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-orange-700">Below Reorder</p><p className="text-3xl font-bold text-orange-800">{belowReorderItems.length}</p><p className="text-xs text-orange-600 mt-1">Place orders soon</p></div>
            <AlertTriangle className="h-10 w-10 text-orange-600" />
          </div>
        </Card>
        <Card className="p-4 bg-green-50 border-green-200 border-2">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-green-700">Safe Stock</p><p className="text-3xl font-bold text-green-800">{safeItems.length}</p><p className="text-xs text-green-600 mt-1">Sufficient inventory</p></div>
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
        </Card>
      </div>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <h2 className="text-xl font-bold mt-4">REORDER STATUS REPORT</h2>
            <p className="text-sm">As on {formatDate(asOnDate)}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-slate-100 border-b-2 border-slate-300">
                  <th className="text-left p-3 border">Product</th>
                  <th className="text-right p-3 border">Current Stock</th>
                  <th className="text-right p-3 border">Reorder Level</th>
                  <th className="text-right p-3 border">Reorder Qty</th>
                  <th className="text-right p-3 border">Shortage</th>
                  <th className="text-center p-3 border">Status</th>
                  <th className="text-right p-3 border">Stock Value (₹)</th>
                </tr>
              </thead>
              <tbody>
                {reorderData
                  .sort((a, b) => {
                    const order = { critical: 0, below: 1, safe: 2 };
                    return order[a.status] - order[b.status];
                  })
                  .map((item, index) => {
                    const shortage = Math.max(0, item.reorderLevel - item.currentStock);
                    return (
                      <tr key={index} className={`border-b ${
                        item.status === 'critical' ? 'bg-red-50' :
                        item.status === 'below' ? 'bg-orange-50' :
                        'hover:bg-gray-50'
                      }`}>
                        <td className="p-3 border font-semibold">{item.product}</td>
                        <td className="p-3 border text-right font-medium">{item.currentStock}</td>
                        <td className="p-3 border text-right">{item.reorderLevel}</td>
                        <td className="p-3 border text-right text-blue-700 font-medium">{item.reorderQty}</td>
                        <td className="p-3 border text-right">
                          {shortage > 0 ? (
                            <span className="text-red-700 font-semibold">{shortage}</span>
                          ) : (
                            <span className="text-green-700">-</span>
                          )}
                        </td>
                        <td className="p-3 border text-center">{getStatusBadge(item.status)}</td>
                        <td className="p-3 border text-right">₹{item.value.toLocaleString('en-IN')}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-red-50 border-2 border-red-300 rounded">
              <h4 className="font-semibold text-red-800 mb-2">Critical Items ({criticalItems.length})</h4>
              <p className="text-sm text-red-700">Items below 50% of reorder level. Immediate purchase required!</p>
            </div>
            <div className="p-4 bg-orange-50 border-2 border-orange-300 rounded">
              <h4 className="font-semibold text-orange-800 mb-2">Below Reorder ({belowReorderItems.length})</h4>
              <p className="text-sm text-orange-700">Items below reorder level. Schedule purchase orders soon.</p>
            </div>
            <div className="p-4 bg-green-50 border-2 border-green-300 rounded">
              <h4 className="font-semibold text-green-800 mb-2">Safe Stock ({safeItems.length})</h4>
              <p className="text-sm text-green-700">Items above reorder level. No immediate action needed.</p>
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
