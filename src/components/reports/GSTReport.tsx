import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ArrowLeft, Printer, Download, Calendar } from "lucide-react";

interface GSTReportProps {
  type: string;
  onClose: () => void;
}

export function GSTReport({ type, onClose }: GSTReportProps) {
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [showPrint, setShowPrint] = useState(false);

  // Mock GST data
  const gstData = {
    outwardSupplies: {
      b2b: { taxableValue: 5000000, cgst: 450000, sgst: 450000, igst: 0, total: 5900000 },
      b2c: { taxableValue: 1500000, cgst: 135000, sgst: 135000, igst: 0, total: 1770000 },
      exports: { taxableValue: 800000, cgst: 0, sgst: 0, igst: 0, total: 800000 }
    },
    inwardSupplies: {
      b2b: { taxableValue: 3500000, cgst: 315000, sgst: 315000, igst: 0, itc: 630000 },
      imports: { taxableValue: 500000, cgst: 0, sgst: 0, igst: 90000, itc: 90000 }
    }
  };

  const totalOutput = gstData.outwardSupplies.b2b.cgst + gstData.outwardSupplies.b2b.sgst + 
                      gstData.outwardSupplies.b2c.cgst + gstData.outwardSupplies.b2c.sgst;
  const totalInput = gstData.inwardSupplies.b2b.itc + gstData.inwardSupplies.imports.itc;
  const netPayable = totalOutput - totalInput;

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
            <h1 className="text-2xl font-bold">GST Report - {type.toUpperCase().replace(/-/g, ' ')}</h1>
            <p className="text-muted-foreground">Goods and Services Tax reporting</p>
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
            <Label>Month</Label>
            <Select value={month.toString()} onValueChange={(v) => setMonth(parseInt(v))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {Array.from({ length: 12 }, (_, i) => (
                  <SelectItem key={i + 1} value={(i + 1).toString()}>
                    {new Date(2024, i).toLocaleString('default', { month: 'long' })}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Year</Label>
            <Select value={year.toString()} onValueChange={(v) => setYear(parseInt(v))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
                <SelectItem value="2022">2022</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end">
            <Button className="w-full saffron-gradient"><Calendar className="h-4 w-4 mr-2" />Generate</Button>
          </div>
        </div>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 print:hidden">
        <Card className="p-4 bg-red-50"><div><p className="text-sm text-red-700">Output Tax</p><p className="text-2xl font-bold text-red-800">₹{totalOutput.toLocaleString('en-IN')}</p></div></Card>
        <Card className="p-4 bg-green-50"><div><p className="text-sm text-green-700">Input Tax Credit</p><p className="text-2xl font-bold text-green-800">₹{totalInput.toLocaleString('en-IN')}</p></div></Card>
        <Card className="p-4 bg-orange-50"><div><p className="text-sm text-orange-700">Net Payable</p><p className="text-2xl font-bold text-orange-800">₹{netPayable.toLocaleString('en-IN')}</p></div></Card>
      </div>

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <p className="text-sm">GSTIN: 27XXXXX1234X1ZX</p>
            <h2 className="text-xl font-bold mt-4">GST RETURN - {type.toUpperCase()}</h2>
            <p className="text-sm">For the month of {new Date(year, month - 1).toLocaleString('default', { month: 'long', year: 'numeric' })}</p>
          </div>

          <Tabs defaultValue="outward" className="w-full">
            <TabsList>
              <TabsTrigger value="outward">Outward Supplies</TabsTrigger>
              <TabsTrigger value="inward">Inward Supplies</TabsTrigger>
              <TabsTrigger value="summary">Summary</TabsTrigger>
            </TabsList>

            <TabsContent value="outward" className="space-y-4">
              <h3 className="font-bold text-lg">Outward Taxable Supplies</h3>
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-blue-100">
                    <th className="text-left p-3 border">Type</th>
                    <th className="text-right p-3 border">Taxable Value</th>
                    <th className="text-right p-3 border">CGST</th>
                    <th className="text-right p-3 border">SGST</th>
                    <th className="text-right p-3 border">IGST</th>
                    <th className="text-right p-3 border">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-3 border">B2B Supplies</td>
                    <td className="p-3 border text-right">₹{gstData.outwardSupplies.b2b.taxableValue.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right">₹{gstData.outwardSupplies.b2b.cgst.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right">₹{gstData.outwardSupplies.b2b.sgst.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right">-</td>
                    <td className="p-3 border text-right font-semibold">₹{gstData.outwardSupplies.b2b.total.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3 border">B2C Supplies</td>
                    <td className="p-3 border text-right">₹{gstData.outwardSupplies.b2c.taxableValue.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right">₹{gstData.outwardSupplies.b2c.cgst.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right">₹{gstData.outwardSupplies.b2c.sgst.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right">-</td>
                    <td className="p-3 border text-right font-semibold">₹{gstData.outwardSupplies.b2c.total.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3 border">Exports (Zero-rated)</td>
                    <td className="p-3 border text-right">₹{gstData.outwardSupplies.exports.taxableValue.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right">-</td>
                    <td className="p-3 border text-right">-</td>
                    <td className="p-3 border text-right">-</td>
                    <td className="p-3 border text-right font-semibold">₹{gstData.outwardSupplies.exports.total.toLocaleString('en-IN')}</td>
                  </tr>
                </tbody>
              </table>
            </TabsContent>

            <TabsContent value="inward" className="space-y-4">
              <h3 className="font-bold text-lg">Inward Supplies (ITC Available)</h3>
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-green-100">
                    <th className="text-left p-3 border">Type</th>
                    <th className="text-right p-3 border">Taxable Value</th>
                    <th className="text-right p-3 border">CGST</th>
                    <th className="text-right p-3 border">SGST</th>
                    <th className="text-right p-3 border">IGST</th>
                    <th className="text-right p-3 border">ITC Available</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-3 border">B2B Purchases</td>
                    <td className="p-3 border text-right">₹{gstData.inwardSupplies.b2b.taxableValue.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right">₹{gstData.inwardSupplies.b2b.cgst.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right">₹{gstData.inwardSupplies.b2b.sgst.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right">-</td>
                    <td className="p-3 border text-right font-semibold text-green-600">₹{gstData.inwardSupplies.b2b.itc.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3 border">Imports</td>
                    <td className="p-3 border text-right">₹{gstData.inwardSupplies.imports.taxableValue.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right">-</td>
                    <td className="p-3 border text-right">-</td>
                    <td className="p-3 border text-right">₹{gstData.inwardSupplies.imports.igst.toLocaleString('en-IN')}</td>
                    <td className="p-3 border text-right font-semibold text-green-600">₹{gstData.inwardSupplies.imports.itc.toLocaleString('en-IN')}</td>
                  </tr>
                </tbody>
              </table>
            </TabsContent>

            <TabsContent value="summary">
              <div className="space-y-4">
                <h3 className="font-bold text-lg">GST Liability Summary</h3>
                <table className="w-full border-collapse">
                  <tbody>
                    <tr className="border-b">
                      <td className="p-3">Total Output Tax (CGST + SGST)</td>
                      <td className="p-3 text-right font-semibold text-red-600">₹{totalOutput.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-3">Total Input Tax Credit (ITC)</td>
                      <td className="p-3 text-right font-semibold text-green-600">₹{totalInput.toLocaleString('en-IN')}</td>
                    </tr>
                    <tr className="bg-orange-100 border-t-2 border-orange-400">
                      <td className="p-3 font-bold">Net GST Payable</td>
                      <td className="p-3 text-right font-bold text-orange-800">₹{netPayable.toLocaleString('en-IN')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </TabsContent>
          </Tabs>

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
