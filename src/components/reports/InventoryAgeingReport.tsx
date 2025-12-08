import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ArrowLeft, Printer, Download, Calendar, Package, TrendingUp, AlertCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, PieChart, Pie } from "recharts";

interface InventoryAgeingReportProps {
  onClose: () => void;
}

export function InventoryAgeingReport({ onClose }: InventoryAgeingReportProps) {
  const [asOnDate, setAsOnDate] = useState(new Date().toISOString().split('T')[0]);
  const [activeTab, setActiveTab] = useState("ageing");
  const [showPrint, setShowPrint] = useState(false);

  // Mock inventory ageing data - showing how long items have been in stock
  const inventoryAgeing = [
    { bracket: "0-30 days", count: 45, quantity: 1250, value: 687500, percentage: 42.3, status: "Fast Moving" },
    { bracket: "31-60 days", count: 32, quantity: 890, value: 445000, percentage: 27.4, status: "Normal" },
    { bracket: "61-90 days", count: 18, quantity: 420, value: 252000, percentage: 15.5, status: "Slow Moving" },
    { bracket: "91-180 days", count: 12, quantity: 185, value: 148000, percentage: 9.1, status: "Very Slow" },
    { bracket: "180+ days", count: 8, quantity: 95, value: 92500, percentage: 5.7, status: "Dead Stock" }
  ];

  // Item-wise detailed ageing
  const itemWiseAgeing = [
    { item: "Product A - Raw Material", category: "Raw Materials", lastPurchase: "2024-11-20", daysInStock: 4, quantity: 500, rate: 250, value: 125000, status: "Fast Moving", ageGroup: "0-30 days" },
    { item: "Product B - Finished Goods", category: "Finished Goods", lastPurchase: "2024-11-10", daysInStock: 14, quantity: 320, rate: 850, value: 272000, status: "Fast Moving", ageGroup: "0-30 days" },
    { item: "Product C - Components", category: "Components", lastPurchase: "2024-10-25", daysInStock: 30, quantity: 180, rate: 420, value: 75600, status: "Normal", ageGroup: "0-30 days" },
    { item: "Product D - Spare Parts", category: "Spare Parts", lastPurchase: "2024-10-15", daysInStock: 40, quantity: 240, rate: 320, value: 76800, status: "Normal", ageGroup: "31-60 days" },
    { item: "Product E - Accessories", category: "Accessories", lastPurchase: "2024-09-25", daysInStock: 60, quantity: 150, rate: 180, value: 27000, status: "Normal", ageGroup: "31-60 days" },
    { item: "Product F - Tools", category: "Tools", lastPurchase: "2024-09-10", daysInStock: 75, quantity: 95, rate: 550, value: 52250, status: "Slow Moving", ageGroup: "61-90 days" },
    { item: "Product G - Packaging", category: "Packaging", lastPurchase: "2024-08-20", daysInStock: 96, quantity: 420, rate: 45, value: 18900, status: "Slow Moving", ageGroup: "61-90 days" },
    { item: "Product H - Old Model", category: "Finished Goods", lastPurchase: "2024-07-15", daysInStock: 132, quantity: 85, rate: 1200, value: 102000, status: "Very Slow", ageGroup: "91-180 days" },
    { item: "Product I - Obsolete Item", category: "Components", lastPurchase: "2024-05-10", daysInStock: 198, quantity: 45, rate: 890, value: 40050, status: "Dead Stock", ageGroup: "180+ days" },
    { item: "Product J - Discontinued", category: "Raw Materials", lastPurchase: "2024-04-05", daysInStock: 233, quantity: 30, rate: 1250, value: 37500, status: "Dead Stock", ageGroup: "180+ days" },
  ];

  // Movement analysis
  const movementAnalysis = [
    { category: "Fast Moving (0-30 days)", items: 45, percentage: 39.1, value: 687500, recommendation: "Maintain stock levels" },
    { category: "Normal Moving (31-60 days)", items: 32, percentage: 27.8, value: 445000, recommendation: "Monitor regularly" },
    { category: "Slow Moving (61-90 days)", items: 18, percentage: 15.7, value: 252000, recommendation: "Consider promotions" },
    { category: "Very Slow (91-180 days)", items: 12, percentage: 10.4, value: 148000, recommendation: "Liquidation sale" },
    { category: "Dead Stock (>180 days)", items: 8, percentage: 7.0, value: 92500, recommendation: "Write-off consideration" }
  ];

  const totalItems = inventoryAgeing.reduce((sum, b) => sum + b.count, 0);
  const totalQuantity = inventoryAgeing.reduce((sum, b) => sum + b.quantity, 0);
  const totalValue = inventoryAgeing.reduce((sum, b) => sum + b.value, 0);

  const chartColors = ['#10b981', '#3b82f6', '#f59e0b', '#f97316', '#ef4444'];

  const handlePrint = () => {
    setShowPrint(true);
    setTimeout(() => { window.print(); setShowPrint(false); }, 100);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Fast Moving": return "text-green-700 bg-green-100";
      case "Normal": return "text-blue-700 bg-blue-100";
      case "Slow Moving": return "text-orange-700 bg-orange-100";
      case "Very Slow": return "text-red-700 bg-red-100";
      case "Dead Stock": return "text-red-900 bg-red-200";
      default: return "text-gray-700 bg-gray-100";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onClose}><ArrowLeft className="h-4 w-4" /></Button>
          <div>
            <h1 className="text-2xl font-bold">Inventory Ageing Analysis</h1>
            <p className="text-muted-foreground">Age-wise stock holding period and movement analysis</p>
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

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Stock Items</p>
              <p className="text-3xl font-bold text-blue-700">{totalItems}</p>
              <p className="text-xs text-gray-500 mt-1">Across all categories</p>
            </div>
            <Package className="h-12 w-12 text-blue-600" />
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-r from-purple-50 to-pink-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Quantity</p>
              <p className="text-3xl font-bold text-purple-700">{totalQuantity.toLocaleString('en-IN')}</p>
              <p className="text-xs text-gray-500 mt-1">Units in stock</p>
            </div>
            <TrendingUp className="h-12 w-12 text-purple-600" />
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-r from-orange-50 to-amber-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Stock Value</p>
              <p className="text-3xl font-bold text-orange-700">₹{totalValue.toLocaleString('en-IN')}</p>
              <p className="text-xs text-gray-500 mt-1">Current valuation</p>
            </div>
            <AlertCircle className="h-12 w-12 text-orange-600" />
          </div>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-3 w-full md:w-[600px]">
          <TabsTrigger value="ageing">Age-wise Summary</TabsTrigger>
          <TabsTrigger value="itemwise">Item-wise Details</TabsTrigger>
          <TabsTrigger value="movement">Movement Analysis</TabsTrigger>
        </TabsList>

        {/* Age-wise Summary Tab */}
        <TabsContent value="ageing" className="space-y-4">
          <div className={showPrint ? "print-content" : ""}>
            <Card className="p-6">
              <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
                <h1 className="text-2xl font-bold">SmartKhata ERP</h1>
                <h2 className="text-xl font-bold mt-4">INVENTORY AGEING ANALYSIS</h2>
                <p className="text-sm">As on {formatDate(asOnDate)}</p>
              </div>

              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-blue-100 border-b-2 border-blue-300">
                      <th className="text-left p-3 border">Age Bracket</th>
                      <th className="text-center p-3 border">No. of Items</th>
                      <th className="text-center p-3 border">Quantity</th>
                      <th className="text-right p-3 border">Value (₹)</th>
                      <th className="text-right p-3 border">% of Total</th>
                      <th className="text-center p-3 border">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventoryAgeing.map((bracket, index) => (
                      <tr key={index} className="border-b hover:bg-blue-50">
                        <td className="p-3 border font-semibold">
                          <span className={`px-3 py-1 rounded text-sm`} style={{ backgroundColor: chartColors[index] + '20', color: chartColors[index] }}>
                            {bracket.bracket}
                          </span>
                        </td>
                        <td className="p-3 border text-center">{bracket.count}</td>
                        <td className="p-3 border text-center">{bracket.quantity.toLocaleString('en-IN')}</td>
                        <td className="p-3 border text-right font-semibold">₹{bracket.value.toLocaleString('en-IN')}</td>
                        <td className="p-3 border text-right">{bracket.percentage.toFixed(1)}%</td>
                        <td className="p-3 border text-center">
                          <span className={`px-2 py-1 rounded text-xs ${getStatusColor(bracket.status)}`}>
                            {bracket.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-blue-200 font-bold border-t-2 border-blue-400">
                      <td className="p-3 border">TOTAL</td>
                      <td className="p-3 border text-center">{totalItems}</td>
                      <td className="p-3 border text-center">{totalQuantity.toLocaleString('en-IN')}</td>
                      <td className="p-3 border text-right">₹{totalValue.toLocaleString('en-IN')}</td>
                      <td className="p-3 border text-right">100.0%</td>
                      <td className="p-3 border"></td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:hidden">
                <div>
                  <h3 className="font-semibold mb-4">Value Distribution</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={inventoryAgeing}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="bracket" angle={-45} textAnchor="end" height={100} />
                      <YAxis />
                      <Tooltip formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />
                      <Legend />
                      <Bar dataKey="value" name="Value (₹)">
                        {inventoryAgeing.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={chartColors[index]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div>
                  <h3 className="font-semibold mb-4">Quantity Distribution</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={inventoryAgeing}
                        dataKey="quantity"
                        nameKey="bracket"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label={(entry) => `${entry.bracket}: ${entry.quantity}`}
                      >
                        {inventoryAgeing.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={chartColors[index]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="hidden print:block mt-8 text-right text-sm">
                <p>Generated on: {new Date().toLocaleString('en-IN')}</p>
                <div className="mt-12 border-t pt-4"><p className="font-semibold">Authorized Signatory</p></div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Item-wise Details Tab */}
        <TabsContent value="itemwise" className="space-y-4">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Item-wise Ageing Details</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-purple-100 border-b-2 border-purple-300">
                    <th className="text-left p-3 border">Item Name</th>
                    <th className="text-left p-3 border">Category</th>
                    <th className="text-center p-3 border">Last Purchase</th>
                    <th className="text-center p-3 border">Days in Stock</th>
                    <th className="text-center p-3 border">Quantity</th>
                    <th className="text-right p-3 border">Rate (₹)</th>
                    <th className="text-right p-3 border">Value (₹)</th>
                    <th className="text-center p-3 border">Age Group</th>
                    <th className="text-center p-3 border">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {itemWiseAgeing.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-purple-50">
                      <td className="p-3 border font-semibold">{item.item}</td>
                      <td className="p-3 border text-sm text-gray-600">{item.category}</td>
                      <td className="p-3 border text-center">{formatDate(item.lastPurchase)}</td>
                      <td className="p-3 border text-center font-semibold">{item.daysInStock}</td>
                      <td className="p-3 border text-center">{item.quantity.toLocaleString('en-IN')}</td>
                      <td className="p-3 border text-right">₹{item.rate.toLocaleString('en-IN')}</td>
                      <td className="p-3 border text-right font-semibold">₹{item.value.toLocaleString('en-IN')}</td>
                      <td className="p-3 border text-center text-xs">{item.ageGroup}</td>
                      <td className="p-3 border text-center">
                        <span className={`px-2 py-1 rounded text-xs ${getStatusColor(item.status)}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        {/* Movement Analysis Tab */}
        <TabsContent value="movement" className="space-y-4">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Stock Movement Analysis & Recommendations</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-amber-100 border-b-2 border-amber-300">
                    <th className="text-left p-3 border">Movement Category</th>
                    <th className="text-center p-3 border">No. of Items</th>
                    <th className="text-center p-3 border">% of Total</th>
                    <th className="text-right p-3 border">Value (₹)</th>
                    <th className="text-left p-3 border">Recommendation</th>
                  </tr>
                </thead>
                <tbody>
                  {movementAnalysis.map((category, index) => (
                    <tr key={index} className="border-b hover:bg-amber-50">
                      <td className="p-3 border font-semibold">{category.category}</td>
                      <td className="p-3 border text-center">{category.items}</td>
                      <td className="p-3 border text-center">{category.percentage.toFixed(1)}%</td>
                      <td className="p-3 border text-right font-semibold">₹{category.value.toLocaleString('en-IN')}</td>
                      <td className="p-3 border">
                        <span className="text-sm text-gray-700">{category.recommendation}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Key Insights */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-4 bg-green-50 border-green-200">
                <h4 className="font-semibold text-green-800 mb-2">Fast Moving Stock (0-30 days)</h4>
                <p className="text-sm text-gray-700">
                  <strong>42.3%</strong> of inventory is fast-moving, worth <strong>₹6.88 lakhs</strong>. 
                  This indicates healthy turnover. Maintain adequate stock levels to avoid stockouts.
                </p>
              </Card>

              <Card className="p-4 bg-red-50 border-red-200">
                <h4 className="font-semibold text-red-800 mb-2">Dead Stock Alert (&gt;180 days)</h4>
                <p className="text-sm text-gray-700">
                  <strong>5.7%</strong> of inventory is dead stock, worth <strong>₹92,500</strong>. 
                  Consider liquidation sales, write-offs, or return to supplier arrangements.
                </p>
              </Card>

              <Card className="p-4 bg-orange-50 border-orange-200">
                <h4 className="font-semibold text-orange-800 mb-2">Slow Moving Items (61-180 days)</h4>
                <p className="text-sm text-gray-700">
                  <strong>24.6%</strong> of inventory is slow/very slow moving, worth <strong>₹4.00 lakhs</strong>. 
                  Plan promotional activities or bundling strategies to improve turnover.
                </p>
              </Card>

              <Card className="p-4 bg-blue-50 border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">Optimal Holding Period</h4>
                <p className="text-sm text-gray-700">
                  <strong>69.7%</strong> of stock is within 60 days, indicating efficient inventory management. 
                  Continue monitoring and optimize reorder points.
                </p>
              </Card>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      <style>{`@media print { body * { visibility: hidden; } .print-content, .print-content * { visibility: visible; } .print-content { position: absolute; left: 0; top: 0; width: 100%; } }`}</style>
    </div>
  );
}