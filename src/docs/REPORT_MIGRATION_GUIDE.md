# Report Migration Guide
## Upgrading Reports to Support Consolidated Filtering

This guide shows you how to update existing reports to use the new consolidated company/division filtering system.

---

## Overview

The consolidated reporting system consists of:
1. **ReportFilters Component** - UI for company/division/date selection
2. **useReportFilters Hook** - State management and helper functions
3. **Enhanced Report Components** - Reports using the new system

---

## Migration Steps

### Step 1: Import Required Components

**Before:**
```tsx
import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Calendar } from "lucide-react";
```

**After:**
```tsx
import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { ReportFilters } from "./ReportFilters";          // ← NEW
import { useReportFilters } from "../../hooks/useReportFilters";  // ← NEW
import { Badge } from "../ui/badge";                      // ← NEW
import { Calendar } from "lucide-react";
```

---

### Step 2: Replace Local State with Hook

**Before:**
```tsx
export function MyReport({ onClose }: Props) {
  const [fromDate, setFromDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [toDate, setToDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  
  // ... rest of component
}
```

**After:**
```tsx
export function MyReport({ onClose }: Props) {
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
    // Optional: customize default dates
    defaultFromDate: '2024-04-01', // Financial year start
  });
  
  // ... rest of component
}
```

---

### Step 3: Add Report Generation Handler

**Add this new function:**
```tsx
const handleGenerateReport = () => {
  setLoading(true);
  
  // Get effective companies and divisions
  const effectiveCompanies = getEffectiveCompanies();
  const effectiveDivisions = getEffectiveDivisions();
  
  // Make API call or fetch data
  console.log('Generating report with:', {
    companyIds: effectiveCompanies.map(c => c.id),
    divisionIds: effectiveDivisions.map(d => d.id),
    fromDate: filters.fromDate,
    toDate: filters.toDate,
    isConsolidated,
  });
  
  // Simulate async operation
  setTimeout(() => {
    setLoading(false);
    // Update report data here
  }, 1000);
};
```

---

### Step 4: Update Header with Consolidated Badge

**Before:**
```tsx
<div className="flex items-center gap-4">
  <Button variant="ghost" size="sm" onClick={onClose}>
    <ArrowLeft className="h-4 w-4" />
  </Button>
  <div>
    <h1 className="text-2xl font-bold">My Report</h1>
    <p className="text-muted-foreground">Report description</p>
  </div>
</div>
```

**After:**
```tsx
<div className="flex items-center gap-4">
  <Button variant="ghost" size="sm" onClick={onClose}>
    <ArrowLeft className="h-4 w-4" />
  </Button>
  <div>
    <div className="flex items-center gap-3">
      <h1 className="text-2xl font-bold">My Report</h1>
      {isConsolidated && (
        <Badge className="bg-blue-100 text-blue-700 border-blue-300">
          Consolidated Report
        </Badge>
      )}
    </div>
    <p className="text-muted-foreground">{getReportScope()}</p>
  </div>
</div>
```

---

### Step 5: Replace Filter UI with ReportFilters Component

**Before:**
```tsx
<Card className="p-4 print:hidden">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    <div>
      <Label>From Date</Label>
      <Input
        type="date"
        value={fromDate}
        onChange={(e) => setFromDate(e.target.value)}
      />
    </div>
    <div>
      <Label>To Date</Label>
      <Input
        type="date"
        value={toDate}
        onChange={(e) => setToDate(e.target.value)}
      />
    </div>
    <div className="flex items-end">
      <Button className="w-full saffron-gradient">
        <Calendar className="h-4 w-4 mr-2" />
        Generate Report
      </Button>
    </div>
  </div>
</Card>
```

**After:**
```tsx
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
  showFinancialYear={false}  // Set to true if needed
  loading={loading}
/>
```

---

### Step 6: Update Print Header

**Before:**
```tsx
<div className="hidden print:block text-center mb-6 border-b-2 pb-4">
  <h1 className="text-2xl font-bold">Your Company Name</h1>
  <p className="text-sm">123 Business Street, City</p>
  <h2 className="text-xl font-bold mt-4">MY REPORT</h2>
  <p className="text-sm">As on {new Date(toDate).toLocaleDateString('en-IN')}</p>
</div>
```

**After:**
```tsx
<div className="hidden print:block text-center mb-6 border-b-2 pb-4">
  <h1 className="text-2xl font-bold">
    {isConsolidated 
      ? 'CONSOLIDATED REPORT' 
      : (currentCompany?.name || 'Your Company Name')
    }
  </h1>
  {currentCompany && !isConsolidated && (
    <p className="text-sm">123 Business Street, City</p>
  )}
  {isConsolidated && (
    <p className="text-sm font-semibold text-blue-700">
      {getReportScope()}
    </p>
  )}
  <h2 className="text-xl font-bold mt-4">MY REPORT</h2>
  <p className="text-sm">
    From {new Date(filters.fromDate).toLocaleDateString('en-IN')} 
    to {new Date(filters.toDate).toLocaleDateString('en-IN')}
  </p>
</div>
```

---

### Step 7: Add Consolidated Details Section

**Add this section at the end of your report (before print footer):**

```tsx
{/* Consolidated Report Info */}
{isConsolidated && (
  <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
    <h4 className="font-semibold text-blue-900 mb-2">
      Consolidated Report Details
    </h4>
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
```

---

### Step 8: Update Data Fetching Logic

**Before:**
```tsx
const fetchReportData = async () => {
  const response = await fetch('/api/reports/my-report', {
    method: 'POST',
    body: JSON.stringify({
      fromDate,
      toDate,
    }),
  });
  const data = await response.json();
  setReportData(data);
};
```

**After:**
```tsx
const fetchReportData = async () => {
  const effectiveCompanies = getEffectiveCompanies();
  const effectiveDivisions = getEffectiveDivisions();
  
  const response = await fetch('/api/reports/my-report', {
    method: 'POST',
    body: JSON.stringify({
      companyIds: effectiveCompanies.map(c => c.id),
      divisionIds: effectiveDivisions.map(d => d.id),
      fromDate: filters.fromDate,
      toDate: filters.toDate,
      consolidated: isConsolidated,
    }),
  });
  const data = await response.json();
  setReportData(data);
};
```

---

## Complete Example: Before & After

### Before (Old Report)

```tsx
import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download, Calendar } from "lucide-react";

interface MyReportProps {
  onClose: () => void;
}

export function MyReport({ onClose }: MyReportProps) {
  const [fromDate, setFromDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [toDate, setToDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const handlePrint = () => {
    window.print();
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
            <h1 className="text-2xl font-bold">My Report</h1>
            <p className="text-muted-foreground">Report description</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4 print:hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label>From Date</Label>
            <Input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>
          <div>
            <Label>To Date</Label>
            <Input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>
          <div className="flex items-end">
            <Button className="w-full saffron-gradient">
              <Calendar className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </div>
      </Card>

      {/* Report Content */}
      <Card className="p-6">
        {/* Report data here */}
      </Card>
    </div>
  );
}
```

### After (Enhanced Report)

```tsx
import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { ArrowLeft, Printer, Download } from "lucide-react";
import { ReportFilters } from "./ReportFilters";
import { useReportFilters } from "../../hooks/useReportFilters";
import { Badge } from "../ui/badge";

interface MyReportProps {
  onClose: () => void;
}

export function MyReport({ onClose }: MyReportProps) {
  const [loading, setLoading] = useState(false);
  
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

  const handleGenerateReport = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      console.log('Report generated with:', {
        companies: getEffectiveCompanies(),
        divisions: getEffectiveDivisions(),
        ...filters,
      });
    }, 1000);
  };

  const handlePrint = () => {
    window.print();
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
              <h1 className="text-2xl font-bold">My Report</h1>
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
        </div>
      </div>

      {/* Filters */}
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
      <Card className="p-6">
        {/* Print Header */}
        <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
          <h1 className="text-2xl font-bold">
            {isConsolidated 
              ? 'CONSOLIDATED REPORT' 
              : (currentCompany?.name || 'Your Company Name')
            }
          </h1>
          {isConsolidated && (
            <p className="text-sm font-semibold text-blue-700">
              {getReportScope()}
            </p>
          )}
          <h2 className="text-xl font-bold mt-4">MY REPORT</h2>
        </div>

        {/* Report data here */}

        {/* Consolidated Details */}
        {isConsolidated && (
          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">
              Consolidated Report Details
            </h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-blue-700 font-medium">Companies:</p>
                <ul className="list-disc list-inside text-blue-600">
                  {getEffectiveCompanies().map(c => (
                    <li key={c.id}>{c.name}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-blue-700 font-medium">Divisions:</p>
                <ul className="list-disc list-inside text-blue-600">
                  {getEffectiveDivisions().map(d => (
                    <li key={d.id}>{d.name}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
```

---

## Custom Filters

If your report needs additional filters, use the `additionalFilters` prop:

```tsx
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
  additionalFilters={
    <div className="grid grid-cols-3 gap-4">
      <div>
        <Label>Account Group</Label>
        <Select
          value={filters.accountGroup || ''}
          onValueChange={(value) => 
            updateFilters({ accountGroup: value })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="All Groups" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Groups</SelectItem>
            <SelectItem value="assets">Assets</SelectItem>
            <SelectItem value="liabilities">Liabilities</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div>
        <Label>Status</Label>
        <Select
          value={filters.status || ''}
          onValueChange={(value) => 
            updateFilters({ status: value })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="All" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  }
/>
```

---

## Testing Checklist

After migration, test these scenarios:

- [ ] Current company + current division (default)
- [ ] Selected 2-3 companies + all divisions
- [ ] All companies + selected divisions
- [ ] All companies + all divisions (full consolidation)
- [ ] Badge appears for consolidated views
- [ ] Scope text shows correct selection
- [ ] Print version shows consolidation info
- [ ] Loading state works during generation
- [ ] Date filters work correctly
- [ ] Custom filters (if any) work correctly

---

## Migration Priority

Suggested order for migrating reports:

### High Priority (Financial Reports)
1. ✅ Trial Balance (Done)
2. ✅ Profit & Loss (Done)
3. Balance Sheet
4. Cash Flow Statement
5. Fund Flow Statement

### Medium Priority (Ledger & Register)
6. Ledger Report
7. Day Book
8. Sales Register
9. Purchase Register
10. Outstanding Reports

### Lower Priority (Others)
11. Stock Reports
12. GST Reports
13. Analysis Reports
14. MIS Reports

---

## Notes

- The `useReportFilters` hook uses mock data by default
- Replace mock companies/divisions with real API data
- The hook automatically handles financial year dates
- All filter state is managed internally
- Use `getEffectiveCompanies()` and `getEffectiveDivisions()` to get actual selections

---

## Support Files

- Component: `/components/reports/ReportFilters.tsx`
- Hook: `/hooks/useReportFilters.ts`
- Examples: 
  - `/components/reports/TrialBalanceReportEnhanced.tsx`
  - `/components/reports/ProfitLossReportEnhanced.tsx`
- Full Guide: `/docs/CONSOLIDATED_REPORTING_GUIDE.md`
- Quick Ref: `/docs/CONSOLIDATED_REPORTING_QUICK_REFERENCE.md`

---

**Happy Migrating! 🚀**
