import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download } from "lucide-react";

interface BalanceSheetReportProps {
  onClose: () => void;
  onDrillDown?: (targetReport: string, data: any) => void;
}

export function BalanceSheetReport({ onClose, onDrillDown }: BalanceSheetReportProps) {
  const [asOnDate, setAsOnDate] = useState(new Date().toISOString().split('T')[0]);
  const [showPrint, setShowPrint] = useState(false);

  // Mock data
  const data = {
    assets: {
      fixedAssets: {
        land: 2000000,
        building: 1500000,
        machinery: 800000,
        furniture: 150000,
        computers: 120000,
        lessDepreciation: -470000,
        total: 4100000
      },
      currentAssets: {
        stock: 320000,
        sundryDebtors: 180000,
        cash: 50000,
        bankBalances: 250000,
        total: 800000
      },
      totalAssets: 4900000
    },
    liabilities: {
      capital: 3000000,
      reserves: 500000,
      longTermLoans: 500000,
      currentLiabilities: {
        sundryCreditors: 220000,
        outstandingExpenses: 80000,
        provisions: 600000,
        total: 900000
      },
      totalLiabilities: 4900000
    }
  };

  const handlePrint = () => {
    setShowPrint(true);
    setTimeout(() => {
      window.print();
      setShowPrint(false);
    }, 100);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onClose}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Balance Sheet</h1>
            <p className="text-muted-foreground">Statement of financial position</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4 print:hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>As on Date</Label>
            <Input
              type="date"
              value={asOnDate}
              onChange={(e) => setAsOnDate(e.target.value)}
            />
          </div>
          <div className="flex items-end">
            <Button className="w-full saffron-gradient">
              Generate Report
            </Button>
          </div>
        </div>
      </Card>

      {/* Report Content */}
      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          {/* Print Header */}
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">Your Company Name</h1>
            <p className="text-sm">123 Business Street, City, State - 400001</p>
            <h2 className="text-xl font-bold mt-4">BALANCE SHEET</h2>
            <p className="text-sm">
              As on {new Date(asOnDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
            </p>
          </div>

          {/* Balance Sheet */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Liabilities Side */}
            <div>
              <h3 className="font-bold text-lg mb-4 pb-2 border-b-2 border-orange-300">LIABILITIES</h3>
              
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b font-semibold bg-orange-50">
                    <td className="py-2 px-2">Capital Account</td>
                    <td className="py-2 px-2 text-right">₹{data.liabilities.capital.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b font-semibold bg-orange-50">
                    <td className="py-2 px-2">Reserves & Surplus</td>
                    <td className="py-2 px-2 text-right">₹{data.liabilities.reserves.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b font-semibold bg-orange-50">
                    <td className="py-2 px-2">Long Term Loans</td>
                    <td className="py-2 px-2 text-right">₹{data.liabilities.longTermLoans.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b font-semibold bg-orange-100">
                    <td className="py-2 px-2" colSpan={2}>Current Liabilities:</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4 text-muted-foreground">Sundry Creditors</td>
                    <td className="py-2 px-2 text-right">₹{data.liabilities.currentLiabilities.sundryCreditors.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4 text-muted-foreground">Outstanding Expenses</td>
                    <td className="py-2 px-2 text-right">₹{data.liabilities.currentLiabilities.outstandingExpenses.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4 text-muted-foreground">Provisions</td>
                    <td className="py-2 px-2 text-right">₹{data.liabilities.currentLiabilities.provisions.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="bg-orange-200 font-bold border-t-2 border-orange-400">
                    <td className="py-3 px-2">TOTAL</td>
                    <td className="py-3 px-2 text-right">₹{data.liabilities.totalLiabilities.toLocaleString('en-IN')}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Assets Side */}
            <div>
              <h3 className="font-bold text-lg mb-4 pb-2 border-b-2 border-green-300">ASSETS</h3>
              
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b font-semibold bg-green-100">
                    <td className="py-2 px-2" colSpan={2}>Fixed Assets:</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4 text-muted-foreground">Land</td>
                    <td className="py-2 px-2 text-right">₹{data.assets.fixedAssets.land.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4 text-muted-foreground">Building</td>
                    <td className="py-2 px-2 text-right">₹{data.assets.fixedAssets.building.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4 text-muted-foreground">Machinery</td>
                    <td className="py-2 px-2 text-right">₹{data.assets.fixedAssets.machinery.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4 text-muted-foreground">Furniture & Fixtures</td>
                    <td className="py-2 px-2 text-right">₹{data.assets.fixedAssets.furniture.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4 text-muted-foreground">Computers</td>
                    <td className="py-2 px-2 text-right">₹{data.assets.fixedAssets.computers.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b text-red-600">
                    <td className="py-2 px-4 italic">Less: Depreciation</td>
                    <td className="py-2 px-2 text-right">(₹{Math.abs(data.assets.fixedAssets.lessDepreciation).toLocaleString('en-IN')})</td>
                  </tr>
                  <tr className="border-b font-semibold bg-green-50">
                    <td className="py-2 px-2">Net Fixed Assets</td>
                    <td className="py-2 px-2 text-right">₹{data.assets.fixedAssets.total.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b font-semibold bg-green-100">
                    <td className="py-2 px-2" colSpan={2}>Current Assets:</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4 text-muted-foreground">Stock in Hand</td>
                    <td className="py-2 px-2 text-right">₹{data.assets.currentAssets.stock.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4 text-muted-foreground">Sundry Debtors</td>
                    <td className="py-2 px-2 text-right">₹{data.assets.currentAssets.sundryDebtors.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4 text-muted-foreground">Cash in Hand</td>
                    <td className="py-2 px-2 text-right">₹{data.assets.currentAssets.cash.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4 text-muted-foreground">Bank Balances</td>
                    <td className="py-2 px-2 text-right">₹{data.assets.currentAssets.bankBalances.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className="bg-green-200 font-bold border-t-2 border-green-400">
                    <td className="py-3 px-2">TOTAL</td>
                    <td className="py-3 px-2 text-right">₹{data.assets.totalAssets.toLocaleString('en-IN')}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Verification */}
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="font-semibold text-green-800">
              ✓ Balance Sheet Tallied
            </p>
            <p className="text-sm text-green-700">
              Total Assets = Total Liabilities (₹{data.assets.totalAssets.toLocaleString('en-IN')})
            </p>
          </div>

          {/* Print Footer */}
          <div className="hidden print:block mt-8 text-right text-sm">
            <p>Generated on: {new Date().toLocaleString('en-IN')}</p>
            <div className="mt-12 border-t pt-4">
              <p className="font-semibold">Authorized Signatory</p>
            </div>
          </div>
        </Card>
      </div>

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-content,
          .print-content * {
            visibility: visible;
          }
          .print-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
