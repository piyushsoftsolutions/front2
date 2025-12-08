# Quick Implementation Guide for Remaining Modules

## ✅ Already Completed (6 modules)
1. Purchase Invoice
2. Sales Invoice  
3. Sales Order
4. Purchase Order
5. Material Receipt (partial)
6. Purchase Return

## 🔄 To Complete (7 modules)

### Implementation Steps (Copy-paste for each module)

#### Step 1: Add Import
```typescript
import { useNumberingSeries } from '../../../hooks/useNumberingSeries';
```

#### Step 2: Add State (after component declaration)
```typescript
const isEditMode = !!recordId; // Adjust based on prop name
const [selectedSeriesId, setSelectedSeriesId] = useState<string | null>(null);
```

#### Step 3: Add Hook Call (after RTK Query hooks)
```typescript
const { series, getNextNumber, isLoading: seriesLoading } = useNumberingSeries({
  moduleType: 'MODULE_TYPE_HERE', // See table below
  enabled: !isEditMode,
});
```

#### Step 4: Add Auto-Select Effect
```typescript
useEffect(() => {
  if (!isEditMode && series.length > 0 && !selectedSeriesId) {
    setSelectedSeriesId(series[0].id);
  }
}, [series, isEditMode, selectedSeriesId]);
```

#### Step 5: Add Number Generation Effect
```typescript
useEffect(() => {
  const generateNumber = async () => {
    if (!isEditMode && selectedSeriesId) {
      const selectedSeries = series.find(s => s.id === selectedSeriesId);
      if (selectedSeries) {
        if (selectedSeries.type === 'Auto') {
          try {
            const number = await getNextNumber(selectedSeriesId);
            if (number) {
              setValue('FIELD_NAME', number); // See table below
            }
          } catch (error: any) {
            console.error('Failed to generate number:', error);
            toast.error('Failed to generate auto number');
          }
        } else {
          setValue('FIELD_NAME', '');
        }
      }
    }
  };
  generateNumber();
}, [selectedSeriesId, isEditMode, series, getNextNumber, setValue]);
```

#### Step 6: Add Book Selection UI (in form grid, before number field)
```tsx
{!isEditMode && (
  <div className="space-y-2">
    <Label htmlFor="series" className="flex items-center gap-2">
      Book / Series *
      {seriesLoading && <span className="text-xs text-gray-500">(Loading...)</span>}
    </Label>
    {series.length > 0 ? (
      <>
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
            ? '✓ Number will be auto-generated'
            : '✎ Manual entry required'}
        </p>
      </>
    ) : (
      <>
        <Input 
          disabled 
          placeholder="No numbering series configured"
          className="bg-gray-50"
        />
        <p className="text-xs text-amber-600 mt-1">
          ⚠ Please configure numbering series in Settings → Numbering Series
        </p>
      </>
    )}
  </div>
)}
```

#### Step 7: Update Number Input Field
```tsx
<div className="space-y-2">
  <Label htmlFor="FIELD_NAME">NUMBER_LABEL *</Label>
  <Input
    id="FIELD_NAME"
    {...register('FIELD_NAME', { required: 'Field is required' })}
    placeholder={
      isEditMode 
        ? "Enter number" 
        : series.find(s => s.id === selectedSeriesId)?.type === 'Manual' 
          ? "Enter manually" 
          : series.length > 0 
            ? "Auto-generated" 
            : "Enter number"
    }
    readOnly={!isEditMode && series.length > 0 && series.find(s => s.id === selectedSeriesId)?.type === 'Auto'}
    className={
      !isEditMode && series.length > 0 && series.find(s => s.id === selectedSeriesId)?.type === 'Auto'
        ? "bg-gray-50 cursor-not-allowed"
        : ""
    }
  />
  {errors.FIELD_NAME && (
    <p className="text-sm text-red-600 mt-1">{errors.FIELD_NAME.message}</p>
  )}
</div>
```

## 📋 Module-Specific Details

| Module | File Path | Module Type | Field Name | Number Label |
|--------|-----------|-------------|------------|--------------|
| **Sales Return** | `/features/sales-returns/components/SalesReturnForm.tsx` | `sales-return` | `returnNumber` | Return Number |
| **Outward Challan** | `/features/outward-challan/components/OutwardChallanForm.tsx` | `outward-challan` | `challanNumber` | Challan Number |
| **Credit Note** | `/features/notes/components/CreditNoteForm.tsx` | `credit-note` | `noteNumber` | Note Number |
| **Debit Note** | `/features/notes/components/DebitNoteForm.tsx` | `debit-note` | `noteNumber` | Note Number |
| **Expense** | `/features/expenses/components/ExpenseForm.tsx` | `expense` | `expenseNumber` | Expense Number |
| **Vehicle In** | `/features/vehicle-in/components/VehicleInForm.tsx` | `vehicle-in` | `entryNumber` | Entry Number |
| **Vouchers** | `/features/vouchers/components/VoucherForm.tsx` | Dynamic: `payment`, `receipt`, `journal`, `contra` | `voucherNumber` | Voucher Number |

## 🎯 Special Cases

### Vouchers Module
The vouchers form handles multiple types dynamically. Use:
```typescript
const voucherType = watch('type'); // or similar
const { series, getNextNumber, isLoading: seriesLoading } = useNumberingSeries({
  moduleType: voucherType, // Dynamic based on voucher type
  enabled: !isEditMode && !!voucherType,
});
```

### Material Receipt (Already Partially Done)
Just needs Steps 4-7 added to complete the UI.

## ⚡ Quick Checklist Per Module

For each module, ensure:
- [ ] Import added at top
- [ ] State variables declared
- [ ] Hook called with correct moduleType
- [ ] Auto-select effect added
- [ ] Number generation effect added
- [ ] Book dropdown UI added (before number field)
- [ ] Number field updated with readonly/placeholder logic
- [ ] Test in browser console for debug logs
- [ ] Verify in edit mode (book selection should NOT show)

## 🧪 Testing Each Module

1. Open the form in "Create New" mode
2. Check console (F12) for logs:
   - `🔍 Fetching series for moduleType: "MODULE_TYPE"`
   - `✅ Found X series`
3. Verify book dropdown appears
4. Select different books and verify number changes
5. Test Manual vs Auto series
6. Test Edit mode (book dropdown should NOT appear)

## 💡 Common Pitfalls to Avoid

1. **Wrong moduleType**: Must match exactly what's in `documentTypes` in `/supabase/functions/server/numbering.ts`
2. **Missing useState import**: Add `useState` to React imports
3. **Wrong field name in setValue()**: Check your form's interface
4. **Forgetting isEditMode check**: Book selection should only show when creating new records
5. **Missing toast import**: Needed for error messages

## 🎉 When Complete

Update `/docs/IMPLEMENTATION_PROGRESS.md` and mark module as ✅ COMPLETE.

All modules will then have consistent, professional book/series selection functionality!
