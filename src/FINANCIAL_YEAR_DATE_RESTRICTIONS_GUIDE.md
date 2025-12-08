# Financial Year Date Restrictions Guide

## Overview

All date fields in the ERP system are now automatically restricted to the financial year period of the currently selected company. This ensures data integrity and prevents users from entering dates outside the valid financial year range.

## Features

### 1. Automatic Date Range Restrictions

- **DatePicker Component**: All single date pickers automatically restrict to the financial year
- **DateRangePicker Component**: Date range pickers also enforce financial year boundaries
- **Visual Indicator**: Date pickers show the current financial year at the bottom
- **Smart Presets**: Date range presets are filtered to only show options within the financial year

### 2. Financial Year Configuration

Financial years are configured per company in the format `"YYYY-YY"` (e.g., `"2024-25"`):
- Runs from **April 1st** to **March 31st**
- Follows Indian accounting standards
- Configured in the Company Master

Example:
- `"2024-25"` → April 1, 2024 to March 31, 2025
- `"2023-24"` → April 1, 2023 to March 31, 2024

### 3. Components Affected

All date fields across the system are restricted:

**Transaction Modules:**
- Sales Invoices (invoice date, due date)
- Purchase Invoices (purchase date, bill date, due date)
- Vouchers (voucher date, reference date)
- Sales Orders, Purchase Orders
- Material Receipt Notes
- Delivery Challans
- Credit/Debit Notes
- Petty Cash entries
- Bank Reconciliation

**Reports:**
- All report date filters
- Date range selections
- Custom report date parameters

### 4. Overriding Restrictions

If you need to allow dates outside the financial year for specific use cases:

```tsx
// Disable financial year restriction
<DatePicker 
  restrictToFinancialYear={false}
  value={date}
  onChange={setDate}
/>

// Or provide custom min/max dates
<DatePicker 
  minDate={new Date(2020, 0, 1)}
  maxDate={new Date(2030, 11, 31)}
  value={date}
  onChange={setDate}
/>
```

## Technical Implementation

### Hook: `useFinancialYearDates`

```tsx
import { useFinancialYearDates } from '../hooks/useFinancialYearDates';

function MyComponent() {
  const financialYear = useFinancialYearDates();
  
  // Access financial year data
  console.log(financialYear.fromDate);        // Date object for start
  console.log(financialYear.toDate);          // Date object for end
  console.log(financialYear.financialYear);   // String like "2024-25"
  
  // Validate a date
  const isValid = financialYear.isWithinRange(someDate);
}
```

### Utility Functions

```tsx
import { 
  parseFinancialYear,
  formatFinancialYear,
  isWithinFinancialYear 
} from '../utils/dateUtils';

// Parse financial year string to date range
const range = parseFinancialYear("2024-25");
// Returns: { from: Date(2024-04-01), to: Date(2025-03-31) }

// Get financial year string from a date
const fyString = formatFinancialYear(new Date());
// Returns: "2024-25" (if current date is in that FY)

// Check if date is within a financial year
const isValid = isWithinFinancialYear(myDate, "2024-25");
```

### DatePicker Props

```tsx
interface DatePickerProps {
  date?: Date;
  onDateChange?: (date: Date | undefined) => void;
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  error?: string;
  
  // NEW: Financial year restriction (defaults to true)
  restrictToFinancialYear?: boolean;
  
  // NEW: Override with custom date range
  minDate?: Date;
  maxDate?: Date;
}
```

### DateRangePicker Props

```tsx
interface DateRangePickerProps {
  value?: DateRange;
  onChange: (range: DateRange | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  
  // NEW: Financial year restriction (defaults to true)
  restrictToFinancialYear?: boolean;
  
  // NEW: Override with custom date range
  minDate?: Date;
  maxDate?: Date;
}
```

## Usage Examples

### Basic Usage (Automatic Restriction)

```tsx
import { DatePicker } from '../components/ui/date-picker';

function InvoiceForm() {
  const [invoiceDate, setInvoiceDate] = useState(new Date());
  
  return (
    <DatePicker
      value={invoiceDate}
      onChange={setInvoiceDate}
      placeholder="Select invoice date"
    />
  );
  // Automatically restricted to financial year!
}
```

### With React Hook Form

```tsx
import { Controller } from 'react-hook-form';
import { DatePicker } from '../components/ui/date-picker';

function MyForm() {
  const { control } = useForm();
  
  return (
    <Controller
      name="invoiceDate"
      control={control}
      render={({ field }) => (
        <DatePicker
          value={field.value}
          onChange={field.onChange}
          // Financial year restriction is automatic
        />
      )}
    />
  );
}
```

### Date Range with Presets

```tsx
import { DateRangePicker } from '../components/ui/date-range-picker';

function ReportFilters() {
  const [dateRange, setDateRange] = useState(undefined);
  
  return (
    <DateRangePicker
      value={dateRange}
      onChange={setDateRange}
      placeholder="Select date range"
    />
  );
  // Presets are automatically filtered to financial year
  // "This FY" preset is added automatically
}
```

### Custom Date Range

```tsx
// For special cases like incorporation date in master data
<DatePicker
  restrictToFinancialYear={false}
  value={incorporationDate}
  onChange={setIncorporationDate}
  placeholder="Select incorporation date"
/>
```

## Benefits

1. **Data Integrity**: Prevents accidental entry of dates outside valid periods
2. **User Experience**: Clear visual feedback about allowed date ranges
3. **Compliance**: Ensures transactions are recorded in the correct financial year
4. **Consistency**: Uniform behavior across all modules
5. **Flexibility**: Easy to override for special cases

## User Experience

### Visual Indicators

- Disabled dates appear grayed out in the calendar
- Financial year is displayed at the bottom of the date picker
- Invalid dates cannot be selected

### Presets in Date Range Picker

Smart filtering of presets based on financial year:
- ✅ **Today** - Always shown (if within FY)
- ✅ **Yesterday** - Shown if within FY
- ✅ **Last 7 days** - Shown if within FY
- ✅ **Last 30 days** - Shown if within FY
- ✅ **This Month** - Shown if within FY
- ✅ **Last Month** - Shown if within FY
- ✅ **This FY** - NEW! Quick select entire financial year
- ❌ Presets outside FY are hidden

## Migration Notes

### For Existing Code

All existing `DatePicker` and `DateRangePicker` components will automatically get financial year restrictions with **no code changes required**. The default behavior is `restrictToFinancialYear={true}`.

### Master Data Forms

Some master data forms (like Company, Division, etc.) that use dates for historical information should explicitly set:

```tsx
<DatePicker
  restrictToFinancialYear={false}
  // ... other props
/>
```

Examples:
- Company incorporation date
- Division established date
- User join date (in some cases)
- Historical records

## Testing

To test the financial year restrictions:

1. Select a company with financial year "2024-25"
2. Try to select a date before April 1, 2024 → Should be disabled
3. Try to select a date after March 31, 2025 → Should be disabled
4. Dates within the range should work normally
5. Check the financial year indicator at bottom of date picker

## Future Enhancements

Potential future improvements:
- Multiple financial year support for multi-period comparative reports
- Warning when selecting dates near financial year boundaries
- Automatic financial year rollover functionality
- Cross-financial-year transaction linking

## Support

If you encounter any issues with date restrictions or need special date handling for a specific use case, please refer to the override options or contact the development team.

---

**Last Updated**: November 2024
**Version**: 1.0.0
