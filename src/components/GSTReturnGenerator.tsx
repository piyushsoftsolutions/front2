import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { 
  FileText, 
  Download,
  CheckCircle,
  AlertCircle,
  Upload,
  Shield,
  Calendar,
  Building
} from 'lucide-react';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner@2.0.3';

interface ReturnSummary {
  outwardSupplies: {
    b2b: { taxableValue: number; cgst: number; sgst: number; igst: number; };
    b2c: { taxableValue: number; cgst: number; sgst: number; igst: number; };
    exports: { taxableValue: number; };
  };
  inwardSupplies: {
    b2b: { taxableValue: number; cgst: number; sgst: number; igst: number; itc: number; };
    imports: { taxableValue: number; igst: number; itc: number; };
  };
}

const mockReturnData: ReturnSummary = {
  outwardSupplies: {
    b2b: { taxableValue: 5000000, cgst: 450000, sgst: 450000, igst: 100000 },
    b2c: { taxableValue: 1500000, cgst: 135000, sgst: 135000, igst: 50000 },
    exports: { taxableValue: 800000 }
  },
  inwardSupplies: {
    b2b: { taxableValue: 3500000, cgst: 315000, sgst: 315000, igst: 70000, itc: 700000 },
    imports: { taxableValue: 500000, igst: 90000, itc: 90000 }
  }
};

export function GSTReturnGenerator() {
  const [selectedReturn, setSelectedReturn] = useState<string>('gstr1');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('nov-2024');
  const [returnData] = useState<ReturnSummary>(mockReturnData);

  const calculateTotals = () => {
    const outputCGST = returnData.outwardSupplies.b2b.cgst + returnData.outwardSupplies.b2c.cgst;
    const outputSGST = returnData.outwardSupplies.b2b.sgst + returnData.outwardSupplies.b2c.sgst;
    const outputIGST = returnData.outwardSupplies.b2b.igst + returnData.outwardSupplies.b2c.igst;
    const totalOutput = outputCGST + outputSGST + outputIGST;

    const totalITC = returnData.inwardSupplies.b2b.itc + returnData.inwardSupplies.imports.itc;
    
    const netPayable = totalOutput - totalITC;

    return {
      outputCGST,
      outputSGST,
      outputIGST,
      totalOutput,
      totalITC,
      netPayable
    };
  };

  const totals = calculateTotals();

  const handleGenerateJSON = () => {
    const jsonData = JSON.stringify(returnData, null, 2);
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedReturn.toUpperCase()}_${selectedPeriod}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success(`${selectedReturn.toUpperCase()} JSON generated successfully!`);
  };

  const handleFileReturn = () => {
    toast.success('Return filed successfully! (Demo mode)');
  };

  const returnTypes = [
    { value: 'gstr1', label: 'GSTR-1', description: 'Outward supplies', dueDate: '11th of next month' },
    { value: 'gstr3b', label: 'GSTR-3B', description: 'Summary return', dueDate: '20th of next month' },
    { value: 'gstr2a', label: 'GSTR-2A', description: 'Auto-drafted ITC', dueDate: 'View only' },
    { value: 'gstr2b', label: 'GSTR-2B', description: 'Auto-drafted ITC', dueDate: '14th of next month' },
    { value: 'gstr9', label: 'GSTR-9', description: 'Annual return', dueDate: '31st December' },
  ];

  return (
    <div className="space-y-6">
      {/* Return Type Selection */}
      <Card className="p-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-600" />
              Generate GST Returns
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Generate and file GST returns for the selected period
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Return Type</Label>
              <Select value={selectedReturn} onValueChange={setSelectedReturn}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {returnTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center justify-between w-full">
                        <span className="font-semibold">{type.label}</span>
                        <span className="text-sm text-muted-foreground ml-2">
                          {type.description}
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Return Period</Label>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nov-2024">November 2024</SelectItem>
                  <SelectItem value="oct-2024">October 2024</SelectItem>
                  <SelectItem value="sep-2024">September 2024</SelectItem>
                  <SelectItem value="aug-2024">August 2024</SelectItem>
                  <SelectItem value="jul-2024">July 2024</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Financial Year</Label>
              <Select defaultValue="2024-25">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024-25">FY 2024-25</SelectItem>
                  <SelectItem value="2023-24">FY 2023-24</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Return Info Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <Card className="p-4 bg-blue-50 border-blue-200">
              <div className="flex items-center gap-3">
                <Calendar className="h-8 w-8 text-blue-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Due Date</p>
                  <p className="font-semibold">
                    {returnTypes.find(t => t.value === selectedReturn)?.dueDate}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-green-50 border-green-200">
              <div className="flex items-center gap-3">
                <Building className="h-8 w-8 text-green-600" />
                <div>
                  <p className="text-sm text-muted-foreground">GSTIN</p>
                  <p className="font-semibold font-mono">27AABCU9603R1ZV</p>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-purple-50 border-purple-200">
              <div className="flex items-center gap-3">
                <Shield className="h-8 w-8 text-purple-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className="bg-orange-100 text-orange-700 border-orange-300">
                    Not Filed
                  </Badge>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Card>

      {/* Return Summary */}
      <Tabs defaultValue="summary" className="space-y-4">
        <TabsList>
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="outward">Outward Supplies</TabsTrigger>
          <TabsTrigger value="inward">Inward Supplies</TabsTrigger>
          <TabsTrigger value="itc">Input Tax Credit</TabsTrigger>
        </TabsList>

        {/* Summary Tab */}
        <TabsContent value="summary">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Return Summary</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Output Tax */}
              <div className="space-y-4">
                <h4 className="font-semibold text-blue-600 flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Output Tax Liability
                </h4>
                <div className="space-y-2 bg-blue-50 p-4 rounded-lg">
                  <div className="flex justify-between">
                    <span className="text-sm">CGST</span>
                    <span className="font-mono font-semibold">
                      ₹{totals.outputCGST.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">SGST</span>
                    <span className="font-mono font-semibold">
                      ₹{totals.outputSGST.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">IGST</span>
                    <span className="font-mono font-semibold">
                      ₹{totals.outputIGST.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-blue-200">
                    <span className="font-semibold">Total Output Tax</span>
                    <span className="font-mono font-bold text-blue-700">
                      ₹{totals.totalOutput.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Input Tax Credit */}
              <div className="space-y-4">
                <h4 className="font-semibold text-green-600 flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  Input Tax Credit
                </h4>
                <div className="space-y-2 bg-green-50 p-4 rounded-lg">
                  <div className="flex justify-between">
                    <span className="text-sm">ITC from B2B Purchases</span>
                    <span className="font-mono font-semibold">
                      ₹{returnData.inwardSupplies.b2b.itc.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">ITC from Imports</span>
                    <span className="font-mono font-semibold">
                      ₹{returnData.inwardSupplies.imports.itc.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-green-200">
                    <span className="font-semibold">Total ITC Available</span>
                    <span className="font-mono font-bold text-green-700">
                      ₹{totals.totalITC.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Payable */}
            <div className="mt-6 p-6 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg border border-orange-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Net GST Payable</p>
                  <p className="text-3xl font-bold text-orange-700">
                    ₹{totals.netPayable.toLocaleString('en-IN')}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Due by: {returnTypes.find(t => t.value === selectedReturn)?.dueDate}
                  </p>
                </div>
                <AlertCircle className="h-16 w-16 text-orange-600 opacity-50" />
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Outward Supplies Tab */}
        <TabsContent value="outward">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Outward Supplies (Sales)</h3>
            
            <div className="space-y-4">
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="text-left p-4">Supply Type</th>
                      <th className="text-right p-4">Taxable Value</th>
                      <th className="text-right p-4">CGST</th>
                      <th className="text-right p-4">SGST</th>
                      <th className="text-right p-4">IGST</th>
                      <th className="text-right p-4">Total Tax</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-4 font-medium">B2B Supplies</td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.outwardSupplies.b2b.taxableValue.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.outwardSupplies.b2b.cgst.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.outwardSupplies.b2b.sgst.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.outwardSupplies.b2b.igst.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono font-semibold">
                        ₹{(returnData.outwardSupplies.b2b.cgst + returnData.outwardSupplies.b2b.sgst + returnData.outwardSupplies.b2b.igst).toLocaleString('en-IN')}
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium">B2C Supplies</td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.outwardSupplies.b2c.taxableValue.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.outwardSupplies.b2c.cgst.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.outwardSupplies.b2c.sgst.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.outwardSupplies.b2c.igst.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono font-semibold">
                        ₹{(returnData.outwardSupplies.b2c.cgst + returnData.outwardSupplies.b2c.sgst + returnData.outwardSupplies.b2c.igst).toLocaleString('en-IN')}
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium">Exports (Zero Rated)</td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.outwardSupplies.exports.taxableValue.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">₹0</td>
                      <td className="p-4 text-right font-mono">₹0</td>
                      <td className="p-4 text-right font-mono">₹0</td>
                      <td className="p-4 text-right font-mono font-semibold">₹0</td>
                    </tr>
                    <tr className="bg-blue-50 font-semibold">
                      <td className="p-4">Total</td>
                      <td className="p-4 text-right font-mono">
                        ₹{(returnData.outwardSupplies.b2b.taxableValue + returnData.outwardSupplies.b2c.taxableValue + returnData.outwardSupplies.exports.taxableValue).toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{totals.outputCGST.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{totals.outputSGST.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{totals.outputIGST.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{totals.totalOutput.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Inward Supplies Tab */}
        <TabsContent value="inward">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Inward Supplies (Purchases)</h3>
            
            <div className="space-y-4">
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="text-left p-4">Supply Type</th>
                      <th className="text-right p-4">Taxable Value</th>
                      <th className="text-right p-4">CGST</th>
                      <th className="text-right p-4">SGST</th>
                      <th className="text-right p-4">IGST</th>
                      <th className="text-right p-4">ITC Available</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-4 font-medium">B2B Purchases</td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.inwardSupplies.b2b.taxableValue.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.inwardSupplies.b2b.cgst.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.inwardSupplies.b2b.sgst.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.inwardSupplies.b2b.igst.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono font-semibold text-green-700">
                        ₹{returnData.inwardSupplies.b2b.itc.toLocaleString('en-IN')}
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium">Imports</td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.inwardSupplies.imports.taxableValue.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">₹0</td>
                      <td className="p-4 text-right font-mono">₹0</td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.inwardSupplies.imports.igst.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono font-semibold text-green-700">
                        ₹{returnData.inwardSupplies.imports.itc.toLocaleString('en-IN')}
                      </td>
                    </tr>
                    <tr className="bg-green-50 font-semibold">
                      <td className="p-4">Total</td>
                      <td className="p-4 text-right font-mono">
                        ₹{(returnData.inwardSupplies.b2b.taxableValue + returnData.inwardSupplies.imports.taxableValue).toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.inwardSupplies.b2b.cgst.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{returnData.inwardSupplies.b2b.sgst.toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ₹{(returnData.inwardSupplies.b2b.igst + returnData.inwardSupplies.imports.igst).toLocaleString('en-IN')}
                      </td>
                      <td className="p-4 text-right font-mono text-green-700">
                        ₹{totals.totalITC.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* ITC Tab */}
        <TabsContent value="itc">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Input Tax Credit Details</h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-4 bg-green-50 border-green-200">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">ITC Available</p>
                    <p className="text-2xl font-bold text-green-700">
                      ₹{totals.totalITC.toLocaleString('en-IN')}
                    </p>
                  </div>
                </Card>
                <Card className="p-4 bg-blue-50 border-blue-200">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">ITC Utilized</p>
                    <p className="text-2xl font-bold text-blue-700">
                      ₹{totals.totalITC.toLocaleString('en-IN')}
                    </p>
                  </div>
                </Card>
                <Card className="p-4 bg-purple-50 border-purple-200">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">ITC Balance</p>
                    <p className="text-2xl font-bold text-purple-700">₹0</p>
                  </div>
                </Card>
              </div>

              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-yellow-700 mt-0.5" />
                <div>
                  <p className="font-semibold text-yellow-800">ITC Reversal Required</p>
                  <p className="text-sm text-yellow-700 mt-1">
                    No ITC reversal required for this period. All purchases are eligible for ITC.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Actions */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold">Ready to file?</h4>
            <p className="text-sm text-muted-foreground">
              Review all details before filing your return
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleGenerateJSON}>
              <Download className="h-4 w-4 mr-2" />
              Download JSON
            </Button>
            <Button variant="outline">
              <Upload className="h-4 w-4 mr-2" />
              Upload to GSTN
            </Button>
            <Button 
              className="bg-gradient-to-r from-blue-600 to-indigo-600"
              onClick={handleFileReturn}
            >
              <Shield className="h-4 w-4 mr-2" />
              File Return
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
