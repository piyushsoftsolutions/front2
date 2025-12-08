import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ArrowLeft, Printer, Download, Calendar, Warehouse } from "lucide-react";

interface GodownSummaryReportProps {
  onClose: () => void;
}

export function GodownSummaryReport({ onClose }: GodownSummaryReportProps) {
  const [asOnDate, setAsOnDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedGodown, setSelectedGodown] = useState("all");
  const [showPrint, setShowPrint] = useState(false);

  const godownData = [
    { godown: "Main Warehouse - Mumbai", location: "Andheri East, Mumbai", 
      items: [
        { product: "Widget A", qty: 450, unit: "Pcs", rate: 100, value: 45000 },
        { product: "Widget B", qty: 320, unit: "Pcs", rate: 150, value: 48000 },
        { product: "Gadget X", qty: 180, unit: "Pcs", rate: 250, value: 45000 }
      ]
    },
    { godown: "Branch Warehouse - Delhi", location: "Rohini, Delhi",
      items: [
        { product: "Widget A", qty: 280, unit: "Pcs", rate: 100, value: 28000 },
        { product: "Widget C", qty: 150, unit: "Pcs", rate: 200, value: 30000 },
        { product: "Gadget Y", qty: 95, unit: "Pcs", rate: 300, value: 28500 }
      ]
    },
    { godown: "Regional Warehouse - Bangalore", location: "Whitefield, Bangalore",
      items: [
        { product: "Widget B", qty: 210, unit: "Pcs", rate: 150, value: 31500 },
        { product: "Widget C", qty: 175, unit: "Pcs", rate: 200, value: 35000 },
        { product: "Gadget Z", qty: 120, unit: "Pcs", rate: 350, value: 42000 }
      ]
    }
  ];

  const calculateGodownTotal = (items: any[]) => {
    return items.reduce((sum, item) => sum + item.value, 0);
  };

  const grandTotal = godownData.reduce((sum, godown) => sum + calculateGodownTotal(godown.items), 0);
  const totalItems = godownData.reduce((sum, godown) => sum + godown.items.length, 0);
  const totalQty = godownData.reduce((sum, godown) => 
    sum + godown.items.reduce((itemSum, item) => itemSum + item.qty, 0), 0
  );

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
            <h1 className="text-2xl font-bold">Godown Summary</h1>
            <p className="text-muted-foreground">Location-wise stock summary</p>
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
            <Label>Godown</Label>
            <Select value={selectedGodown} onValueChange={setSelectedGodown}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Godowns</SelectItem>
                <SelectItem value="mumbai">Main Warehouse - Mumbai</SelectItem>
                <SelectItem value="delhi">Branch Warehouse - Delhi</SelectItem>
                <SelectItem value="bangalore">Regional Warehouse - Bangalore</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div><Label>As On Date</Label><Input type="date" value={asOnDate} onChange={(e) => setAsOnDate(e.target.value)} /></div>
          <div className="flex items-end"><Button className="w-full saffron-gradient"><Calendar className="h-4 w-4 mr-2" />Generate</Button></div>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-4 print:hidden">
        <Card className="p-4 bg-blue-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-blue-700">Total Godowns</p><p className="text-2xl font-bold text-blue-800">{godownData.length}</p></div>
            <Warehouse className="h-8 w-8 text-blue-600" />
          </div>
        </Card>
        <Card className="p-4 bg-green-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-green-700">Total Stock Qty</p><p className="text-2xl font-bold text-green-800">{totalQty}</p></div>
            <Warehouse className="h-8 w-8 text-green-600" />
          </div>
        </Card>
        <Card className="p-4 bg-purple-50">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-purple-700">Total Value</p><p className="text-2xl font-bold text-purple-800">₹{grandTotal.toLocaleString('en-IN')}</p></div>
            <Warehouse className="h-8 w-8 text-purple-600" />
          </div>
        </Card>
      </div>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <h2 className="text-xl font-bold mt-4">GODOWN-WISE STOCK SUMMARY</h2>
            <p className="text-sm">As on {formatDate(asOnDate)}</p>
          </div>

          {godownData.map((godown, gdIndex) => (
            <div key={gdIndex} className="mb-6">
              <div className="bg-blue-100 p-3 border-b-2 border-blue-300 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-lg">{godown.godown}</h3>
                  <p className="text-sm text-gray-600">{godown.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-blue-700">Godown Total</p>
                  <p className="text-xl font-bold text-blue-800">₹{calculateGodownTotal(godown.items).toLocaleString('en-IN')}</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-gray-100 border-b">
                      <th className="text-left p-3 border">Product</th>
                      <th className="text-right p-3 border">Quantity</th>
                      <th className="text-center p-3 border">Unit</th>
                      <th className="text-right p-3 border">Rate (₹)</th>
                      <th className="text-right p-3 border">Value (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {godown.items.map((item, itemIndex) => (
                      <tr key={itemIndex} className="border-b hover:bg-gray-50">
                        <td className="p-3 border font-semibold">{item.product}</td>
                        <td className="p-3 border text-right">{item.qty}</td>
                        <td className="p-3 border text-center">{item.unit}</td>
                        <td className="p-3 border text-right">₹{item.rate.toFixed(2)}</td>
                        <td className="p-3 border text-right font-semibold">₹{item.value.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-blue-50 font-semibold border-t-2">
                      <td colSpan={4} className="p-3 border text-right">Subtotal:</td>
                      <td className="p-3 border text-right">₹{calculateGodownTotal(godown.items).toLocaleString('en-IN')}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          ))}

          <div className="bg-blue-200 p-4 border-2 border-blue-400 rounded">
            <div className="flex justify-between items-center">
              <span className="font-bold text-lg">GRAND TOTAL - ALL GODOWNS:</span>
              <span className="font-bold text-2xl text-blue-800">₹{grandTotal.toLocaleString('en-IN')}</span>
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
