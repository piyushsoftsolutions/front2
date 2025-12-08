# Book/Numbering Series Implementation Guide

## Overview
This guide explains how to implement book selection functionality in all entry forms that require auto-numbering.

## Modules Requiring Implementation

Based on `/supabase/functions/server/numbering.ts`, the following modules support numbering series:

### ✅ Completed
- **Purchase** (`purchase`) - `/features/purchases/components/PurchaseFormEnhanced.tsx`
- **Sales Invoice** (`sales-invoice`) - `/features/invoices/components/InvoiceForm.tsx`

### 📋 Pending Implementation
1. **Purchase Order** (`purchase-order`) - `/features/purchase-orders/components/PurchaseOrderFormEnhanced.tsx`
2. **Sales Order** (`sales-order`) - `/features/sales-orders/components/SalesOrderForm.tsx`
3. **Purchase Return** (`purchase-return`) - `/features/purchase-returns/components/PurchaseReturnForm.tsx`
4. **Sales Return** (`sales-return`) - `/features/sales-returns/components/SalesReturnForm.tsx`
5. **Material Receipt** (`material-receipt`) - `/features/material-receipt/components/MaterialReceiptFormEnhanced.tsx`
6. **Outward Challan** (`outward-challan`) - `/features/outward-challan/components/OutwardChallanForm.tsx`
7. **Vehicle In** (`vehicle-in`) - `/features/vehicle-in/components/VehicleInForm.tsx`
8. **Payment Voucher** (`payment`) - `/features/vouchers/components/VoucherForm.tsx`
9. **Receipt Voucher** (`receipt`) - `/features/vouchers/components/VoucherForm.tsx`
10. **Journal Voucher** (`journal`) - `/features/vouchers/components/VoucherForm.tsx`
11. **Contra Voucher** (`contra`) - `/features/vouchers/components/VoucherForm.tsx`
12. **Credit Note** (`credit-note`) - `/features/notes/components/CreditNoteForm.tsx`
13. **Debit Note** (`debit-note`) - `/features/notes/components/DebitNoteForm.tsx`
14. **Expense** (`expense`) - `/features/expenses/components/ExpenseForm.tsx`

## Implementation Pattern

### Step 1: Add Import
```typescript
import { useNumberingSeries } from '../../../hooks/useNumberingSeries';
```

### Step 2: Add State Variables
```typescript
const isEditMode = !!invoiceId; // or appropriate ID check
const [selectedSeriesId, setSelectedSeriesId] = useState<string | null>(null);
```

### Step 3: Add Hook for Fetching Series
```typescript
// Fetch numbering series for this module
const { series, getNextNumber, isLoading: seriesLoading } = useNumberingSeries({
  moduleType: 'sales-invoice', // Change based on module
  enabled: !isEditMode, // Only fetch for new entries
});
```

### Step 4: Add Auto-Select Effect
```typescript
// Auto-select first series if available
useEffect(() => {
  if (!isEditMode && series.length > 0 && !selectedSeriesId) {
    setSelectedSeriesId(series[0].id);
  }
}, [series, isEditMode, selectedSeriesId]);
```

### Step 5: Add Number Generation Effect
```typescript
// Generate number when series is selected
useEffect(() => {
  const generateNumber = async () => {
    if (!isEditMode && selectedSeriesId) {
      const selectedSeries = series.find(s => s.id === selectedSeriesId);
      if (selectedSeries) {
        if (selectedSeries.type === 'Auto') {
          try {
            const number = await getNextNumber(selectedSeriesId);
            if (number) {
              setValue('invoiceNumber', number); // Change field name as needed
            }
          } catch (error: any) {
            console.error('Failed to generate number:', error);
            toast.error('Failed to generate auto number');
          }
        } else {
          // Manual entry - clear the field
          setValue('invoiceNumber', ''); // Change field name as needed
        }
      }
    }
  };
  generateNumber();
}, [selectedSeriesId, isEditMode, series, getNextNumber, setValue]);
```

### Step 6: Add UI Dropdown (in form grid)
```tsx
{!isEditMode && series.length > 0 && (
  <div className="space-y-2">
    <Label htmlFor="series">Book / Numbering Series *</Label>
    <Autocomplete
      value={selectedSeriesId || ''}
      onValueChange={(value) => setSelectedSeriesId(value)}
      options={series.map(s => ({
        value: s.id,
        label: `${s.book} - ${s.description}`,
        description: s.type === 'Auto' ? `Auto (Current: ${s.currentNo})` : 'Manual Entry',
      }))}
      placeholder="Select numbering series..."
      searchPlaceholder="Search series..."
      emptyText="No series found"
    />
    <p className="text-xs text-gray-500 mt-1">
      {series.find(s => s.id === selectedSeriesId)?.type === 'Auto' 
        ? 'Number will be auto-generated'
        : 'Manual entry required'}
    </p>
  </div>
)}
```

### Step 7: Update Number Field
```tsx
<div className="space-y-2">
  <Label htmlFor="invoiceNumber">Invoice Number</Label>
  <Input 
    id="invoiceNumber" 
    {...register("invoiceNumber")} 
    placeholder={series.find(s => s.id === selectedSeriesId)?.type === 'Manual' ? "Enter manually" : "Auto-generated"}
    readOnly={!isEditMode && series.find(s => s.id === selectedSeriesId)?.type === 'Auto'}
  />
</div>
```

## Module-Specific Configuration

### Module Type Mapping
```typescript
// Use these exact strings for moduleType
'purchase-order'
'sales-order'
'invoice' or 'sales-invoice'
'purchase'
'purchase-return'
'sales-return'
'material-receipt'
'outward-challan'
'vehicle-in'
'payment'
'receipt'
'journal'
'contra'
'credit-note'
'debit-note'
'quotation'
'proforma'
'expense'
```

### Field Names by Module
| Module | Document Number Field |
|--------|----------------------|
| Sales Invoice | `invoiceNumber` |
| Purchase | `purchaseNumber` |
| Purchase Order | `orderNumber` |
| Sales Order | `orderNumber` |
| Material Receipt | `mrnNumber` |
| Outward Challan | `challanNumber` |
| Credit Note | `noteNumber` |
| Debit Note | `noteNumber` |
| Vouchers | `voucherNumber` |
| Expense | `expenseNumber` |

## User Experience

### When Multiple Books Are Defined
1. User opens a new entry form (e.g., Sales Invoice)
2. A dropdown appears: **"Book / Numbering Series"**
3. Dropdown shows all available books for that module/division:
   - **CASH - Cash Sales** (Auto - Current: 1025)
   - **CREDIT - Credit Sales** (Auto - Current: 2105)
   - **EXPORT - Export Sales** (Manual Entry)
4. First series is auto-selected
5. If Auto: Number field becomes read-only and displays generated number
6. If Manual: Number field is editable with placeholder "Enter manually"
7. User can change series at any time before saving

### Visual Indicators
- **Auto type**: Shows current number in description, field is read-only
- **Manual type**: Shows "Manual Entry" in description, field is editable
- Help text below dropdown indicates the behavior

## Backend Integration

The system uses:
- **Backend API**: `/supabase/functions/server/numbering.ts`
- **Frontend Hook**: `/hooks/useNumberingSeries.ts`
- **Settings Page**: Configure series in Settings → Numbering Series

### Series Configuration Fields
- **Book**: Name/code for the series (e.g., "CASH", "CREDIT")
- **Description**: Human-readable description
- **Type**: Auto or Manual
- **Start No**: Starting number for auto series
- **End No**: Ending number (warning when approaching)
- **Current No**: Current counter value
- **Restart**: Daily/Monthly/Yearly/Never
- **Division**: Which division this series belongs to
- **Module Type**: Which module uses this series
- **Items**: With Packing/Without Packing/Both
- **Cash/Credit**: Cash Only/Credit Only/Both

## Testing Checklist

For each module implementation:
- [ ] Dropdown appears in new entry form
- [ ] Dropdown does NOT appear in edit mode
- [ ] First series is auto-selected
- [ ] Auto type generates and displays number
- [ ] Auto type makes field read-only
- [ ] Manual type clears field and makes it editable
- [ ] Changing series updates the number field
- [ ] Saving works with both auto and manual numbers
- [ ] Multiple series for same division/module display correctly
- [ ] Series filtered by current division (if applicable)

## Common Issues & Solutions

### Issue: Dropdown Not Appearing
- Check `isEditMode` logic
- Verify `series.length > 0`
- Check moduleType matches backend configuration

### Issue: Number Not Auto-Generating
- Check useEffect dependencies
- Verify `getNextNumber` is being called
- Check backend API response
- Ensure series type is 'Auto'

### Issue: Wrong Module Type
- Refer to module type mapping table
- Check backend `documentTypes` configuration
- Ensure moduleType string matches exactly

### Issue: Multiple Series Not Showing
- Verify multiple series configured in Settings
- Check division filtering logic
- Ensure series are marked as active

## Next Steps

1. Implement in remaining 14 modules following the pattern above
2. Test each implementation thoroughly
3. Document any module-specific variations
4. Update this guide with any new patterns discovered
