import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { ArrowLeft, Printer, Download } from "lucide-react";
import { DrillDownHelper } from "./DrillDownHelper";
import { ReportFilters } from "./ReportFilters";
import { useReportFilters } from "../../hooks/useReportFilters";
import { Badge } from "../ui/badge";

interface TrialBalanceReportProps {
  onClose: () => void;
  onDrillDown?: (targetReport: string, data: any) => void;
}

export function TrialBalanceReport({ onClose, onDrillDown }: TrialBalanceReportProps) {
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
  } = useReportFilters();

  // Mock data - in real app, fetch from backend based on selected companies/divisions
  const trialBalanceData = [
    { accountCode: "ACC-001", account: "Cash in Hand", group: "Cash", debit: 50000, credit: 0 },
    { accountCode: "ACC-002", account: "Bank Account - SBI", group: "Bank Accounts", debit: 250000, credit: 0 },
    { accountCode: "ACC-003", account: "Sundry Debtors", group: "Current Assets", debit: 180000, credit: 0 },
    { accountCode: "ACC-004", account: "Stock in Hand", group: "Current Assets", debit: 320000, credit: 0 },
    { accountCode: "ACC-005", account: "Furniture & Fixtures", group: "Fixed Assets", debit: 150000, credit: 0 },
    { accountCode: "ACC-006", account: "Computer & Peripherals", group: "Fixed Assets", debit: 120000, credit: 0 },
    { accountCode: "ACC-007", account: "Sundry Creditors", group: "Current Liabilities", debit: 0, credit: 220000 },
    { accountCode: "ACC-008", account: "Bank Loan", group: "Loans (Liability)", debit: 0, credit: 500000 },
    { accountCode: "ACC-009", account: "Capital Account", group: "Capital Account", debit: 0, credit: 800000 },
    { accountCode: "ACC-010", account: "Sales Account", group: "Sales Accounts", debit: 0, credit: 650000 },
    { accountCode: "ACC-011", account: "Purchase Account", group: "Purchase Accounts", debit: 450000, credit: 0 },
    { accountCode: "ACC-012", account: "Salary Expenses", group: "Direct Expenses", debit: 180000, credit: 0 },
    { accountCode: "ACC-013", account: "Rent Expenses", group: "Indirect Expenses", debit: 60000, credit: 0 },
    { accountCode: "ACC-014", account: "Electricity Expenses", group: "Indirect Expenses", debit: 25000, credit: 0 },
    { accountCode: "ACC-015", account: "Telephone Expenses", group: "Indirect Expenses", debit: 15000, credit: 0 },
    { accountCode: "ACC-016", account: "Interest Received", group: "Indirect Income", debit: 0, credit: 30000 }
  ];

  const totalDebit = trialBalanceData.reduce((sum, item) => sum + item.debit, 0);
  const totalCredit = trialBalanceData.reduce((sum, item) => sum + item.credit, 0);
  const difference = Math.abs(totalDebit - totalCredit);

  const handleGenerateReport = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      console.log('Generating report with filters:', {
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
              <h1 className="text-2xl font-bold">Trial Balance</h1>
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

      {/* Drill-Down Helper */}
      {onDrillDown && <DrillDownHelper />}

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
            <h2 className="text-xl font-bold mt-4">TRIAL BALANCE</h2>
            <p className="text-sm">
              From {new Date(filters.fromDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })} 
              {' '}to {new Date(filters.toDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
            </p>
          </div>

          {/* Trial Balance Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-orange-100 border-b-2 border-orange-300">
                  <th className="text-left p-3 border">Particulars</th>
                  <th className="text-left p-3 border">Group</th>
                  <th className="text-right p-3 border w-32">Debit (₹)</th>
                  <th className="text-right p-3 border w-32">Credit (₹)</th>
                </tr>
              </thead>
              <tbody>
                {trialBalanceData.map((item, index) => (
                  <tr key={index} className="border-b hover:bg-orange-50">
                    <td 
                      className="p-3 border text-blue-600 hover:text-blue-800 hover:underline cursor-pointer font-medium print:text-black print:no-underline"
                      onClick={() => onDrillDown && onDrillDown('ledger', { 
                        accountCode: item.accountCode,
                        accountName: item.account,
                        group: item.group
                      })}
                      title="Click to view ledger"
                    >
                      {item.account}
                    </td>
                    <td className="p-3 border text-sm text-muted-foreground">{item.group}</td>
                    <td className="p-3 border text-right">
                      {item.debit > 0 ? item.debit.toLocaleString('en-IN', { minimumFractionDigits: 2 }) : '-'}
                    </td>
                    <td className="p-3 border text-right">
                      {item.credit > 0 ? item.credit.toLocaleString('en-IN', { minimumFractionDigits: 2 }) : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-orange-200 font-bold border-t-2 border-orange-400">
                  <td colSpan={2} className="p-3 border text-right">TOTAL:</td>
                  <td className="p-3 border text-right">₹{totalDebit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                  <td className="p-3 border text-right">₹{totalCredit.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                </tr>
                {difference > 0 && (
                  <tr className="bg-red-50 font-semibold">
                    <td colSpan={2} className="p-3 border text-right text-red-600">DIFFERENCE:</td>
                    <td colSpan={2} className="p-3 border text-right text-red-600">
                      ₹{difference.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                )}
              </tfoot>
            </table>
          </div>

          {/* Verification Note */}
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-green-800">
                  {difference === 0 ? "✓ Trial Balance Tallied" : "⚠ Trial Balance Not Tallied"}
                </p>
                <p className="text-sm text-green-700">
                  {difference === 0 
                    ? "Both debit and credit sides are equal. Books are arithmetically accurate."
                    : `There is a difference of ₹${difference.toLocaleString('en-IN', { minimumFractionDigits: 2 })}. Please verify entries.`
                  }
                </p>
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
