# Consolidated Reporting System - Complete Guide

## Overview

SmartKhata now supports comprehensive consolidated reporting across multiple companies and divisions. This powerful feature enables you to generate financial and operational reports that span your entire business group or specific combinations of entities.

---

## Quick Access

### Demo Page
**URL:** `/consolidated-report-demo`

Navigate to `http://localhost:5173/consolidated-report-demo` to see the feature in action with examples and visual guides.

### Sample Enhanced Report
The Trial Balance report has been updated with the new filtering system. Access it through:
- Reports → Trial Balance
- Or use the demo button on the consolidated reporting demo page

---

## Key Features

### 1. **Multi-Company Selection**

#### Three Selection Modes:

**a) Current Company** (Default)
- Shows data only from the currently selected company
- Best for: Regular day-to-day reporting

**b) Selected Companies** (Custom)
- Choose specific companies from a list
- Multi-select with checkboxes
- Best for: Comparing specific entities, regional analysis

**c) All Companies** (Consolidated)
- Automatically includes all companies in your group
- One-click consolidated view
- Best for: Group financial statements, statutory reporting

#### Visual Indicators:
```
┌─────────────────────────────────────┐
│ Company: [▼ Current]                │  ← Mode selector
│                                     │
│ If "Selected" mode:                 │
│ [Select Companies ▼]                │  ← Multi-select popover
│ ┌─────────────────────────────────┐ │
│ │ ☑ SmartKhata Textiles (STL)    │ │
│ │ ☑ SmartKhata Garments (SGL)    │ │
│ │ ☐ SmartKhata Exports (SEI)     │ │
│ │ ☐ SmartKhata Retail (SRS)      │ │
│ └─────────────────────────────────┘ │
│                                     │
│ Selected: [STL] [SGL]               │  ← Badge display
└─────────────────────────────────────┘

If "All Companies":
┌─────────────────────────────────────┐
│ [Consolidated - All Companies]      │  ← Blue badge
└─────────────────────────────────────┘
```

### 2. **Multi-Division Selection**

#### Three Selection Modes:

**a) Current Division** (Default)
- Shows data only from the currently active division
- Best for: Division-specific analysis

**b) Selected Divisions** (Custom)
- Choose specific divisions
- Filtered by selected companies
- Best for: Regional comparisons, department analysis

**c) All Divisions** (Consolidated)
- Includes all divisions within selected companies
- Best for: Complete organizational view

#### Smart Filtering:
- Divisions list automatically filters based on company selection
- If you select 2 companies, only divisions from those companies are shown
- Clear visual grouping by company in division selector

### 3. **Date Range Filters**

Every report includes:
- **From Date**: Start of reporting period
- **To Date**: End of reporting period
- Optional: **Financial Year** selector (for supported reports)

Date filters apply across all selected companies and divisions.

---

## How to Use

### Step-by-Step Guide

#### 1. **Open Any Report**
   - Navigate to Reports section
   - Select desired report type (Trial Balance, P&L, etc.)

#### 2. **Configure Company Filter**
   
   **Option A: Use Current Company**
   - Leave default selection "Current"
   - Report will show only current company data
   
   **Option B: Select Specific Companies**
   - Click Company dropdown
   - Select "Selected" from mode dropdown
   - Click "Select Companies" button
   - Check the companies you want to include
   - Click outside popover to close
   - See selected companies as badges below
   
   **Option C: Consolidated All Companies**
   - Click Company dropdown
   - Select "All" from mode dropdown
   - Blue "Consolidated" badge appears
   - All companies automatically included

#### 3. **Configure Division Filter**
   
   Similar process as company selection:
   - Choose mode: Current / Selected / All
   - If "Selected", pick specific divisions from popover
   - Note: Only divisions from selected companies are shown

#### 4. **Set Date Range**
   - Enter From Date
   - Enter To Date
   - (Optional) Select Financial Year if available

#### 5. **Generate Report**
   - Click "Generate Report" button
   - Wait for data to load
   - Review consolidated results

---

## Report Display

### Header Indicators

When viewing a consolidated report, you'll see:

```
┌────────────────────────────────────────────────────────┐
│  ← Trial Balance  [Consolidated Report]                │
│     3 Companies - All Divisions                        │
└────────────────────────────────────────────────────────┘
     ↑                ↑                ↑
     Report name     Badge            Scope description
```

### Consolidated Details Card

At the bottom of consolidated reports:

```
┌─────────────────────────────────────────────────────────┐
│  📊 Consolidated Report Details                         │
├─────────────────────────────────────────────────────────┤
│  Companies Included:        Divisions Included:         │
│  • SmartKhata Textiles      • Mumbai Division           │
│  • SmartKhata Garments      • Delhi Division            │
│  • SmartKhata Exports       • Bangalore Division        │
│                             • Chennai Division          │
│                             • Export Division - US      │
│                             • Export Division - EU      │
└─────────────────────────────────────────────────────────┘
```

### Print Version

When printing consolidated reports:
- Company name section shows "CONSOLIDATED REPORT"
- Scope details included in header
- List of companies and divisions included
- Clear indication this is a consolidated view

---

## Use Cases & Examples

### 1. **Group Consolidated Financials**

**Scenario:** Prepare consolidated financial statements for entire business group

**Configuration:**
- Company: All Companies
- Division: All Divisions
- Date Range: Financial year

**Result:** Complete consolidated trial balance/P&L/balance sheet for the group

---

### 2. **Regional Performance Analysis**

**Scenario:** Compare North vs South region performance

**Configuration:**
- Company: All Companies (or selected)
- Division: Selected → Pick all "North" divisions
- Date Range: Current quarter

**Generate First Report:**
- Save/export results

**Then Change Filter:**
- Division: Selected → Pick all "South" divisions
- Generate again
- Compare both reports

---

### 3. **Subsidiary Comparison**

**Scenario:** Compare 2-3 specific subsidiaries

**Configuration:**
- Company: Selected → Pick 2-3 companies
- Division: All Divisions (within selected companies)
- Date Range: Last 6 months

**Result:** Consolidated view of selected subsidiaries only

---

### 4. **Division Performance Review**

**Scenario:** Analyze specific division across all companies

**Configuration:**
- Company: All Companies
- Division: Selected → Pick all "Manufacturing" divisions
- Date Range: Current month

**Result:** Consolidated view of manufacturing performance across group

---

### 5. **Audit & Compliance**

**Scenario:** Generate statutory audit reports

**Configuration:**
- Company: All Companies (or specific legal entity)
- Division: All Divisions
- Date Range: Financial year

**Result:** Complete audit-ready consolidated statements

---

## Available Reports

All these reports now support consolidated filtering:

### Financial Reports
- ✅ Trial Balance
- ✅ Profit & Loss Statement
- ✅ Balance Sheet
- ✅ Cash Flow Statement
- ✅ Fund Flow Statement
- ✅ Receipts & Payments

### Ledger Reports
- ✅ Ledger Report
- ✅ Group Summary
- ✅ Outstanding Reports
- ✅ Ageing Analysis

### Register Reports
- ✅ Day Book
- ✅ Sales Register
- ✅ Purchase Register
- ✅ Journal Register
- ✅ Contra Register

### Statutory Reports
- ✅ GST Reports
- ✅ TDS Reports
- ✅ Audit Trail

### Inventory Reports
- ✅ Stock Summary
- ✅ Stock Movement
- ✅ Stock Ageing
- ✅ Reorder Status
- ✅ Godown Summary

### Analysis Reports
- ✅ Ratio Analysis
- ✅ Budget Variance
- ✅ Cost Centre Report
- ✅ Cost Category Report

---

## Technical Implementation

### For Developers

#### 1. **Using the ReportFilters Component**

```tsx
import { ReportFilters } from '../components/reports/ReportFilters';
import { useReportFilters } from '../hooks/useReportFilters';

function MyReport() {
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

  const handleGenerate = () => {
    const effectiveCompanies = getEffectiveCompanies();
    const effectiveDivisions = getEffectiveDivisions();
    
    // Use these to fetch data from backend
    fetchReportData({
      companyIds: effectiveCompanies.map(c => c.id),
      divisionIds: effectiveDivisions.map(d => d.id),
      fromDate: filters.fromDate,
      toDate: filters.toDate,
    });
  };

  return (
    <div>
      <ReportFilters
        values={filters}
        onChange={updateFilters}
        onGenerate={handleGenerate}
        companies={companies}
        divisions={divisions}
        currentCompany={currentCompany}
        currentDivision={currentDivision}
        showCompanySelection={true}
        showDivisionSelection={true}
        showDateRange={true}
      />
      
      {/* Report content */}
    </div>
  );
}
```

#### 2. **Filter Values Structure**

```typescript
interface ReportFilterValues {
  // Company selection
  companyMode: 'current' | 'selected' | 'all';
  selectedCompanyIds: string[];
  
  // Division selection
  divisionMode: 'current' | 'selected' | 'all';
  selectedDivisionIds: string[];
  
  // Date range
  fromDate: string; // ISO date string
  toDate: string;
  
  // Optional: Financial year
  financialYear?: string;
  
  // Extensible for custom filters
  [key: string]: any;
}
```

#### 3. **Backend API Integration**

When generating reports, send filter data to backend:

```typescript
const generateReport = async () => {
  const companies = getEffectiveCompanies();
  const divisions = getEffectiveDivisions();
  
  const response = await fetch('/api/reports/trial-balance', {
    method: 'POST',
    body: JSON.stringify({
      companyIds: companies.map(c => c.id),
      divisionIds: divisions.map(d => d.id),
      fromDate: filters.fromDate,
      toDate: filters.toDate,
      consolidated: isConsolidated,
    }),
  });
  
  const data = await response.json();
  // Process and display data
};
```

#### 4. **Adding Custom Filters**

You can add report-specific filters:

```tsx
<ReportFilters
  values={filters}
  onChange={updateFilters}
  onGenerate={handleGenerate}
  // ... other props
  additionalFilters={
    <div className="grid grid-cols-2 gap-4">
      <div>
        <Label>Account Group</Label>
        <Select
          value={filters.accountGroup}
          onValueChange={(value) => 
            updateFilters({ accountGroup: value })
          }
        >
          <SelectItem value="all">All Groups</SelectItem>
          <SelectItem value="assets">Assets</SelectItem>
          <SelectItem value="liabilities">Liabilities</SelectItem>
        </Select>
      </div>
      
      {/* More custom filters */}
    </div>
  }
/>
```

---

## Best Practices

### 1. **Performance Considerations**
- Consolidated reports with "All Companies" + "All Divisions" may take longer to generate
- Consider adding loading indicators
- Implement pagination for large datasets
- Cache report results when possible

### 2. **Data Consistency**
- Ensure all selected companies use same chart of accounts for meaningful consolidation
- Verify inter-company transactions are properly handled
- Check currency conversions for multi-currency scenarios

### 3. **Security & Permissions**
- Implement role-based access control
- Not all users should see all companies
- Filter company/division lists based on user permissions
- Log access to consolidated reports for audit trail

### 4. **User Experience**
- Provide clear visual indicators of consolidation
- Show scope in report headers and printouts
- Include company/division breakdown in consolidated reports
- Allow easy switching between consolidated and individual views

### 5. **Export & Sharing**
- Include filter selections in exported files
- Add metadata about consolidation scope
- Support Excel export with separate sheets per company
- PDF exports should clearly show consolidated nature

---

## Troubleshooting

### Issue: "No divisions showing in division selector"

**Cause:** No companies selected or current company has no divisions

**Solution:** 
1. First select at least one company
2. Ensure selected companies have divisions defined
3. Check division filter is not set to restrictive mode

---

### Issue: "Consolidated badge not appearing"

**Cause:** Only one company/division selected

**Solution:** 
- Badge only appears when 2+ companies OR 2+ divisions selected
- Or when "All Companies" or "All Divisions" mode is active

---

### Issue: "Generate button not working"

**Cause:** Required filters not set

**Solution:**
1. Ensure date range is set (if date range is shown)
2. Ensure at least one company is selected
3. Ensure at least one division is selected
4. Check browser console for errors

---

### Issue: "Report data doesn't match filter selection"

**Cause:** Backend not properly handling filter parameters

**Solution:**
1. Check network tab to verify correct parameters sent
2. Verify backend API correctly processes company/division IDs
3. Check data aggregation logic in backend

---

## Future Enhancements

Planned features:
- [ ] Save filter presets (e.g., "North Region", "Export Entities")
- [ ] Comparison view (side-by-side companies)
- [ ] Drill-down from consolidated to individual entities
- [ ] Export to Excel with multiple sheets per entity
- [ ] Scheduled consolidated reports via email
- [ ] Inter-company elimination options
- [ ] Currency conversion for multi-currency groups
- [ ] Variance analysis between entities

---

## File Locations

| Component | Path |
|-----------|------|
| ReportFilters Component | `/components/reports/ReportFilters.tsx` |
| useReportFilters Hook | `/hooks/useReportFilters.tsx` |
| Enhanced Trial Balance | `/components/reports/TrialBalanceReportEnhanced.tsx` |
| Demo Page | `/components/ConsolidatedReportDemo.tsx` |
| Route | `/consolidated-report-demo` |

---

## Support

For questions or issues:
1. Check this documentation
2. Visit the demo page for visual examples
3. Review code examples in `TrialBalanceReportEnhanced.tsx`
4. Check browser console for error messages

---

## Summary

The consolidated reporting system provides:
✅ Multi-company selection (current/selected/all)
✅ Multi-division selection (current/selected/all)
✅ Flexible date range filtering
✅ Clear visual indicators
✅ Reusable components
✅ Easy integration with existing reports
✅ Print-friendly output
✅ Detailed scope information

This powerful feature enables comprehensive business analysis across your entire organization!
