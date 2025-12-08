# 📅 Date Picker Standardization Guide

## ✅ UNIFIED DATE PICKER COMPONENT

All modules now use the **standardized DatePicker component** from `/components/ui/date-picker.tsx` which includes:

✅ **Calendar popup UI** - Professional, clickable calendar interface  
✅ **Financial year lock** - Restricts dates to current financial year by default  
✅ **Date format display** - Shows dates as "dd MMM yyyy" (e.g., "15 Jan 2024")  
✅ **Validation** - Built-in date validation and error handling  
✅ **Accessibility** - Keyboard navigation and screen reader support  
✅ **Consistent styling** - Matches your Indian accounting design theme

---

## 🎯 Features of the Unified DatePicker

### 1. **Financial Year Restriction (Default ON)**
```tsx
<DatePicker
  date={field.value}
  onDateChange={field.onChange}
  restrictToFinancialYear={true} // ✅ Default: restricts to FY dates
/>
```

**What it does:**
- Automatically gets current financial year from Redux store
- Disables dates outside the financial year range
- Shows financial year info at bottom of calendar popup
- Prevents users from selecting invalid dates

### 2. **Custom Date Range (Override FY Lock)**
```tsx
<DatePicker
  date={field.value}
  onDateChange={field.onChange}
  restrictToFinancialYear={false} // Disable FY lock
  minDate={new Date('2020-01-01')} // Custom min date
  maxDate={new Date('2025-12-31')} // Custom max date
/>
```

### 3. **Flexible Prop Names**
Supports both naming conventions for compatibility:
```tsx
// Option 1: date + onDateChange
<DatePicker
  date={field.value}
  onDateChange={field.onChange}
/>

// Option 2: value + onChange
<DatePicker
  value={field.value}
  onChange={field.onChange}
/>
```

### 4. **Error Display**
```tsx
<DatePicker
  date={field.value}
  onDateChange={field.onChange}
  error={errors.orderDate?.message} // Shows error below picker
/>
```

### 5. **Customization**
```tsx
<DatePicker
  date={field.value}
  onDateChange={field.onChange}
  placeholder="Pick delivery date" // Custom placeholder
  disabled={isSubmitting} // Disable during form submission
  className="w-full" // Custom styling
/>
```

---

## 📝 Standard Implementation Pattern

### ✅ **CORRECT: Using DatePicker with React Hook Form**

```tsx
import { DatePicker } from '../../../components/ui/date-picker';
import { Controller } from 'react-hook-form@7.55.0';

// In your form component:
<div>
  <Label htmlFor="orderDate">Order Date *</Label>
  <Controller
    name="orderDate"
    control={control}
    rules={{ required: 'Order date is required' }}
    render={({ field }) => (
      <DatePicker
        date={field.value}
        onDateChange={field.onChange}
        placeholder="Select order date"
        error={errors.orderDate?.message}
      />
    )}
  />
  {errors.orderDate && (
    <p className="text-sm text-red-600 mt-1">{errors.orderDate.message}</p>
  )}
</div>
```

### ❌ **INCORRECT: Using Old HTML5 Date Input**

```tsx
// DON'T USE THIS ANYMORE!
<Input
  type="date"
  {...field}
  value={field.value ? new Date(field.value).toISOString().split('T')[0] : ''}
  onChange={(e) => field.onChange(new Date(e.target.value))}
/>
```

**Why not?**
- ❌ No financial year lock
- ❌ Inconsistent UI across browsers
- ❌ No calendar popup
- ❌ Poor mobile experience
- ❌ Ugly native date picker
- ❌ Manual date format conversion required

---

## 🔧 Migration Guide

### Step 1: Add Import
```tsx
import { DatePicker } from '../../../components/ui/date-picker';
```

### Step 2: Replace Input with DatePicker
**Before:**
```tsx
<Controller
  name="orderDate"
  control={control}
  render={({ field }) => (
    <Input
      type="date"
      {...field}
      value={field.value ? new Date(field.value).toISOString().split('T')[0] : ''}
      onChange={(e) => field.onChange(new Date(e.target.value))}
    />
  )}
/>
```

**After:**
```tsx
<Controller
  name="orderDate"
  control={control}
  render={({ field }) => (
    <DatePicker
      date={field.value}
      onDateChange={field.onChange}
    />
  )}
/>
```

### Step 3: Add Error Display (Optional)
```tsx
<DatePicker
  date={field.value}
  onDateChange={field.onChange}
  error={errors.orderDate?.message}
/>
```

---

## 📋 Modules Migration Status

### ✅ **Completed Modules**
1. ✅ **Vouchers** - `/features/vouchers/components/VoucherForm.tsx`
2. ✅ **Purchase Orders** - `/features/purchase-orders/components/PurchaseOrderFormEnhanced.tsx`
3. ✅ **Invoices** - Uses DatePicker
4. ✅ **Debit/Credit Notes** - Uses DatePicker
5. ✅ **Expenses** - Uses DatePicker

### 🔄 **Pending Modules** (Need Migration)

#### Purchase & Procurement
- [ ] **Purchase Returns** - `/features/purchase-returns/components/PurchaseReturnEntry.tsx`
- [ ] **Purchases** - Already uses DatePicker ✅
- [ ] **Material Receipt** - Check if uses old date input

#### Sales & Distribution
- [ ] **Outward Challan** - `/features/outward-challan/components/OutwardChallanEntry.tsx`
- [ ] **Sales Returns** - Check date inputs

#### Mobile Components
- [ ] **Mobile Invoice Form** - `/components/mobile/MobileInvoiceForm.tsx` (lines 349, 361)
- [ ] **Mobile Petty Cash** - `/components/mobile/MobilePettyCashForm.tsx` (line 113)
- [ ] **Mobile Voucher** - `/components/mobile/MobileVoucherForm.tsx` (line 150)

#### Reports (30+ instances!)
- [ ] **Ageing Analysis** - `/components/reports/AgeingAnalysisReport.tsx`
- [ ] **Audit Trail** - `/components/reports/AuditTrailReport.tsx`
- [ ] **Balance Sheet** - `/components/reports/BalanceSheetReport.tsx`
- [ ] **Bank Reconciliation** - `/components/reports/BankReconciliationReport.tsx`
- [ ] **Batch Wise** - `/components/reports/BatchWiseReport.tsx`
- [ ] **Budget Variance** - `/components/reports/BudgetVarianceReport.tsx`
- [ ] **Cash Bank Book** - `/components/reports/CashBankBookReport.tsx`
- [ ] **Cash Flow** - `/components/reports/CashFlowReport.tsx`
- [ ] **Cheque Register** - `/components/reports/ChequeRegisterReport.tsx`
- [ ] **Contra Register** - `/components/reports/ContraRegisterReport.tsx`
- [ ] **Cost Centre** - `/components/reports/CostCentreReport.tsx`
- [ ] **Day Book** - `/components/reports/DayBookReport.tsx`
- [ ] **Fund Flow** - `/components/reports/FundFlowReport.tsx`
- [ ] **Godown Summary** - `/components/reports/GodownSummaryReport.tsx`
- [ ] **Group Summary** - `/components/reports/GroupSummaryReport.tsx`
- [ ] And 20+ more report components...

#### Master Data
- [ ] **Numbering Series** - `/components/NumberingSeriesEnhanced.tsx` (line 585)

---

## 🎨 Visual Comparison

### Old HTML5 Date Input
```
┌─────────────────────────────┐
│ 📅 15/01/2024       ▼      │  ← Browser native, inconsistent
└─────────────────────────────┘
```
- Different look on Chrome/Firefox/Safari
- No financial year lock
- Basic functionality

### New DatePicker Component
```
┌─────────────────────────────┐
│ 📅 15 Jan 2024      ▼      │  ← Consistent, professional
└─────────────────────────────┘
           ↓ Click ↓
┌─────────────────────────────┐
│  January 2024               │
│  Su Mo Tu We Th Fr Sa       │
│      1  2  3  4  5  6       │
│   7  8  9 10 11 12 13       │
│  14 [15]16 17 18 19 20      │  ← Selected date highlighted
│  21 22 23 24 25 26 27       │
│  28 29 30 31                │
│─────────────────────────────│
│ Financial Year: 2024-25      │  ← FY lock indicator
└─────────────────────────────┘
```
- Beautiful calendar popup
- Financial year lock
- Professional appearance

---

## 🚨 Important Notes

### 1. **Always Use Controller from React Hook Form**
```tsx
// ✅ CORRECT
<Controller
  name="orderDate"
  control={control}
  render={({ field }) => (
    <DatePicker date={field.value} onDateChange={field.onChange} />
  )}
/>

// ❌ INCORRECT - Direct register won't work
<DatePicker {...register('orderDate')} />
```

### 2. **Handle Date Objects Correctly**
DatePicker works with `Date` objects, not strings:
```tsx
// ✅ CORRECT
defaultValues: {
  orderDate: new Date(), // Date object
}

// ❌ INCORRECT
defaultValues: {
  orderDate: '2024-01-15', // String
}
```

### 3. **Financial Year Hook**
DatePicker uses `useFinancialYearDates()` hook to get FY dates from Redux:
```tsx
// Automatically gets from Redux store:
const financialYear = useFinancialYearDates();
// Returns: { fromDate, toDate, financialYear }
```

### 4. **Reports Can Disable FY Lock**
For reports that need date ranges outside FY:
```tsx
<DatePicker
  date={field.value}
  onDateChange={field.onChange}
  restrictToFinancialYear={false} // Allow any date
/>
```

---

## 🎯 Next Steps

### Priority 1: Transaction Modules
1. Update all purchase/sales modules
2. Update mobile forms (invoice, petty cash, voucher)
3. Test financial year lock

### Priority 2: Report Modules
1. Create helper component for report date filters
2. Batch update all 30+ report components
3. Keep FY restriction optional for reports

### Priority 3: Master Data
1. Update numbering series lock date
2. Update any other date fields in masters

---

## 📚 Component API Reference

### DatePicker Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `date` | `Date \| undefined` | `undefined` | Selected date (Date object) |
| `onDateChange` | `(date: Date \| undefined) => void` | - | Callback when date changes |
| `value` | `Date \| undefined` | `undefined` | Alias for `date` |
| `onChange` | `(date: Date \| undefined) => void` | - | Alias for `onDateChange` |
| `placeholder` | `string` | `"Pick a date"` | Placeholder text |
| `disabled` | `boolean` | `false` | Disable the picker |
| `className` | `string` | `""` | Custom CSS classes |
| `error` | `string` | `undefined` | Error message to display |
| `restrictToFinancialYear` | `boolean` | `true` | Restrict dates to FY |
| `minDate` | `Date` | FY start | Custom minimum date |
| `maxDate` | `Date` | FY end | Custom maximum date |

---

## 🎉 Benefits Summary

### Before (HTML5 Date Input)
- ❌ Inconsistent across browsers
- ❌ No financial year validation
- ❌ Poor UX on mobile
- ❌ Manual date format handling
- ❌ No calendar popup
- ❌ Difficult to style

### After (DatePicker Component)
- ✅ Consistent everywhere
- ✅ Built-in FY lock
- ✅ Great UX on all devices
- ✅ Automatic date handling
- ✅ Beautiful calendar popup
- ✅ Fully customizable
- ✅ Professional appearance
- ✅ Error handling built-in

---

## 🔗 Related Files

- **Component:** `/components/ui/date-picker.tsx`
- **Calendar:** `/components/ui/calendar.tsx`
- **Popover:** `/components/ui/popover.tsx`
- **Hook:** `/hooks/useFinancialYearDates.ts`
- **Example:** `/features/vouchers/components/VoucherForm.tsx`
- **Example:** `/features/purchase-orders/components/PurchaseOrderFormEnhanced.tsx`

---

## 💡 Quick Reference Card

```tsx
// 1. Import
import { DatePicker } from '../../../components/ui/date-picker';

// 2. Use with Controller
<Controller
  name="orderDate"
  control={control}
  render={({ field }) => (
    <DatePicker
      date={field.value}
      onDateChange={field.onChange}
      error={errors.orderDate?.message}
    />
  )}
/>

// 3. Set default value (in useForm)
defaultValues: {
  orderDate: new Date(), // ✅ Date object
}

// 4. Validation rule (optional)
rules={{ required: 'Date is required' }}
```

---

**STATUS:** Purchase Orders module updated ✅  
**NEXT:** Update remaining transaction modules and reports  
**GOAL:** 100% consistency across all 25+ modules

