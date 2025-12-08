# TDS/GST Master Integration Guide

## Overview
This guide documents the integration of TDS and GST master data with voucher forms, enabling automatic calculation of TDS and GST amounts based on selected master records.

## What Was Implemented

### 1. TDS/GST Master Modules
Both TDS and GST master modules have been created with full CRUD operations:

**TDS Master:**
- Location: `/features/tds/`
- Fields: section, description, rate, threshold, isActive
- API endpoints: GET, POST, PUT, DELETE
- Autocomplete options endpoint for easy selection

**GST Master:**
- Location: `/features/gst/`
- Fields: name, code, rate, cgstRate, sgstRate, igstRate, hsnCode, description, isActive
- API endpoints: GET, POST, PUT, DELETE
- Autocomplete options endpoint for easy selection

### 2. Voucher Type Updates

#### Updated Types (`/features/vouchers/types/voucherTypes.ts`)
Added new fields to `VoucherLineFormData`:
```typescript
{
  // GST/TDS Master References
  gstMasterId?: string;
  gstRate?: number;
  gstAmount?: number;
  tdsMasterId?: string;
  tdsRate?: number;
  tdsAmount?: number;
  baseAmount?: number;
}
```

#### VoucherForm Component (`/features/vouchers/components/VoucherForm.tsx`)
**Features Added:**
- Import TDS and GST options from RTK Query APIs
- Auto-calculation logic for TDS and GST amounts
- New table columns for TDS/GST (visible when voucher type is "tds-gst")
- Autocomplete dropdowns for selecting TDS/GST masters
- Read-only calculated amount fields

**How It Works:**
1. User selects voucher type "TDS & GST Voucher"
2. Additional columns appear in the line items table:
   - TDS Master (autocomplete)
   - TDS Amount (auto-calculated, read-only)
   - GST Master (autocomplete)
   - GST Amount (auto-calculated, read-only)
3. When user enters a debit/credit amount and selects a TDS master:
   - System fetches the TDS rate from the master
   - Automatically calculates: `tdsAmount = (baseAmount × tdsRate) / 100`
4. Same auto-calculation applies for GST

#### PaymentVoucherEnhanced Component (`/features/vouchers/components/PaymentVoucherEnhanced.tsx`)
**Features Added:**
- Toggle switch to enable/disable TDS/GST functionality
- Add/Remove line items functionality
- TDS/GST master selection with autocomplete
- Automatic amount calculations
- Real-time recalculation when amounts change

**How to Use:**
1. Create a new payment voucher
2. Toggle "Enable TDS/GST" switch
3. Additional fields appear for each line item:
   - TDS Master dropdown
   - TDS Amount (auto-calculated)
   - GST Master dropdown
   - GST Amount (auto-calculated)
4. Select appropriate masters and amounts are calculated automatically

### 3. Auto-Calculation Logic

**TDS Calculation:**
```typescript
const handleTDSMasterChange = (lineIndex: number, tdsMasterId: string) => {
  const tds = tdsOptions.find(t => t.value === tdsMasterId);
  if (tds) {
    const baseAmount = line.debitAmount || line.creditAmount || 0;
    const tdsAmount = (baseAmount * tds.rate) / 100;
    
    setValue(`lines.${lineIndex}.tdsMasterId`, tdsMasterId);
    setValue(`lines.${lineIndex}.tdsRate`, tds.rate);
    setValue(`lines.${lineIndex}.tdsAmount`, tdsAmount);
  }
};
```

**GST Calculation:**
```typescript
const handleGSTMasterChange = (lineIndex: number, gstMasterId: string) => {
  const gst = gstOptions.find(g => g.value === gstMasterId);
  if (gst) {
    const baseAmount = line.debitAmount || line.creditAmount || 0;
    const gstAmount = (baseAmount * gst.rate) / 100;
    
    setValue(`lines.${lineIndex}.gstMasterId`, gstMasterId);
    setValue(`lines.${lineIndex}.gstRate`, gst.rate);
    setValue(`lines.${lineIndex}.gstAmount`, gstAmount);
  }
};
```

**Real-time Recalculation:**
- Uses `useEffect` hook to watch for changes in line amounts
- Automatically recalculates TDS/GST amounts when base amounts change
- Prevents unnecessary updates by checking if difference is > 0.01

### 4. API Integration

**TDS API (`/features/tds/api/tdsApi.ts`):**
- `useGetTDSQuery()` - Fetch all TDS records
- `useGetTDSOptionsQuery()` - Fetch formatted options for autocomplete
- `useGetTDSByIdQuery(id)` - Fetch single TDS record
- `useCreateTDSMutation()` - Create new TDS master
- `useUpdateTDSMutation()` - Update existing TDS master
- `useDeleteTDSMutation()` - Delete TDS master

**GST API (`/features/gst/api/gstApi.ts`):**
- `useGetGSTQuery()` - Fetch all GST records
- `useGetGSTOptionsQuery()` - Fetch formatted options for autocomplete
- `useGetGSTByIdQuery(id)` - Fetch single GST record
- `useCreateGSTMutation()` - Create new GST master
- `useUpdateGSTMutation()` - Update existing GST master
- `useDeleteGSTMutation()` - Delete GST master

Both APIs are already registered in `/app/store.ts` with reducers and middleware.

### 5. Fixed Issues

**TDS API Bug Fix:**
The TDS options transformer was trying to access non-existent fields (`name`, `code`). Fixed to use correct fields:
```typescript
// Before (incorrect):
label: `${t.name} (${t.rate}%)`,
description: `${t.code} - Section ${t.section || 'N/A'}`,

// After (correct):
label: `Section ${t.section} (${t.rate}%)`,
description: t.description,
```

## Usage Examples

### Example 1: Creating TDS/GST Voucher

1. Navigate to Vouchers → New Voucher
2. Select "TDS & GST Voucher" as voucher type
3. Fill in basic details (voucher number, date, etc.)
4. In the line items:
   - Select account
   - Enter debit/credit amount
   - Select TDS Master from dropdown
   - TDS amount auto-calculates
   - Select GST Master from dropdown
   - GST amount auto-calculates
5. Add multiple lines as needed
6. Save/Post voucher

### Example 2: Payment Voucher with TDS/GST

1. Navigate to Vouchers → New Payment Voucher
2. Fill in payment details
3. Toggle "Enable TDS/GST" switch
4. For each payment line:
   - Enter payee name and amount
   - Select applicable TDS master
   - System calculates TDS amount
   - Select applicable GST master
   - System calculates GST amount
5. Add more lines using "Add Line" button
6. Save voucher

## Benefits

1. **Data Consistency:** Master data ensures consistent rates across all vouchers
2. **Reduced Errors:** Automatic calculations eliminate manual calculation errors
3. **Audit Trail:** Links to master records provide clear audit trail
4. **Easy Maintenance:** Update rates in one place (master) instead of each voucher
5. **Compliance:** Ensures correct tax rates are applied as per master configuration
6. **Real-time Updates:** Changes to amounts automatically recalculate taxes

## Future Enhancements

Potential improvements for future iterations:

1. **Threshold Validation:** Alert when transaction exceeds TDS threshold
2. **Multi-rate GST:** Support for different GST components (CGST, SGST, IGST)
3. **Historical Rates:** Track rate changes over time
4. **Bulk Import:** Import TDS/GST masters from Excel/CSV
5. **Rate Effective Dates:** Support date-based rate changes
6. **Automatic Journal Entries:** Auto-create TDS/GST payable entries
7. **Compliance Reports:** Generate TDS/GST returns and reports
8. **Vendor/Product Defaults:** Set default TDS/GST for specific vendors or products

## Technical Notes

### File Changes Made:
1. `/features/tds/api/tdsApi.ts` - Fixed field mapping bug
2. `/features/gst/types/gstTypes.ts` - Already correct
3. `/features/tds/types/tdsTypes.ts` - Already correct
4. `/features/vouchers/types/voucherTypes.ts` - Added master ID fields
5. `/features/vouchers/components/VoucherForm.tsx` - Added TDS/GST UI and logic
6. `/features/vouchers/components/PaymentVoucherEnhanced.tsx` - Added TDS/GST UI and logic
7. `/app/store.ts` - APIs already registered (no changes needed)

### Dependencies:
- RTK Query for API state management
- React Hook Form for form handling
- Autocomplete component for master selection
- useFieldArray for dynamic line items

### State Management:
- TDS/GST masters fetched via RTK Query hooks
- Cached automatically by RTK Query
- Automatic refetch on focus/reconnect
- Optimistic updates on mutations

## Troubleshooting

### TDS/GST dropdowns are empty:
- Check if TDS/GST masters exist in the database
- Verify API endpoints are accessible
- Check browser console for errors
- Ensure APIs are registered in store

### Calculations not working:
- Verify amounts are entered as numbers
- Check if master has valid rate
- Look for console errors in calculation logic
- Ensure useEffect dependencies are correct

### Changes not saving:
- Check form validation
- Verify API endpoints
- Check network tab for failed requests
- Ensure proper data structure in submission

## Conclusion

The TDS/GST master integration provides a robust foundation for tax management in the ERP system. The implementation follows best practices with automatic calculations, real-time updates, and proper data linking between masters and transactions.
