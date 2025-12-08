# Mobile App CRUD Features Guide

## Overview

The ERP Mobile App now includes comprehensive Create, Read, Update, and Delete (CRUD) functionality for:
1. **Sales Invoices** - Full invoice management
2. **Vouchers** - Payment, Receipt, Journal, and Contra vouchers
3. **Petty Cash Book** - Expense and reimbursement tracking

All forms are optimized for mobile with bottom sheets, touch-friendly inputs, and real-time calculations.

## Features Implemented

### 1. Sales Invoices (MobileSales.tsx + MobileInvoiceForm.tsx)

#### Create New Invoice
- **Access**: Tap the orange FAB (Floating Action Button) at bottom-right
- **Form Features**:
  - Customer name autocomplete
  - Auto-generated invoice number
  - Invoice and due date pickers
  - Line items with:
    - Product name
    - Quantity (numeric input)
    - Rate (numeric input with decimals)
    - Auto-calculated amount
  - Add/Remove line items dynamically
  - CGST and SGST percentage fields
  - Real-time tax calculation
  - Invoice summary with totals
  - Optional notes field
  - Mobile-optimized numeric keyboards
  - Validation before save

#### Edit Invoice
- **Access**: Three-dot menu → Edit
- **Features**:
  - Pre-fills all invoice data
  - Modify any field
  - Recalculates totals automatically
  - Save updates with confirmation

#### Delete Invoice
- **Access**: Three-dot menu → Delete
- **Features**:
  - Confirmation dialog prevents accidental deletion
  - Shows invoice number in confirmation
  - Success toast notification
  - Immediate list update

#### Print Invoice
- **Access**: Three-dot menu → Print
- **Features**:
  - Opens native print dialog
  - Mobile-optimized print layout
  - Success notification

### 2. Vouchers (MobileVouchers.tsx + MobileVoucherForm.tsx)

#### Create New Voucher
- **Access**: Tap the orange FAB at bottom-right
- **Voucher Types**:
  - **Payment** (Red theme) - Money going out
  - **Receipt** (Green theme) - Money coming in
  - **Journal** (Blue theme) - Adjustments
  - **Contra** (Purple theme) - Bank transfers

- **Form Features**:
  - Type selector tabs at top
  - Dynamic header color based on type
  - Auto-generated voucher number
  - Date picker
  - Party name field (Pay To / Receive From)
  - Large amount input with ₹ symbol
  - Payment mode selector:
    - Cash
    - Bank Transfer
    - Cheque
    - UPI
    - Card
  - Reference number field (appears for non-cash)
  - Account selection dropdown
  - Narration textarea
  - Visual amount summary card
  - Color-coded save button

#### Edit Voucher
- **Access**: Three-dot menu → Edit
- **Features**:
  - Pre-fills all voucher data
  - Can change voucher type
  - Updates all dependent fields
  - Maintains color theme

#### Delete Voucher
- **Access**: Three-dot menu → Delete
- **Features**:
  - Confirmation dialog
  - Shows voucher number
  - Prevents accidental deletion

#### Print Voucher
- **Access**: Three-dot menu → Print
- **Features**:
  - Print voucher receipt
  - Mobile-optimized format

### 3. Petty Cash Book (MobilePettyCash.tsx + MobilePettyCashForm.tsx)

#### Create New Entry
- **Access**: Tap the orange FAB at bottom-right
- **Entry Types**:
  - **Expense** (Red theme) - Money out
  - **Reimbursement** (Green theme) - Money in

- **Form Features**:
  - Visual type selector (radio buttons)
  - Auto-generated voucher number
  - Date picker
  - Description field (required)
  - Category dropdown:
    - **For Expenses**: Office Supplies, Food & Beverages, Fuel, Travel, Communication, Maintenance, Miscellaneous
    - **For Reimbursements**: Reimbursement, Cash Received
  - Paid To / Received From field
  - Large amount input (₹ symbol, numeric keyboard)
  - Visual amount summary with icon
  - Color-coded based on entry type
  - Validation before save

#### Dashboard Stats
- **Expense Card** (Red): Total money spent
- **Received Card** (Green): Total reimbursements
- **Balance Card** (Blue/Orange): Net petty cash balance

#### Category Icons
Each category has a visual icon:
- Office Supplies: 🛍️ Shopping Bag
- Food & Beverages: 🍔 Food
- Fuel: ⛽ Fuel
- Travel: ☕ Coffee
- Communication: 📞 Phone
- Reimbursement: 💼 Wallet

#### Edit Entry
- **Access**: Three-dot menu → Edit
- **Features**:
  - Pre-fills all data
  - Can change entry type
  - Updates calculations

#### Delete Entry
- **Access**: Three-dot menu → Delete
- **Features**:
  - Confirmation dialog
  - Safe deletion

#### Print Entry
- **Access**: Three-dot menu → Print
- **Features**:
  - Print individual entry receipt

#### Export Options
- **PDF Export**: Download petty cash book as PDF
- **Print All**: Print complete petty cash book

## UI/UX Patterns

### Bottom Sheet Forms
All create/edit forms use bottom sheets that slide up from the bottom:
```tsx
<Sheet open={formOpen} onOpenChange={setFormOpen}>
  <SheetContent side="bottom" className="h-[90vh] p-0">
    <MobileInvoiceForm ... />
  </SheetContent>
</Sheet>
```

**Benefits**:
- Native mobile feel
- Easy to dismiss (swipe down)
- 90% viewport height for content
- Doesn't block entire screen

### Floating Action Button (FAB)
All screens have a FAB for quick create:
```tsx
<div className="fixed bottom-20 right-4 z-30">
  <Button className="h-14 w-14 rounded-full ...">
    <Plus className="h-6 w-6" />
  </Button>
</div>
```

**Position**: Bottom-right, 80px from bottom (above navigation)

### Confirmation Dialogs
Delete actions use AlertDialog for confirmation:
```tsx
<AlertDialog open={deleteDialogOpen} ...>
  <AlertDialogContent>
    <AlertDialogTitle>Delete Invoice?</AlertDialogTitle>
    <AlertDialogDescription>
      Are you sure? This cannot be undone.
    </AlertDialogDescription>
  </AlertDialogContent>
</AlertDialog>
```

### Toast Notifications
Success/error feedback using Sonner:
```tsx
toast.success('Invoice created successfully');
toast.error('Please fill all required fields');
```

**Position**: Top-right, auto-dismiss after 3 seconds

### Color Theming

#### Sales Invoices
- Primary: Orange-Amber gradient
- Success: Green (amounts, totals)

#### Vouchers
- Payment: Red gradient
- Receipt: Green gradient
- Journal: Blue gradient
- Contra: Purple gradient

#### Petty Cash
- Expense: Red theme
- Reimbursement: Green theme

## Form Validation

### Sales Invoice
- ✅ Customer name required
- ✅ At least one line item required
- ✅ Product name required for each item
- ✅ Quantity > 0
- ✅ Rate ≥ 0

### Voucher
- ✅ Party name required
- ✅ Amount > 0
- ✅ Payment mode selected
- ✅ Reference number for non-cash modes

### Petty Cash
- ✅ Description required
- ✅ Category selected
- ✅ Amount > 0
- ✅ Recipient name required

## Mobile Input Optimizations

### Numeric Inputs
```tsx
<Input
  type="number"
  inputMode="decimal"  // Mobile decimal keyboard
  min="0"
  step="0.01"
/>
```

### Date Inputs
```tsx
<Input
  type="date"
  // Native date picker on mobile
/>
```

### Large Touch Targets
- Minimum 44x44px for all buttons
- 48x48px for primary actions
- 56x56px for FAB

### Auto-Calculations
Real-time calculations for immediate feedback:
```tsx
// Invoice line items
amount = quantity × rate

// Invoice totals
cgstAmount = subtotal × (cgst / 100)
sgstAmount = subtotal × (sgst / 100)
total = subtotal + cgstAmount + sgstAmount
```

## Navigation Flow

### Creating an Invoice
1. Navigate to Sales tab
2. Tap orange FAB
3. Form slides up from bottom
4. Fill customer name
5. Add line items (product, qty, rate)
6. Review auto-calculated totals
7. Tap "Save Invoice"
8. Success toast appears
9. Form closes
10. New invoice appears at top of list

### Editing an Invoice
1. Find invoice in list
2. Tap three-dot menu
3. Select "Edit"
4. Form opens with pre-filled data
5. Make changes
6. Tap "Save Invoice"
7. Success toast
8. List updates

### Deleting an Invoice
1. Tap three-dot menu
2. Select "Delete"
3. Confirmation dialog appears
4. Tap "Delete" to confirm
5. Success toast
6. Invoice removed from list

### Printing an Invoice
1. Tap three-dot menu
2. Select "Print"
3. Native print dialog opens
4. Configure print settings
5. Print or save as PDF

## State Management

### Local State
Currently using React useState for simplicity:
```tsx
const [invoices, setInvoices] = useState([...]);
const [vouchers, setVouchers] = useState([...]);
const [entries, setEntries] = useState([...]);
```

### Future Enhancement
Can be integrated with Redux for:
- Persistent storage
- Sync across desktop/mobile
- Offline support
- Optimistic updates

## Accessibility

### Touch Targets
- All interactive elements ≥ 44px
- Adequate spacing between buttons
- Large tap areas for cards

### Visual Feedback
- Hover states (on supported devices)
- Active states for touch
- Loading indicators for async operations
- Color + icon for status

### Keyboard Support
- Proper input types for mobile keyboards
- Auto-focus on form open
- Tab order optimized

## Performance

### Optimizations
- Virtual scrolling for long lists (ready to implement)
- Debounced search (300ms)
- Lazy loading images
- Memoized calculations
- Efficient re-renders

### Bundle Size
- Forms loaded on-demand
- Code splitting per screen
- Tree-shaking unused components

## Testing Checklist

### Create Operations
- [ ] Create invoice with single item
- [ ] Create invoice with multiple items
- [ ] Create invoice with 0% tax
- [ ] Create payment voucher
- [ ] Create receipt voucher
- [ ] Create petty cash expense
- [ ] Create petty cash reimbursement

### Edit Operations
- [ ] Edit invoice customer
- [ ] Edit invoice line items
- [ ] Edit invoice amounts
- [ ] Edit voucher amount
- [ ] Edit voucher type
- [ ] Edit petty cash entry

### Delete Operations
- [ ] Delete invoice (confirm)
- [ ] Delete voucher (confirm)
- [ ] Delete petty cash entry (confirm)
- [ ] Cancel deletion

### Print Operations
- [ ] Print invoice
- [ ] Print voucher
- [ ] Print petty cash entry
- [ ] Print petty cash book (all)

### Validation
- [ ] Submit empty invoice form
- [ ] Submit invoice without items
- [ ] Submit negative amounts
- [ ] Submit without required fields

### UI/UX
- [ ] FAB visible on all screens
- [ ] Forms scroll properly
- [ ] Bottom sheet dismisses on swipe
- [ ] Toast notifications appear
- [ ] Confirmation dialogs work
- [ ] Three-dot menus open correctly

## Troubleshooting

### Issue: Form not opening
**Solution**: Check if `formOpen` state is being set to `true` when FAB is clicked

### Issue: Save button disabled
**Solution**: Verify all required fields are filled and validation passes

### Issue: Calculations not updating
**Solution**: Ensure state updates trigger re-renders and calculations are in useEffect or derived

### Issue: Toast not appearing
**Solution**: Verify Sonner Toaster is added to MobileLayout

### Issue: Bottom sheet not dismissing
**Solution**: Check `onOpenChange` prop is connected to state setter

## Future Enhancements

### Phase 1 (Current)
- ✅ Create invoices
- ✅ Edit invoices
- ✅ Delete invoices
- ✅ Print invoices
- ✅ Create vouchers (all types)
- ✅ Edit/Delete/Print vouchers
- ✅ Complete petty cash CRUD

### Phase 2
- [ ] Photo capture for receipts
- [ ] Barcode scanner for products
- [ ] Voice input for narration
- [ ] Offline mode with sync
- [ ] Duplicate invoice feature
- [ ] Email invoice directly

### Phase 3
- [ ] Bulk operations
- [ ] Advanced filters
- [ ] Quick templates
- [ ] Recurring entries
- [ ] Multi-currency support
- [ ] GST calculation helpers

### Phase 4
- [ ] Analytics dashboard
- [ ] Expense categories analytics
- [ ] Voucher trends
- [ ] Smart suggestions
- [ ] AI-powered data entry
- [ ] Export to accounting software

## Conclusion

The mobile app now provides complete CRUD functionality for the three most commonly used features in daily operations:

1. **Sales Invoices**: Create professional invoices on-the-go with automatic tax calculations
2. **Vouchers**: Record all types of payments and receipts with proper categorization
3. **Petty Cash**: Track small expenses and reimbursements efficiently

All features are optimized for touch interaction, provide instant feedback, and maintain data integrity through validation and confirmation dialogs. The modular architecture allows easy extension for additional features.
