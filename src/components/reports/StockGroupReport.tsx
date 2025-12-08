import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download, Calendar, Boxes } from "lucide-react";

interface StockGroupReportProps {
  onClose: () => void;
}

export function StockGroupReport({ onClose }: StockGroupReportProps) {
  const [asOnDate, setAsOnDate] = useState(new Date().toISOString().split('T')[0]);
  const [showPrint, setShowPrint] = useState(false);

  const stockGroups = [
    { 
      group: "Electronics", 
      items: [
        { product: "LED TV 32 inch", qty: 45, rate: 15000, value: 675000 },
        { product: "LED TV 42 inch", qty: 32, rate: 25000, value: 800000 },
        { product: "Washing Machine", qty: 28, rate: 18000, value: 504000 }
      ]
    },
    { 
      group: "Home Appliances", 
      items: [
        { product: "Refrigerator 200L", qty: 35, rate: 22000, value: 770000 },
        { product: "Air Conditioner 1.5T", qty: 25, rate: 35000, value: 875000 },
        { product: "Microwave Oven", qty: 48, rate: 8000, value: 384000 }
      ]
    },
    { 
      group: "Furniture", 
      items: [
        { product: "Office Chair", qty: 120, rate: 3500, value: 420000 },
        { product: "Office Desk", qty: 85, rate: 8000, value: 680000 },
        { product: "Filing Cabinet", qty: 60, rate: 4500, value: 270000 }
      ]
    },
    { 
      group: "Computer Accessories", 
      items: [
        { product: "Wireless Mouse", qty: 250, rate: 450, value: 112500 },
        { product: "Keyboard", qty: 180, rate: 850, value: 153000 },
        { product: "USB Cable", qty: 500, rate: 150, value: 75000 }
      ]
    }
  ];

  const calculateGroupTotal = (items: any[]) => {
    return items.reduce((sum, item) => sum + item.value, 0);
  };

  const grandTotal = stockGroups.reduce((sum, group) => sum + calculateGroupTotal(group.items), 0);
  const totalProducts = stockGroups.reduce((sum, group) => sum + group.items.length, 0);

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
            <h1 className="text-2xl font-bold">Stock Group Summary</h1>
            <p className="text-muted-foreground">Product group-wise stock valuation</p>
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

      <div className="grid grid-cols-3 gap-4 print:hidden">
        <Card className="p-4 bg-indigo-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-indigo-700">Total Groups</p><p className="text-2xl font-bold text-indigo-800">{stockGroups.length}</p></div>
            <Boxes className="h-8 w-8 text-indigo-600" />
          </div>
        </Card>
        <Card className="p-4 bg-blue-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-blue-700">Total Products</p><p className="text-2xl font-bold text-blue-800">{totalProducts}</p></div>
            <Boxes className="h-8 w-8 text-blue-600" />
          </div>
        </Card>
        <Card className="p-4 bg-purple-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-purple-700">Total Value</p><p className="text-2xl font-bold text-purple-800">₹{grandTotal.toLocaleString('en-IN')}</p></div>
            <Boxes className="h-8 w-8 text-purple-600" />
          </div>
        </Card>
      </div>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <h2 className="text-xl font-bold mt-4">STOCK GROUP SUMMARY</h2>
            <p className="text-sm">As on {formatDate(asOnDate)}</p>
          </div>

          {stockGroups.map((group, gIndex) => (
            <div key={gIndex} className="mb-6">
              <div className="bg-indigo-100 p-3 border-b-2 border-indigo-300 flex justify-between items-center">
                <h3 className="font-bold text-lg">{group.group}</h3>
                <div className="text-right">
                  <p className="text-sm text-indigo-700">Group Total</p>
                  <p className="text-xl font-bold text-indigo-800">₹{calculateGroupTotal(group.items).toLocaleString('en-IN')}</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-gray-100 border-b">
                      <th className="text-left p-3 border">Product Name</th>
                      <th className="text-right p-3 border">Quantity</th>
                      <th className="text-right p-3 border">Rate (₹)</th>
                      <th className="text-right p-3 border">Value (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.items.map((item, itemIndex) => (
                      <tr key={itemIndex} className="border-b hover:bg-gray-50">
                        <td className="p-3 border font-semibold">{item.product}</td>
                        <td className="p-3 border text-right">{item.qty}</td>
                        <td className="p-3 border text-right">₹{item.rate.toLocaleString('en-IN')}</td>
                        <td className="p-3 border text-right font-semibold">₹{item.value.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-indigo-50 font-semibold border-t-2">
                      <td colSpan={3} className="p-3 border text-right">Group Subtotal:</td>
                      <td className="p-3 border text-right">₹{calculateGroupTotal(group.items).toLocaleString('en-IN')}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          ))}

          <div className="bg-indigo-200 p-4 border-2 border-indigo-400 rounded">
            <div className="flex justify-between items-center">
              <span className="font-bold text-lg">GRAND TOTAL - ALL GROUPS:</span>
              <span className="font-bold text-2xl text-indigo-800">₹{grandTotal.toLocaleString('en-IN')}</span>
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
