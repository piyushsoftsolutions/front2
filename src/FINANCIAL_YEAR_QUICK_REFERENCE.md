# Financial Year Date Restrictions - Quick Reference

## 🎯 TL;DR

**All DatePicker components now automatically restrict dates to the financial year period. No code changes needed for existing forms!**

---

## 📅 Default Behavior

```tsx
// This now restricts to financial year automatically:
<DatePicker 
  value={date} 
  onChange={setDate} 
/>
```

Financial Year range shown at bottom of picker: **"FY 2024-25"** (Apr 1, 2024 - Mar 31, 2025)

---

## 🔓 Disable Restrictions (When Needed)

```tsx
// For master data historical dates:
<DatePicker 
  restrictToFinancialYear={false}
  value={incorporationDate} 
  onChange={setIncorporationDate} 
/>
```

**Use cases for override:**
- Company incorporation date
- Division established date  
- Historical records
- System maintenance

---

## 📊 Date Range Picker

```tsx
<DateRangePicker
  value={dateRange}
  onChange={setDateRange}
  // Automatically restricted to FY!
  // Presets filtered intelligently
  // "This FY" preset added
/>
```

---

## 🔧 Hook Usage

```tsx
import { useFinancialYearDates } from '@/hooks';

function MyComponent() {
  const fy = useFinancialYearDates();
  
  console.log(fy.fromDate);       // Date: Apr 1, 2024
  console.log(fy.toDate);         // Date: Mar 31, 2025
  console.log(fy.financialYear);  // String: "2024-25"
  
  // Validate a date
  const isValid = fy.isWithinRange(myDate);
}
```

---

## 🛠️ Utility Functions

```tsx
import { 
  parseFinancialYear,
  formatFinancialYear,
  isWithinFinancialYear 
} from '@/utils/dateUtils';

// Parse FY string to dates
const { from, to } = parseFinancialYear("2024-25");

// Get FY string from date
const fy = formatFinancialYear(new Date()); // "2024-25"

// Validate date
const valid = isWithinFinancialYear(date, "2024-25");
```

---

## 📝 React Hook Form Integration

```tsx
<Controller
  name="invoiceDate"
  control={control}
  rules={{ required: 'Date is required' }}
  render={({ field }) => (
    <DatePicker
      value={field.value}
      onChange={field.onChange}
      error={errors.invoiceDate?.message}
      // FY restriction automatic!
    />
  )}
/>
```

---

## ⚠️ Common Mistakes

### ❌ Don't Do This:
```tsx
// Don't override for transaction dates
<DatePicker 
  restrictToFinancialYear={false}  // ❌ Bad!
  value={invoiceDate} 
/>
```

### ✅ Do This Instead:
```tsx
// Let it restrict automatically
<DatePicker 
  value={invoiceDate}  // ✅ Good!
/>
```

---

## 🎨 Props Reference

### DatePicker Props
```typescript
interface DatePickerProps {
  // Standard props
  date?: Date;
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  onDateChange?: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  error?: string;
  
  // NEW: FY restriction
  restrictToFinancialYear?: boolean;  // default: true
  minDate?: Date;  // override min
  maxDate?: Date;  // override max
}
```

### DateRangePicker Props
```typescript
interface DateRangePickerProps {
  // Standard props
  value?: DateRange;
  onChange: (range: DateRange | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  
  // NEW: FY restriction
  restrictToFinancialYear?: boolean;  // default: true
  minDate?: Date;  // override min
  maxDate?: Date;  // override max
}
```

---

## 🔍 Visual Indicators

When date picker is open:
- ❌ Disabled dates are grayed out
- ✅ Valid dates are selectable
- 💡 Bottom shows: "Financial Year: 2024-25"

---

## 🧪 Testing

```typescript
// Test FY restrictions
describe('Date Picker FY Restrictions', () => {
  it('should disable dates outside FY', () => {
    // Render with FY 2024-25
    const { getByRole } = render(<DatePicker />);
    
    // Try to select Mar 31, 2024 (before FY start)
    // Should be disabled
    
    // Try to select Apr 1, 2025 (after FY end)
    // Should be disabled
    
    // Try to select Apr 15, 2024 (within FY)
    // Should work
  });
});
```

---

## 📖 Related Docs

- **Full Guide**: `/FINANCIAL_YEAR_DATE_RESTRICTIONS_GUIDE.md`
- **Implementation Summary**: `/FINANCIAL_YEAR_RESTRICTIONS_IMPLEMENTATION_SUMMARY.md`
- **Date Utils**: `/utils/dateUtils.ts`
- **Hook**: `/hooks/useFinancialYearDates.ts`

---

## 🆘 Need Help?

| Scenario | Solution |
|----------|----------|
| Date picker not restricting | Check if company is selected in Redux |
| Need older dates | Set `restrictToFinancialYear={false}` |
| Custom date range | Use `minDate` and `maxDate` props |
| FY not updating | Check company selection and FY config |
| Report dates | Consider migrating from HTML input to DatePicker |

---

## 📦 What Changed?

### Before
```tsx
// No restrictions
<DatePicker value={date} onChange={setDate} />
```

### After  
```tsx
// Automatically restricted to FY
<DatePicker value={date} onChange={setDate} />
```

**Result**: Same API, better validation! 🎉

---

**Version**: 1.0.0  
**Last Updated**: November 20, 2024
