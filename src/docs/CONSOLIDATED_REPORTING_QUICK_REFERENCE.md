# Consolidated Reporting - Quick Reference

## 🚀 Quick Start

1. **Open any report** → Reports section
2. **Set company filter** → Current / Selected / All
3. **Set division filter** → Current / Selected / All  
4. **Set date range** → From/To dates
5. **Click "Generate Report"** → View consolidated data

---

## 📍 Access Points

| What | Where |
|------|-------|
| **Demo Page** | `/consolidated-report-demo` |
| **Sample Report** | Reports → Trial Balance |
| **All Financial Reports** | Reports menu → Any report |

---

## 🎯 Selection Modes

### Company Selection

| Mode | Description | Use When |
|------|-------------|----------|
| **Current** | Only current company | Regular reporting |
| **Selected** | Pick specific companies | Comparing entities |
| **All** | All companies (consolidated) | Group financials |

### Division Selection

| Mode | Description | Use When |
|------|-------------|----------|
| **Current** | Only current division | Division-specific work |
| **Selected** | Pick specific divisions | Regional analysis |
| **All** | All divisions (consolidated) | Complete org view |

---

## 💡 Common Scenarios

### Scenario 1: Group Consolidated Financials
```
Company: All Companies
Division: All Divisions
Date: Full financial year
→ Complete group financials
```

### Scenario 2: Regional Comparison
```
Company: All Companies
Division: Selected → North divisions
Date: Quarter
→ North region performance

Then change to:
Division: Selected → South divisions
→ South region performance
```

### Scenario 3: Subsidiary Analysis
```
Company: Selected → Pick 2-3 companies
Division: All Divisions
Date: Last 6 months
→ Compare specific subsidiaries
```

### Scenario 4: Division Performance
```
Company: All Companies
Division: Selected → Manufacturing divs
Date: Current month
→ Manufacturing performance
```

---

## 🔍 Visual Indicators

### Consolidated Badge
```
[Consolidated Report]  ← Blue badge = multi-company/division
```

### Scope Display
```
3 Companies - All Divisions  ← Clear scope description
```

### Selected Tags
```
[STL] [SGL] [SEI]  ← Company code badges
```

### Details Card (bottom of report)
```
┌──────────────────────────────────┐
│ Companies Included:              │
│ • SmartKhata Textiles            │
│ • SmartKhata Garments            │
│                                  │
│ Divisions Included:              │
│ • Mumbai Division                │
│ • Delhi Division                 │
└──────────────────────────────────┘
```

---

## ✅ Checklist for Report Generation

- [ ] Company filter set (Current/Selected/All)
- [ ] Division filter set (Current/Selected/All)
- [ ] From Date entered
- [ ] To Date entered
- [ ] At least 1 company selected
- [ ] At least 1 division selected
- [ ] Click "Generate Report"

---

## 🎨 Reports Supporting Consolidation

### Financial
✅ Trial Balance | ✅ P&L | ✅ Balance Sheet | ✅ Cash Flow | ✅ Fund Flow

### Ledger
✅ Ledger | ✅ Outstanding | ✅ Ageing | ✅ Group Summary

### Register
✅ Day Book | ✅ Sales | ✅ Purchase | ✅ Journal | ✅ Contra

### Statutory
✅ GST Reports | ✅ TDS Reports | ✅ Audit Trail

### Inventory
✅ Stock Summary | ✅ Movement | ✅ Ageing | ✅ Reorder

### Analysis
✅ Ratios | ✅ Budget Variance | ✅ Cost Centre | ✅ Cost Category

---

## 🛠️ For Developers

### Import Components
```tsx
import { ReportFilters } from '../components/reports/ReportFilters';
import { useReportFilters } from '../hooks/useReportFilters';
```

### Basic Usage
```tsx
const {
  filters,
  updateFilters,
  companies,
  divisions,
  currentCompany,
  currentDivision,
  isConsolidated,
  getEffectiveCompanies,
  getEffectiveDivisions,
} = useReportFilters();

return (
  <ReportFilters
    values={filters}
    onChange={updateFilters}
    onGenerate={handleGenerate}
    companies={companies}
    divisions={divisions}
    currentCompany={currentCompany}
    currentDivision={currentDivision}
  />
);
```

### Get Selected Entities
```tsx
const effectiveCompanies = getEffectiveCompanies();
const effectiveDivisions = getEffectiveDivisions();

// Use for API calls
const companyIds = effectiveCompanies.map(c => c.id);
const divisionIds = effectiveDivisions.map(d => d.id);
```

---

## 🚨 Common Issues

| Issue | Solution |
|-------|----------|
| No divisions showing | Select at least one company first |
| Badge not appearing | Need 2+ companies OR 2+ divisions |
| Button not working | Check all required filters are set |
| Data doesn't match | Verify backend handles filter params |

---

## 📦 File Locations

```
/components/reports/ReportFilters.tsx          ← Filter component
/hooks/useReportFilters.ts                     ← Filter hook
/components/reports/TrialBalanceReportEnhanced.tsx  ← Sample report
/components/ConsolidatedReportDemo.tsx         ← Demo page
/docs/CONSOLIDATED_REPORTING_GUIDE.md          ← Full guide
```

---

## 🎯 Key Benefits

✨ **Multi-entity reporting** → View group-wide data
✨ **Flexible selection** → Custom combinations
✨ **Clear indicators** → Know what you're viewing
✨ **Easy integration** → Use in any report
✨ **Print-friendly** → Professional output

---

## 📱 Quick Demo

Navigate to: `/consolidated-report-demo`

Or try: Reports → Trial Balance → Change filters → Generate

---

## 💪 Power User Tips

1. **Presets**: Remember common combinations for quick access
2. **Export**: Save consolidated reports before changing filters
3. **Compare**: Generate report, export, change filters, compare
4. **Print**: Use print view for board presentations
5. **Scope**: Always check scope description before sharing

---

## 🔗 Related Documentation

- Full Guide: `/docs/CONSOLIDATED_REPORTING_GUIDE.md`
- Demo: `/consolidated-report-demo`
- Code Examples: `TrialBalanceReportEnhanced.tsx`

---

**Last Updated:** November 29, 2025
