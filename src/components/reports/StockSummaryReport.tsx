import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { ArrowLeft, Printer, Download } from "lucide-react";

interface StockSummaryReportProps {
  onClose: () => void;
}

export function StockSummaryReport({ onClose }: StockSummaryReportProps) {
  const [showPrint, setShowPrint] = useState(false);

  // Mock stock data
  const stockData = [
    { code: "P001", name: "Laptop Dell Inspiron", category: "Electronics", unit: "pcs", quantity: 45, rate: 45000, value: 2025000, reorderLevel: 10 },
    { code: "P002", name: "Office Chair Executive", category: "Furniture", unit: "pcs", quantity: 120, rate: 8500, value: 1020000, reorderLevel: 20 },
    { code: "P003", name: "A4 Paper Ream", category: "Stationery", unit: "ream", quantity: 350, rate: 250, value: 87500, reorderLevel: 100 },
    { code: "P004", name: "LED Monitor 24 inch", category: "Electronics", unit: "pcs", quantity: 80, rate: 12000, value: 960000, reorderLevel: 15 },
    { code: "P005", name: "Printer HP LaserJet", category: "Electronics", unit: "pcs", quantity: 25, rate: 18000, value: 450000, reorderLevel: 5 },
    { code: "P006", name: "Desk Table Large", category: "Furniture", unit: "pcs", quantity: 60, rate: 15000, value: 900000, reorderLevel: 10 },
    { code: "P007", name: "Whiteboard 4x6 ft", category: "Office Equipment", unit: "pcs", quantity: 30, rate: 3500, value: 105000, reorderLevel: 5 }
  ];

  const totalQuantity = stockData.reduce((sum, item) => sum + item.quantity, 0);
  const totalValue = stockData.reduce((sum, item) => sum + item.value, 0);
  const lowStockItems = stockData.filter(item => item.quantity <= item.reorderLevel).length;

  const handlePrint = () => {
    setShowPrint(true);
    setTimeout(() => { window.print(); setShowPrint(false); }, 100);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onClose}><ArrowLeft className="h-4 w-4" /></Button>
          <div>
            <h1 className="text-2xl font-bold">Stock Summary</h1>
            <p className="text-muted-foreground">Current stock inventory with values</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}><Printer className="h-4 w-4 mr-2" />Print</Button>
          <Button variant="outline"><Download className="h-4 w-4 mr-2" />Export</Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 print:hidden">
        <Card className="p-4 bg-blue-50"><div><p className="text-sm text-blue-700">Total Items</p><p className="text-2xl font-bold text-blue-800">{stockData.length}</p></div></Card>
        <Card className="p-4 bg-green-50"><div><p className="text-sm text-green-700">Total Stock Value</p><p className="text-2xl font-bold text-green-800">₹{totalValue.toLocaleString('en-IN')}</p></div></Card>
        <Card className="p-4 bg-red-50"><div><p className="text-sm text-red-700">Low Stock Items</p><p className="text-2xl font-bold text-red-800">{lowStockItems}</p></div></Card>
      </div>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <p className="text-sm">123 Business Street, City, State - 400001</p>
            <h2 className="text-xl font-bold mt-4">STOCK SUMMARY REPORT</h2>
            <p className="text-sm">As on {new Date().toLocaleDateString('en-IN')}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-orange-100 border-b-2 border-orange-300">
                  <th className="text-left p-3 border">Code</th>
                  <th className="text-left p-3 border">Product Name</th>
                  <th className="text-left p-3 border">Category</th>
                  <th className="text-center p-3 border">Unit</th>
                  <th className="text-right p-3 border">Quantity</th>
                  <th className="text-right p-3 border">Rate (₹)</th>
                  <th className="text-right p-3 border">Value (₹)</th>
                  <th className="text-center p-3 border">Status</th>
                </tr>
              </thead>
              <tbody>
                {stockData.map((item, index) => (
                  <tr key={index} className="border-b hover:bg-orange-50">
                    <td className="p-3 border font-mono">{item.code}</td>
                    <td className="p-3 border">{item.name}</td>
                    <td className="p-3 border text-sm text-muted-foreground">{item.category}</td>
                    <td className="p-3 border text-center">{item.unit}</td>
                    <td className="p-3 border text-right font-medium">{item.quantity}</td>
                    <td className="p-3 border text-right">{item.rate.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right font-semibold">{item.value.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-center">
                      {item.quantity <= item.reorderLevel ? (
                        <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Low Stock</span>
                      ) : (
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">In Stock</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-orange-200 font-bold border-t-2 border-orange-400">
                  <td colSpan={4} className="p-3 border text-right">TOTAL:</td>
                  <td className="p-3 border text-right">{totalQuantity}</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">₹{totalValue.toLocaleString('en-IN')}</td>
                  <td className="p-3 border"></td>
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
