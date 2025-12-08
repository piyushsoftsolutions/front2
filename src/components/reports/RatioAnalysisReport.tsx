import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download, TrendingUp, AlertCircle, CheckCircle } from "lucide-react";

interface RatioAnalysisReportProps {
  onClose: () => void;
}

export function RatioAnalysisReport({ onClose }: RatioAnalysisReportProps) {
  const [asOnDate, setAsOnDate] = useState(new Date().toISOString().split('T')[0]);
  const [showPrint, setShowPrint] = useState(false);

  const ratios = {
    liquidity: [
      { name: "Current Ratio", formula: "Current Assets / Current Liabilities", current: 2.35, previous: 2.10, benchmark: 2.0, status: "good" },
      { name: "Quick Ratio", formula: "Quick Assets / Current Liabilities", current: 1.85, previous: 1.65, benchmark: 1.5, status: "good" },
      { name: "Cash Ratio", formula: "Cash & Bank / Current Liabilities", current: 0.95, previous: 0.85, benchmark: 0.5, status: "good" }
    ],
    profitability: [
      { name: "Gross Profit Ratio", formula: "Gross Profit / Sales × 100", current: 35.5, previous: 33.2, benchmark: 30.0, status: "good" },
      { name: "Net Profit Ratio", formula: "Net Profit / Sales × 100", current: 18.2, previous: 16.8, benchmark: 15.0, status: "good" },
      { name: "Return on Assets (ROA)", formula: "Net Profit / Total Assets × 100", current: 12.5, previous: 11.2, benchmark: 10.0, status: "good" },
      { name: "Return on Equity (ROE)", formula: "Net Profit / Equity × 100", current: 22.8, previous: 20.5, benchmark: 18.0, status: "good" }
    ],
    solvency: [
      { name: "Debt-to-Equity Ratio", formula: "Total Debt / Total Equity", current: 0.65, previous: 0.75, benchmark: 1.0, status: "good" },
      { name: "Debt Ratio", formula: "Total Debt / Total Assets", current: 0.38, previous: 0.42, benchmark: 0.5, status: "good" },
      { name: "Interest Coverage Ratio", formula: "EBIT / Interest Expense", current: 8.5, previous: 7.2, benchmark: 5.0, status: "good" }
    ],
    efficiency: [
      { name: "Asset Turnover Ratio", formula: "Sales / Total Assets", current: 1.65, previous: 1.52, benchmark: 1.5, status: "good" },
      { name: "Inventory Turnover", formula: "Cost of Goods Sold / Avg Inventory", current: 6.2, previous: 5.8, benchmark: 5.0, status: "good" },
      { name: "Receivables Turnover", formula: "Sales / Avg Receivables", current: 8.5, previous: 7.8, benchmark: 8.0, status: "good" },
      { name: "Days Sales Outstanding", formula: "365 / Receivables Turnover", current: 42.9, previous: 46.8, benchmark: 45.0, status: "good" }
    ]
  };

  const handlePrint = () => {
    setShowPrint(true);
    setTimeout(() => { window.print(); setShowPrint(false); }, 100);
  };

  const getStatusIcon = (status: string) => {
    return status === "good" ? <CheckCircle className="h-4 w-4 text-green-600" /> : <AlertCircle className="h-4 w-4 text-orange-600" />;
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
            <h1 className="text-2xl font-bold">Ratio Analysis</h1>
            <p className="text-muted-foreground">Financial performance indicators and benchmarks</p>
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

      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <h2 className="text-xl font-bold mt-4">RATIO ANALYSIS REPORT</h2>
            <p className="text-sm">As on {formatDate(asOnDate)}</p>
          </div>

          {/* Liquidity Ratios */}
          <div className="mb-6">
            <h3 className="font-bold text-lg mb-3 pb-2 border-b-2 border-blue-300 bg-blue-50 p-2">Liquidity Ratios</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-blue-100 border-b-2 border-blue-300">
                    <th className="text-left p-3 border">Ratio</th>
                    <th className="text-left p-3 border">Formula</th>
                    <th className="text-center p-3 border">Current Year</th>
                    <th className="text-center p-3 border">Previous Year</th>
                    <th className="text-center p-3 border">Benchmark</th>
                    <th className="text-center p-3 border">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ratios.liquidity.map((ratio, index) => (
                    <tr key={index} className="border-b hover:bg-blue-50">
                      <td className="p-3 border font-semibold">{ratio.name}</td>
                      <td className="p-3 border text-xs text-muted-foreground">{ratio.formula}</td>
                      <td className="p-3 border text-center font-semibold text-blue-700">{ratio.current.toFixed(2)}</td>
                      <td className="p-3 border text-center">{ratio.previous.toFixed(2)}</td>
                      <td className="p-3 border text-center">{ratio.benchmark.toFixed(2)}</td>
                      <td className="p-3 border text-center">{getStatusIcon(ratio.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Profitability Ratios */}
          <div className="mb-6">
            <h3 className="font-bold text-lg mb-3 pb-2 border-b-2 border-green-300 bg-green-50 p-2">Profitability Ratios</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-green-100 border-b-2 border-green-300">
                    <th className="text-left p-3 border">Ratio</th>
                    <th className="text-left p-3 border">Formula</th>
                    <th className="text-center p-3 border">Current Year (%)</th>
                    <th className="text-center p-3 border">Previous Year (%)</th>
                    <th className="text-center p-3 border">Benchmark (%)</th>
                    <th className="text-center p-3 border">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ratios.profitability.map((ratio, index) => (
                    <tr key={index} className="border-b hover:bg-green-50">
                      <td className="p-3 border font-semibold">{ratio.name}</td>
                      <td className="p-3 border text-xs text-muted-foreground">{ratio.formula}</td>
                      <td className="p-3 border text-center font-semibold text-green-700">{ratio.current.toFixed(2)}%</td>
                      <td className="p-3 border text-center">{ratio.previous.toFixed(2)}%</td>
                      <td className="p-3 border text-center">{ratio.benchmark.toFixed(2)}%</td>
                      <td className="p-3 border text-center">{getStatusIcon(ratio.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Solvency Ratios */}
          <div className="mb-6">
            <h3 className="font-bold text-lg mb-3 pb-2 border-b-2 border-purple-300 bg-purple-50 p-2">Solvency Ratios</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-purple-100 border-b-2 border-purple-300">
                    <th className="text-left p-3 border">Ratio</th>
                    <th className="text-left p-3 border">Formula</th>
                    <th className="text-center p-3 border">Current Year</th>
                    <th className="text-center p-3 border">Previous Year</th>
                    <th className="text-center p-3 border">Benchmark</th>
                    <th className="text-center p-3 border">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ratios.solvency.map((ratio, index) => (
                    <tr key={index} className="border-b hover:bg-purple-50">
                      <td className="p-3 border font-semibold">{ratio.name}</td>
                      <td className="p-3 border text-xs text-muted-foreground">{ratio.formula}</td>
                      <td className="p-3 border text-center font-semibold text-purple-700">{ratio.current.toFixed(2)}</td>
                      <td className="p-3 border text-center">{ratio.previous.toFixed(2)}</td>
                      <td className="p-3 border text-center">{ratio.benchmark.toFixed(2)}</td>
                      <td className="p-3 border text-center">{getStatusIcon(ratio.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Efficiency Ratios */}
          <div className="mb-6">
            <h3 className="font-bold text-lg mb-3 pb-2 border-b-2 border-orange-300 bg-orange-50 p-2">Efficiency Ratios</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-orange-100 border-b-2 border-orange-300">
                    <th className="text-left p-3 border">Ratio</th>
                    <th className="text-left p-3 border">Formula</th>
                    <th className="text-center p-3 border">Current Year</th>
                    <th className="text-center p-3 border">Previous Year</th>
                    <th className="text-center p-3 border">Benchmark</th>
                    <th className="text-center p-3 border">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ratios.efficiency.map((ratio, index) => (
                    <tr key={index} className="border-b hover:bg-orange-50">
                      <td className="p-3 border font-semibold">{ratio.name}</td>
                      <td className="p-3 border text-xs text-muted-foreground">{ratio.formula}</td>
                      <td className="p-3 border text-center font-semibold text-orange-700">{ratio.current.toFixed(2)}</td>
                      <td className="p-3 border text-center">{ratio.previous.toFixed(2)}</td>
                      <td className="p-3 border text-center">{ratio.benchmark.toFixed(2)}</td>
                      <td className="p-3 border text-center">{getStatusIcon(ratio.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
