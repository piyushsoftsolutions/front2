import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { ArrowLeft, Printer, Download, TrendingUp, TrendingDown } from "lucide-react";
import { ReportFilters } from "./ReportFilters";
import { useReportFilters } from "../../hooks/useReportFilters";
import { Badge } from "../ui/badge";

interface ProfitLossReportProps {
  onClose: () => void;
  onDrillDown?: (targetReport: string, data: any) => void;
}

export function ProfitLossReport({ onClose, onDrillDown }: ProfitLossReportProps) {
  const [showPrint, setShowPrint] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Use the report filters hook
  const {
    filters,
    updateFilters,
    companies,
    divisions,
    currentCompany,
    currentDivision,
    isConsolidated,
    getReportScope,
    getEffectiveCompanies,
    getEffectiveDivisions,
  } = useReportFilters({
    defaultFromDate: new Date(new Date().getFullYear(), 3, 1).toISOString().split('T')[0], // Financial year start
  });

  // Mock data - in real app, fetch from backend based on selected companies/divisions
  const data = {
    income: {
      salesIncome: 6500000,
      serviceIncome: 1200000,
      interestReceived: 30000,
      otherIncome: 50000,
      total: 7780000
    },
    directExpenses: {
      purchases: 4500000,
      wages: 350000,
      freight: 120000,
      packingCharges: 80000,
      total: 5050000
    },
    indirectExpenses: {
      salaries: 720000,
      rent: 240000,
      electricity: 100000,
      telephone: 60000,
      stationery: 25000,
      insurance: 45000,
      depreciation: 150000,
      bankCharges: 15000,
      total: 1355000
    }
  };

  const grossProfit = data.income.total - data.directExpenses.total;
  const netProfit = grossProfit - data.indirectExpenses.total;
  const netProfitPercentage = ((netProfit / data.income.total) * 100).toFixed(2);

  const handleGenerateReport = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      console.log('Generating P&L report with filters:', {
        ...filters,
        companies: getEffectiveCompanies(),
        divisions: getEffectiveDivisions(),
        isConsolidated,
      });
    }, 1000);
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
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">Profit & Loss Account</h1>
              {isConsolidated && (
                <Badge className="bg-blue-100 text-blue-700 border-blue-300">
                  Consolidated Report
                </Badge>
              )}
            </div>
            <p className="text-muted-foreground">{getReportScope()}</p>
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

      {/* NEW: Advanced Filters with Company/Division Selection */}
      <ReportFilters
        values={filters}
        onChange={updateFilters}
        onGenerate={handleGenerateReport}
        companies={companies}
        divisions={divisions}
        currentCompany={currentCompany}
        currentDivision={currentDivision}
        showCompanySelection={true}
        showDivisionSelection={true}
        showDateRange={true}
        showFinancialYear={true}
        loading={loading}
      />

      {/* Report Content */}
      <div className={showPrint ? "print-content" : ""}>
        <Card className="p-6">
          {/* Print Header */}
          <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
            <h1 className="text-2xl font-bold">
              {isConsolidated ? 'CONSOLIDATED REPORT' : (currentCompany?.name || 'Your Company Name')}
            </h1>
            {currentCompany && !isConsolidated && (
              <p className="text-sm">123 Business Street, City, State - 400001</p>
            )}
            {isConsolidated && (
              <p className="text-sm font-semibold text-blue-700">{getReportScope()}</p>
            )}
            <h2 className="text-xl font-bold mt-4">PROFIT & LOSS ACCOUNT</h2>
            <p className="text-sm">
              For the period from {new Date(filters.fromDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })} 
              {' '}to {new Date(filters.toDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
            </p>
          </div>

          {/* Profit & Loss Statement */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              {/* Income Section */}
              <thead>
                <tr className="bg-green-100 border-b-2 border-green-300">
                  <th colSpan={2} className="text-left p-3 border font-bold">INCOME</th>
                  <th className="text-right p-3 border w-48">Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-green-50">
                  <td className="p-3 border pl-6">Sales Income</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">{data.income.salesIncome.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="border-b hover:bg-green-50">
                  <td className="p-3 border pl-6">Service Income</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">{data.income.serviceIncome.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="border-b hover:bg-green-50">
                  <td className="p-3 border pl-6">Interest Received</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">{data.income.interestReceived.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="border-b hover:bg-green-50">
                  <td className="p-3 border pl-6">Other Income</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">{data.income.otherIncome.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="bg-green-200 font-bold">
                  <td colSpan={2} className="p-3 border text-right">Total Income (A)</td>
                  <td className="p-3 border text-right">₹{data.income.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
              </tbody>

              {/* Direct Expenses Section */}
              <thead>
                <tr className="bg-orange-100 border-b-2 border-orange-300">
                  <th colSpan={2} className="text-left p-3 border font-bold">DIRECT EXPENSES</th>
                  <th className="text-right p-3 border">Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-orange-50">
                  <td className="p-3 border pl-6">Purchases</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">{data.directExpenses.purchases.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="border-b hover:bg-orange-50">
                  <td className="p-3 border pl-6">Wages</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">{data.directExpenses.wages.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="border-b hover:bg-orange-50">
                  <td className="p-3 border pl-6">Freight & Transportation</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">{data.directExpenses.freight.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="border-b hover:bg-orange-50">
                  <td className="p-3 border pl-6">Packing Charges</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">{data.directExpenses.packingCharges.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="bg-orange-200 font-bold">
                  <td colSpan={2} className="p-3 border text-right">Total Direct Expenses (B)</td>
                  <td className="p-3 border text-right">₹{data.directExpenses.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
              </tbody>

              {/* Gross Profit */}
              <tbody>
                <tr className="bg-blue-100 font-bold border-t-2 border-blue-400">
                  <td colSpan={2} className="p-3 border text-right">GROSS PROFIT (A - B)</td>
                  <td className="p-3 border text-right flex items-center justify-end gap-2">
                    {grossProfit >= 0 ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-600" />
                    )}
                    ₹{grossProfit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              </tbody>

              {/* Indirect Expenses Section */}
              <thead>
                <tr className="bg-red-100 border-b-2 border-red-300">
                  <th colSpan={2} className="text-left p-3 border font-bold">INDIRECT EXPENSES</th>
                  <th className="text-right p-3 border">Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-red-50">
                  <td className="p-3 border pl-6">Salaries</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">{data.indirectExpenses.salaries.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="border-b hover:bg-red-50">
                  <td className="p-3 border pl-6">Rent</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">{data.indirectExpenses.rent.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="border-b hover:bg-red-50">
                  <td className="p-3 border pl-6">Electricity</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">{data.indirectExpenses.electricity.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="border-b hover:bg-red-50">
                  <td className="p-3 border pl-6">Telephone</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">{data.indirectExpenses.telephone.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="border-b hover:bg-red-50">
                  <td className="p-3 border pl-6">Stationery & Printing</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">{data.indirectExpenses.stationery.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="border-b hover:bg-red-50">
                  <td className="p-3 border pl-6">Insurance</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">{data.indirectExpenses.insurance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="border-b hover:bg-red-50">
                  <td className="p-3 border pl-6">Depreciation</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">{data.indirectExpenses.depreciation.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="border-b hover:bg-red-50">
                  <td className="p-3 border pl-6">Bank Charges</td>
                  <td className="p-3 border"></td>
                  <td className="p-3 border text-right">{data.indirectExpenses.bankCharges.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="bg-red-200 font-bold">
                  <td colSpan={2} className="p-3 border text-right">Total Indirect Expenses (C)</td>
                  <td className="p-3 border text-right">₹{data.indirectExpenses.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
              </tbody>

              {/* Net Profit */}
              <tfoot>
                <tr className={`font-bold border-t-4 ${netProfit >= 0 ? 'bg-green-200 border-green-600' : 'bg-red-200 border-red-600'}`}>
                  <td colSpan={2} className="p-4 border text-right text-lg">
                    {netProfit >= 0 ? 'NET PROFIT (A - B - C)' : 'NET LOSS (A - B - C)'}
                  </td>
                  <td className="p-4 border text-right text-lg">
                    <div className="flex items-center justify-end gap-2">
                      {netProfit >= 0 ? (
                        <TrendingUp className="h-5 w-5 text-green-700" />
                      ) : (
                        <TrendingDown className="h-5 w-5 text-red-700" />
                      )}
                      <span className={netProfit >= 0 ? 'text-green-700' : 'text-red-700'}>
                        ₹{Math.abs(netProfit).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Performance Metrics */}
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-700 font-medium">Net Profit Margin</p>
                  <p className="text-2xl font-bold text-green-800">{netProfitPercentage}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </div>

            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-700 font-medium">Gross Profit Margin</p>
                  <p className="text-2xl font-bold text-blue-800">
                    {((grossProfit / data.income.total) * 100).toFixed(2)}%
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-600" />
              </div>
            </div>

            <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-700 font-medium">Operating Ratio</p>
                  <p className="text-2xl font-bold text-purple-800">
                    {(((data.directExpenses.total + data.indirectExpenses.total) / data.income.total) * 100).toFixed(2)}%
                  </p>
                </div>
                <TrendingDown className="h-8 w-8 text-purple-600" />
              </div>
            </div>
          </div>

          {/* Consolidated Report Info */}
          {isConsolidated && (
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">Consolidated Report Details</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-blue-700 font-medium">Companies Included:</p>
                  <ul className="list-disc list-inside text-blue-600">
                    {getEffectiveCompanies().map(c => (
                      <li key={c.id}>{c.name}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-blue-700 font-medium">Divisions Included:</p>
                  <ul className="list-disc list-inside text-blue-600">
                    {getEffectiveDivisions().map(d => (
                      <li key={d.id}>{d.name}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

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
