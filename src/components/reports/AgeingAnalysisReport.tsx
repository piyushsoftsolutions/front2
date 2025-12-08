import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ArrowLeft, Printer, Download, Calendar, Clock } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts";

interface AgeingAnalysisReportProps {
  onClose: () => void;
}

export function AgeingAnalysisReport({ onClose }: AgeingAnalysisReportProps) {
  const [asOnDate, setAsOnDate] = useState(new Date().toISOString().split('T')[0]);
  const [activeTab, setActiveTab] = useState("receivables");
  const [showPrint, setShowPrint] = useState(false);

  const receivablesAgeing = [
    { bracket: "0-30 days", count: 8, amount: 475000, percentage: 58.5 },
    { bracket: "31-60 days", count: 5, amount: 185000, percentage: 22.8 },
    { bracket: "61-90 days", count: 3, amount: 87000, percentage: 10.7 },
    { bracket: "91-180 days", count: 2, amount: 45000, percentage: 5.5 },
    { bracket: "> 180 days", count: 1, amount: 20000, percentage: 2.5 }
  ];

  const payablesAgeing = [
    { bracket: "0-30 days", count: 6, amount: 280000, percentage: 62.2 },
    { bracket: "31-60 days", count: 4, amount: 120000, percentage: 26.7 },
    { bracket: "61-90 days", count: 2, amount: 35000, percentage: 7.8 },
    { bracket: "91-180 days", count: 1, amount: 15000, percentage: 3.3 },
    { bracket: "> 180 days", count: 0, amount: 0, percentage: 0 }
  ];

  const totalReceivables = receivablesAgeing.reduce((sum, b) => sum + b.amount, 0);
  const totalPayables = payablesAgeing.reduce((sum, b) => sum + b.amount, 0);

  const chartColors = ['#10b981', '#f59e0b', '#f97316', '#ef4444', '#991b1b'];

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
            <h1 className="text-2xl font-bold">Ageing Analysis</h1>
            <p className="text-muted-foreground">Age-wise breakdown of receivables and payables</p>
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
          <TabsTrigger value="receivables">Receivables Ageing</TabsTrigger>
          <TabsTrigger value="payables">Payables Ageing</TabsTrigger>
        </TabsList>

        <TabsContent value="receivables" className="space-y-4">
          <Card className="p-4 bg-gradient-to-r from-green-50 to-blue-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Outstanding Receivables</p>
                <p className="text-3xl font-bold text-green-700">₹{totalReceivables.toLocaleString('en-IN')}</p>
              </div>
              <Clock className="h-12 w-12 text-green-600" />
            </div>
          </Card>

          <div className={showPrint ? "print-content" : ""}>
            <Card className="p-6">
              <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
                <h1 className="text-2xl font-bold">Your Company Name</h1>
                <h2 className="text-xl font-bold mt-4">RECEIVABLES AGEING ANALYSIS</h2>
                <p className="text-sm">As on {formatDate(asOnDate)}</p>
              </div>

              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-green-100 border-b-2 border-green-300">
                      <th className="text-left p-3 border">Age Bracket</th>
                      <th className="text-center p-3 border">No. of Invoices</th>
                      <th className="text-right p-3 border">Amount (₹)</th>
                      <th className="text-right p-3 border">Percentage (%)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {receivablesAgeing.map((bracket, index) => (
                      <tr key={index} className="border-b hover:bg-green-50">
                        <td className="p-3 border font-semibold">
                          <span className={`px-3 py-1 rounded text-sm`} style={{ backgroundColor: chartColors[index] + '20', color: chartColors[index] }}>
                            {bracket.bracket}
                          </span>
                        </td>
                        <td className="p-3 border text-center">{bracket.count}</td>
                        <td className="p-3 border text-right font-semibold">₹{bracket.amount.toLocaleString('en-IN')}</td>
                        <td className="p-3 border text-right">{bracket.percentage.toFixed(1)}%</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-green-200 font-bold border-t-2 border-green-400">
                      <td className="p-3 border">TOTAL</td>
                      <td className="p-3 border text-center">{receivablesAgeing.reduce((sum, b) => sum + b.count, 0)}</td>
                      <td className="p-3 border text-right">₹{totalReceivables.toLocaleString('en-IN')}</td>
                      <td className="p-3 border text-right">100.0%</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="print:hidden">
                <h3 className="font-semibold mb-4">Graphical Representation</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={receivablesAgeing}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="bracket" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />
                    <Legend />
                    <Bar dataKey="amount" name="Amount (₹)">
                      {receivablesAgeing.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={chartColors[index]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="hidden print:block mt-8 text-right text-sm">
                <p>Generated on: {new Date().toLocaleString('en-IN')}</p>
                <div className="mt-12 border-t pt-4"><p className="font-semibold">Authorized Signatory</p></div>
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="payables" className="space-y-4">
          <Card className="p-4 bg-gradient-to-r from-red-50 to-orange-50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Outstanding Payables</p>
                <p className="text-3xl font-bold text-red-700">₹{totalPayables.toLocaleString('en-IN')}</p>
              </div>
              <Clock className="h-12 w-12 text-red-600" />
            </div>
          </Card>

          <div className={showPrint ? "print-content" : ""}>
            <Card className="p-6">
              <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
                <h1 className="text-2xl font-bold">Your Company Name</h1>
                <h2 className="text-xl font-bold mt-4">PAYABLES AGEING ANALYSIS</h2>
                <p className="text-sm">As on {formatDate(asOnDate)}</p>
              </div>

              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-red-100 border-b-2 border-red-300">
                      <th className="text-left p-3 border">Age Bracket</th>
                      <th className="text-center p-3 border">No. of Bills</th>
                      <th className="text-right p-3 border">Amount (₹)</th>
                      <th className="text-right p-3 border">Percentage (%)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payablesAgeing.map((bracket, index) => (
                      <tr key={index} className="border-b hover:bg-red-50">
                        <td className="p-3 border font-semibold">
                          <span className={`px-3 py-1 rounded text-sm`} style={{ backgroundColor: chartColors[index] + '20', color: chartColors[index] }}>
                            {bracket.bracket}
                          </span>
                        </td>
                        <td className="p-3 border text-center">{bracket.count}</td>
                        <td className="p-3 border text-right font-semibold">₹{bracket.amount.toLocaleString('en-IN')}</td>
                        <td className="p-3 border text-right">{bracket.percentage.toFixed(1)}%</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-red-200 font-bold border-t-2 border-red-400">
                      <td className="p-3 border">TOTAL</td>
                      <td className="p-3 border text-center">{payablesAgeing.reduce((sum, b) => sum + b.count, 0)}</td>
                      <td className="p-3 border text-right">₹{totalPayables.toLocaleString('en-IN')}</td>
                      <td className="p-3 border text-right">100.0%</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="print:hidden">
                <h3 className="font-semibold mb-4">Graphical Representation</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={payablesAgeing}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="bracket" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />
                    <Legend />
                    <Bar dataKey="amount" name="Amount (₹)">
                      {payablesAgeing.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={chartColors[index]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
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
