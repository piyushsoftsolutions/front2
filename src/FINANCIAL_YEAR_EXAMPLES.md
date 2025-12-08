# Financial Year Date Restrictions - Code Examples

## Example 1: Invoice Form (Already Works!)

```tsx
import { useForm, Controller } from 'react-hook-form';
import { DatePicker } from '@/components/ui/date-picker';

function InvoiceForm() {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      invoiceDate: new Date(),
      dueDate: new Date(),
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Invoice Date - Automatically restricted to FY */}
      <div className="space-y-2">
        <Label>Invoice Date *</Label>
        <Controller
          name="invoiceDate"
          control={control}
          rules={{ required: 'Invoice date is required' }}
          render={({ field, fieldState }) => (
            <DatePicker
              value={field.value}
              onChange={field.onChange}
              error={fieldState.error?.message}
              placeholder="Select invoice date"
            />
          )}
        />
      </div>

      {/* Due Date - Also restricted */}
      <div className="space-y-2">
        <Label>Due Date</Label>
        <Controller
          name="dueDate"
          control={control}
          render={({ field }) => (
            <DatePicker
              value={field.value}
              onChange={field.onChange}
              placeholder="Select due date"
            />
          )}
        />
      </div>
    </form>
  );
}
```

---

## Example 2: Report with Date Range

```tsx
import { useState } from 'react';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { DateRange } from 'react-day-picker';
import { format } from 'date-fns';

function SalesReport() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>();

  const generateReport = () => {
    if (!dateRange?.from || !dateRange?.to) {
      toast.error('Please select a date range');
      return;
    }

    const fromDate = format(dateRange.from, 'yyyy-MM-dd');
    const toDate = format(dateRange.to, 'yyyy-MM-dd');

    // Fetch report data
    fetchReportData(fromDate, toDate);
  };

  return (
    <Card className="p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Date Range - Automatically restricted to FY */}
        <div className="space-y-2">
          <Label>Date Range</Label>
          <DateRangePicker
            value={dateRange}
            onChange={setDateRange}
            placeholder="Select date range"
          />
        </div>

        <div className="flex items-end">
          <Button 
            onClick={generateReport}
            className="w-full saffron-gradient"
          >
            <Calendar className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>
    </Card>
  );
}
```

---

## Example 3: Company Master Form (Override Needed)

```tsx
import { DatePicker } from '@/components/ui/date-picker';

function CompanyForm() {
  const [incorporationDate, setIncorporationDate] = useState<Date | undefined>();

  return (
    <div className="space-y-2">
      <Label>Incorporation Date</Label>
      {/* Override FY restriction for historical dates */}
      <DatePicker
        restrictToFinancialYear={false}
        value={incorporationDate}
        onChange={setIncorporationDate}
        placeholder="Select incorporation date"
      />
      <p className="text-xs text-muted-foreground">
        Can be any historical date
      </p>
    </div>
  );
}
```

---

## Example 4: Custom Date Range with Validation

```tsx
import { DatePicker } from '@/components/ui/date-picker';
import { useFinancialYearDates } from '@/hooks';

function CustomDateRangeForm() {
  const [fromDate, setFromDate] = useState<Date | undefined>();
  const [toDate, setToDate] = useState<Date | undefined>();
  const financialYear = useFinancialYearDates();

  const handleFromDateChange = (date: Date | undefined) => {
    setFromDate(date);
    // Reset toDate if it's before new fromDate
    if (date && toDate && toDate < date) {
      setToDate(undefined);
    }
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      {/* From Date */}
      <div className="space-y-2">
        <Label>From Date</Label>
        <DatePicker
          value={fromDate}
          onChange={handleFromDateChange}
          placeholder="Select from date"
        />
      </div>

      {/* To Date - Restricted to be after From Date */}
      <div className="space-y-2">
        <Label>To Date</Label>
        <DatePicker
          value={toDate}
          onChange={setToDate}
          minDate={fromDate || financialYear.fromDate}
          maxDate={financialYear.toDate}
          placeholder="Select to date"
          disabled={!fromDate}
        />
      </div>
    </div>
  );
}
```

---

## Example 5: Conditional FY Restriction Based on User Role

```tsx
import { DatePicker } from '@/components/ui/date-picker';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/store';

function VoucherForm() {
  const [voucherDate, setVoucherDate] = useState(new Date());
  const user = useSelector((state: RootState) => state.auth.user);
  
  // Admins can override FY restrictions
  const canOverrideFY = user?.role === 'Admin' || user?.role === 'Super Admin';

  return (
    <div className="space-y-2">
      <Label>Voucher Date</Label>
      <DatePicker
        restrictToFinancialYear={!canOverrideFY}
        value={voucherDate}
        onChange={setVoucherDate}
        placeholder="Select voucher date"
      />
      {canOverrideFY && (
        <p className="text-xs text-muted-foreground">
          ⚠️ Admin privilege: Can select dates outside FY
        </p>
      )}
    </div>
  );
}
```

---

## Example 6: Using FY Hook for Custom Validation

```tsx
import { useFinancialYearDates } from '@/hooks';
import { DatePicker } from '@/components/ui/date-picker';
import { toast } from 'sonner';

function PurchaseForm() {
  const [purchaseDate, setPurchaseDate] = useState(new Date());
  const [billDate, setBillDate] = useState<Date | undefined>();
  const fy = useFinancialYearDates();

  const handleSubmit = () => {
    // Custom validation
    if (!fy.isWithinRange(purchaseDate)) {
      toast.error(`Purchase date must be within FY ${fy.financialYear}`);
      return;
    }

    if (billDate && !fy.isWithinRange(billDate)) {
      toast.error(`Bill date must be within FY ${fy.financialYear}`);
      return;
    }

    // Process form...
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Purchase Date</Label>
          <DatePicker
            value={purchaseDate}
            onChange={setPurchaseDate}
          />
        </div>

        <div className="space-y-2">
          <Label>Bill Date (Optional)</Label>
          <DatePicker
            value={billDate}
            onChange={setBillDate}
          />
        </div>
      </div>
    </form>
  );
}
```

---

## Example 7: Report Migration (Before/After)

### Before (HTML Input):
```tsx
function OldReport() {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  return (
    <div className="grid grid-cols-3 gap-4">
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
        <Button onClick={generateReport}>
          <Calendar className="h-4 w-4 mr-2" />
          Generate
        </Button>
      </div>
    </div>
  );
}
```

### After (DatePicker - Recommended):
```tsx
import { DatePicker } from '@/components/ui/date-picker';
import { format } from 'date-fns';

function NewReport() {
  const [fromDate, setFromDate] = useState<Date | undefined>();
  const [toDate, setToDate] = useState<Date | undefined>();

  const generateReport = () => {
    if (!fromDate || !toDate) return;
    
    // Convert to string format for API
    const from = format(fromDate, 'yyyy-MM-dd');
    const to = format(toDate, 'yyyy-MM-dd');
    
    fetchReportData(from, to);
  };

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="space-y-2">
        <Label>From Date</Label>
        <DatePicker
          value={fromDate}
          onChange={setFromDate}
          placeholder="Select from date"
        />
      </div>
      <div className="space-y-2">
        <Label>To Date</Label>
        <DatePicker
          value={toDate}
          onChange={setToDate}
          minDate={fromDate}
          placeholder="Select to date"
        />
      </div>
      <div className="flex items-end">
        <Button onClick={generateReport}>
          <Calendar className="h-4 w-4 mr-2" />
          Generate
        </Button>
      </div>
    </div>
  );
}
```

---

## Example 8: Working with Multiple Companies

```tsx
import { useSelector } from 'react-redux';
import { useFinancialYearDates } from '@/hooks';
import { DatePicker } from '@/components/ui/date-picker';
import { RootState } from '@/app/store';

function MultiCompanyAwareForm() {
  const [date, setDate] = useState(new Date());
  const company = useSelector((state: RootState) => state.auth.company);
  const fy = useFinancialYearDates();

  return (
    <div className="space-y-4">
      {/* Company info */}
      <div className="p-3 bg-muted rounded-md">
        <p className="text-sm">
          <strong>Company:</strong> {company?.name}
        </p>
        <p className="text-sm">
          <strong>Financial Year:</strong> {fy.financialYear}
        </p>
        <p className="text-sm text-muted-foreground">
          Dates: {format(fy.fromDate, 'dd MMM yyyy')} to {format(fy.toDate, 'dd MMM yyyy')}
        </p>
      </div>

      {/* Date picker - automatically uses company's FY */}
      <div className="space-y-2">
        <Label>Transaction Date</Label>
        <DatePicker
          value={date}
          onChange={setDate}
        />
      </div>
    </div>
  );
}
```

---

## Example 9: Custom Date Restriction Logic

```tsx
import { DatePicker } from '@/components/ui/date-picker';
import { useFinancialYearDates } from '@/hooks';
import { subMonths } from 'date-fns';

function RestrictedDateForm() {
  const [date, setDate] = useState<Date | undefined>();
  const fy = useFinancialYearDates();
  
  // Custom rule: Only allow last 3 months within FY
  const threeMonthsAgo = subMonths(new Date(), 3);
  const effectiveMinDate = threeMonthsAgo > fy.fromDate 
    ? threeMonthsAgo 
    : fy.fromDate;

  return (
    <div className="space-y-2">
      <Label>Recent Transaction Date</Label>
      <DatePicker
        value={date}
        onChange={setDate}
        minDate={effectiveMinDate}
        maxDate={fy.toDate}
        placeholder="Last 3 months only"
      />
      <p className="text-xs text-muted-foreground">
        Only dates from last 3 months within FY allowed
      </p>
    </div>
  );
}
```

---

## Example 10: Display FY Info in Header

```tsx
import { useFinancialYearDates } from '@/hooks';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/store';
import { format } from 'date-fns';

function AppHeader() {
  const company = useSelector((state: RootState) => state.auth.company);
  const fy = useFinancialYearDates();

  return (
    <header className="bg-card border-b px-6 py-3">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">{company?.name}</h1>
          <p className="text-sm text-muted-foreground">
            FY {fy.financialYear} 
            ({format(fy.fromDate, 'dd MMM yyyy')} - {format(fy.toDate, 'dd MMM yyyy')})
          </p>
        </div>
        {/* Other header content */}
      </div>
    </header>
  );
}
```

---

## Common Patterns Summary

### ✅ DO:
- Use DatePicker for all transaction dates
- Let FY restrictions apply automatically
- Override only for historical master data
- Use DateRangePicker for reports
- Validate dates in submit handlers

### ❌ DON'T:
- Override FY restrictions for transaction dates
- Use HTML input type="date" for new forms
- Forget to handle undefined dates
- Mix Date objects and strings inconsistently
- Disable FY restrictions without good reason

---

## Troubleshooting

### Date Picker Shows Wrong FY
**Cause**: Company not selected or wrong company
**Solution**: Check Redux state, ensure company is loaded

### Dates Not Restricting
**Cause**: `restrictToFinancialYear={false}` is set
**Solution**: Remove the prop or set to `true`

### Can't Select Today's Date
**Cause**: Today is outside current FY
**Solution**: Check company's financial year configuration

### TypeScript Errors
**Cause**: Mixing Date and string types
**Solution**: Use Date objects consistently, convert with `format()` for API

---

**Last Updated**: November 20, 2024
