import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Building2, 
  Network, 
  FileText, 
  TrendingUp, 
  BarChart3,
  CheckCircle2
} from "lucide-react";
import { TrialBalanceReport } from "./reports/TrialBalanceReportEnhanced";
import { Separator } from "./ui/separator";

export function ConsolidatedReportDemo() {
  const [showReport, setShowReport] = useState(false);

  if (showReport) {
    return <TrialBalanceReport onClose={() => setShowReport(false)} />;
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Consolidated Reporting System</h1>
        <p className="text-muted-foreground">
          Generate reports across multiple companies and divisions for comprehensive business insights
        </p>
      </div>

      {/* Feature Overview */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="space-y-3">
            <div className="h-12 w-12 rounded-lg bg-saffron-100 flex items-center justify-center">
              <Building2 className="h-6 w-6 text-saffron-600" />
            </div>
            <h3 className="font-semibold">Multi-Company Reports</h3>
            <p className="text-sm text-muted-foreground">
              Select one or multiple companies to generate consolidated financial reports across your entire business group
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">Single Company</Badge>
              <Badge variant="outline">Multiple Companies</Badge>
              <Badge className="bg-blue-100 text-blue-700">All Companies</Badge>
            </div>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="space-y-3">
            <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <Network className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-semibold">Division-wise Analysis</h3>
            <p className="text-sm text-muted-foreground">
              Drill down into specific divisions or consolidate across all divisions for comprehensive analysis
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">Single Division</Badge>
              <Badge variant="outline">Multiple Divisions</Badge>
              <Badge className="bg-blue-100 text-blue-700">All Divisions</Badge>
            </div>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="space-y-3">
            <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center">
              <BarChart3 className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="font-semibold">Flexible Filtering</h3>
            <p className="text-sm text-muted-foreground">
              Combine company and division filters with date ranges to get exactly the insights you need
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">Date Range</Badge>
              <Badge variant="outline">Financial Year</Badge>
              <Badge variant="outline">Custom Filters</Badge>
            </div>
          </div>
        </Card>
      </div>

      {/* Usage Examples */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Common Use Cases</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Group Consolidated Financial Statements</h4>
                <p className="text-sm text-muted-foreground">
                  Select "All Companies" + "All Divisions" to generate consolidated trial balance, P&L, and balance sheet for the entire business group
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Regional Performance Analysis</h4>
                <p className="text-sm text-muted-foreground">
                  Select specific divisions across companies to analyze performance by region (e.g., all North India divisions)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Company Comparison</h4>
                <p className="text-sm text-muted-foreground">
                  Select 2-3 specific companies to compare their financial performance side by side
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Division-level Analysis</h4>
                <p className="text-sm text-muted-foreground">
                  Select "Current Company" + specific divisions to analyze divisional performance within one company
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Audit & Compliance</h4>
                <p className="text-sm text-muted-foreground">
                  Generate consolidated reports for statutory audits, tax compliance, and regulatory filings
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium">Management Reporting</h4>
                <p className="text-sm text-muted-foreground">
                  Create custom consolidated reports for board meetings and management reviews
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* How it Works */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">How It Works</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="h-8 w-8 rounded-full bg-saffron-100 flex items-center justify-center flex-shrink-0">
              <span className="font-semibold text-saffron-700">1</span>
            </div>
            <div>
              <h4 className="font-medium">Select Report Type</h4>
              <p className="text-sm text-muted-foreground">
                Choose from Trial Balance, P&L, Balance Sheet, or any other financial report
              </p>
            </div>
          </div>

          <Separator />

          <div className="flex items-start gap-4">
            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
              <span className="font-semibold text-blue-700">2</span>
            </div>
            <div>
              <h4 className="font-medium">Choose Company Scope</h4>
              <p className="text-sm text-muted-foreground">
                Select "Current", "Selected" (pick multiple), or "All Companies" for consolidated view
              </p>
            </div>
          </div>

          <Separator />

          <div className="flex items-start gap-4">
            <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <span className="font-semibold text-green-700">3</span>
            </div>
            <div>
              <h4 className="font-medium">Choose Division Scope</h4>
              <p className="text-sm text-muted-foreground">
                Similarly select "Current", "Selected", or "All Divisions" within chosen companies
              </p>
            </div>
          </div>

          <Separator />

          <div className="flex items-start gap-4">
            <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
              <span className="font-semibold text-purple-700">4</span>
            </div>
            <div>
              <h4 className="font-medium">Set Date Range & Filters</h4>
              <p className="text-sm text-muted-foreground">
                Apply date ranges, financial years, and any report-specific filters
              </p>
            </div>
          </div>

          <Separator />

          <div className="flex items-start gap-4">
            <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
              <span className="font-semibold text-amber-700">5</span>
            </div>
            <div>
              <h4 className="font-medium">Generate & Analyze</h4>
              <p className="text-sm text-muted-foreground">
                Click "Generate Report" to view consolidated data with clear indication of scope
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Available Reports */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">
          Reports Supporting Consolidated View
        </h2>
        <div className="grid md:grid-cols-4 gap-3">
          {[
            'Trial Balance',
            'Profit & Loss',
            'Balance Sheet',
            'Cash Flow',
            'Fund Flow',
            'Ledger Reports',
            'Outstanding Reports',
            'Stock Reports',
            'GST Reports',
            'TDS Reports',
            'Sales Register',
            'Purchase Register',
            'Day Book',
            'Bank Reconciliation',
            'Ageing Analysis',
            'Budget Variance'
          ].map((report) => (
            <div key={report} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
              <FileText className="h-4 w-4 text-saffron-600" />
              <span className="text-sm">{report}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Demo Button */}
      <div className="flex justify-center">
        <Button 
          onClick={() => setShowReport(true)}
          className="saffron-gradient text-lg px-8 py-6"
          size="lg"
        >
          <TrendingUp className="h-5 w-5 mr-2" />
          Try Demo: Trial Balance with Consolidated Filters
        </Button>
      </div>

      {/* Visual Indicators */}
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
        <h2 className="text-xl font-semibold mb-4">Visual Indicators in Reports</h2>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
            <Badge className="bg-blue-100 text-blue-700 border-blue-300">
              Consolidated Report
            </Badge>
            <span className="text-sm">
              This badge appears when viewing multi-company or multi-division reports
            </span>
          </div>

          <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
            <span className="text-sm font-medium">
              3 Companies - All Divisions
            </span>
            <span className="text-sm text-muted-foreground">
              Report scope is clearly displayed in the header
            </span>
          </div>

          <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
            <div className="flex gap-1">
              <Badge variant="secondary" className="text-xs">STL</Badge>
              <Badge variant="secondary" className="text-xs">SGL</Badge>
              <Badge variant="secondary" className="text-xs">SEI</Badge>
            </div>
            <span className="text-sm text-muted-foreground">
              Company codes shown in filter section
            </span>
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm font-medium text-blue-900 mb-2">Consolidated Report Details</p>
            <p className="text-xs text-blue-700">
              A detailed breakdown of included companies and divisions is shown at the bottom of consolidated reports
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
