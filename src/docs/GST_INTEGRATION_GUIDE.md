# GST Breakdown Integration Guide

## Overview

This guide explains how to display CGST, SGST, and IGST breakdowns wherever tax is shown in your ERP system.

---

## 📚 Files Created

### 1. **Utility Functions** (`/utils/gstUtils.ts`)
Contains calculation logic for GST breakdown based on buyer/seller states.

### 2. **React Components** (`/components/GSTBreakdown.tsx`)
Three variants of GST breakdown components:
- `GSTBreakdown` - Full card with complete tax summary
- `CompactGSTBreakdown` - Compact version for smaller spaces
- `InlineGSTBreakdown` - Single line display for tables

### 3. **Example Page** (`/examples/GSTBreakdownExample.tsx`)
Interactive example showing all integration patterns. **Access at:** `/gst-breakdown-example`

---

## 🎯 GST Rules

### Intra-State Transaction (Same State)
**Buyer State = Seller State**
- CGST: 50% of total GST
- SGST: 50% of total GST
- IGST: 0

**Example:** Maharashtra → Maharashtra with 18% GST on ₹10,000
- Taxable Amount: ₹10,000
- CGST (9%): ₹900
- SGST (9%): ₹900
- Total GST: ₹1,800

### Inter-State Transaction (Different States)
**Buyer State ≠ Seller State**
- CGST: 0
- SGST: 0
- IGST: 100% of total GST

**Example:** Maharashtra → Gujarat with 18% GST on ₹10,000
- Taxable Amount: ₹10,000
- IGST (18%): ₹1,800
- Total GST: ₹1,800

---

## 🚀 Quick Integration

### Step 1: Import Required Functions

```typescript
import { calculateLineItemsGSTBreakdown } from '../utils/gstUtils';
import { GSTBreakdown } from '../components/GSTBreakdown';
```

### Step 2: Get Party States

You need buyer and seller states from your form data:

```typescript
const buyerState = customer.state; // or supplier.state for purchases
const sellerState = company.state; // your company's state
```

### Step 3: Calculate GST Breakdown

```typescript
const gstBreakdown = calculateLineItemsGSTBreakdown(
  lineItems, // Array of { taxableAmount, gstRate }
  buyerState,
  sellerState
);
```

### Step 4: Display the Breakdown

```tsx
<GSTBreakdown
  breakdown={gstBreakdown}
  subtotal={subtotal}
  otherCharges={otherCharges}
  discount={discount}
  roundOff={roundOff}
/>
```

---

## 📝 Integration Examples

### Example 1: Sales Invoice Form

```typescript
// In your SalesInvoiceForm component
import { calculateLineItemsGSTBreakdown } from '../utils/gstUtils';
import { GSTBreakdown } from '../components/GSTBreakdown';

export function SalesInvoiceForm() {
  const [lineItems, setLineItems] = useState([...]);
  const [customer, setCustomer] = useState(null);
  const company = useSelector(state => state.auth.selectedCompany);

  // Calculate totals
  const subtotal = lineItems.reduce((sum, item) => 
    sum + item.quantity * item.rate, 0
  );

  // Calculate GST breakdown
  const gstBreakdown = customer ? calculateLineItemsGSTBreakdown(
    lineItems.map(item => ({
      taxableAmount: item.quantity * item.rate,
      gstRate: item.gstRate,
    })),
    customer.state,
    company.state
  ) : null;

  return (
    <div className="grid grid-cols-3 gap-6">
      {/* Left: Form fields */}
      <div className="col-span-2">
        {/* Your form fields here */}
      </div>

      {/* Right: GST Summary */}
      <div>
        {gstBreakdown && (
          <GSTBreakdown
            breakdown={gstBreakdown}
            subtotal={subtotal}
            otherCharges={otherCharges}
            discount={discount}
          />
        )}
      </div>
    </div>
  );
}
```

### Example 2: Line Item Display

```tsx
import { CompactGSTBreakdown } from '../components/GSTBreakdown';
import { calculateGSTBreakdown } from '../utils/gstUtils';

function LineItemRow({ item, buyerState, sellerState }) {
  const itemGST = calculateGSTBreakdown({
    taxableAmount: item.quantity * item.rate,
    gstRate: item.gstRate,
    buyerState,
    sellerState,
  });

  return (
    <tr>
      <td>{item.product}</td>
      <td>{item.quantity}</td>
      <td>₹{item.rate}</td>
      <td>
        <CompactGSTBreakdown breakdown={itemGST} />
      </td>
    </tr>
  );
}
```

### Example 3: Table/Report Display

```tsx
import { InlineGSTBreakdown } from '../components/GSTBreakdown';

function InvoiceTable({ invoices }) {
  return (
    <Table>
      <TableBody>
        {invoices.map(invoice => (
          <TableRow key={invoice.id}>
            <TableCell>{invoice.number}</TableCell>
            <TableCell>{invoice.customer}</TableCell>
            <TableCell>
              <InlineGSTBreakdown breakdown={invoice.gstBreakdown} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

---

## 🎨 Component Variants

### 1. Full Card (Default)
**Use for:** Invoice summary sections, sidebar totals

```tsx
<GSTBreakdown
  breakdown={gstBreakdown}
  subtotal={subtotal}
  otherCharges={500}
  discount={200}
  showCard={true} // default
/>
```

### 2. Compact
**Use for:** Line items, smaller spaces, modal dialogs

```tsx
<CompactGSTBreakdown breakdown={gstBreakdown} />
```

### 3. Inline
**Use for:** Tables, list views, reports

```tsx
<InlineGSTBreakdown breakdown={gstBreakdown} />
```

---

## 📍 Where to Integrate

### Forms (High Priority)
- ✅ **Sales Invoice** - Show in summary section
- ✅ **Purchase Invoice** - Show in summary section
- ✅ **Sales Order** - Show in summary section
- ✅ **Purchase Order** - Show in summary section
- ✅ **Quotation** - Show in summary section
- ✅ **Sales Return** - Show in summary section
- ✅ **Purchase Return** - Show in summary section
- ✅ **Vouchers** (with GST) - Show in line items

### Reports
- ✅ **Invoice Reports** - Show inline in table
- ✅ **GST Reports** - Show breakdown columns
- ✅ **Sales/Purchase Registers** - Show GST split
- ✅ **Party Ledger** - Show GST details

### Print/PDF
- ✅ **Invoice Print Layout** - Show tax summary
- ✅ **Report PDFs** - Include GST breakdown

---

## 🔧 Utility Functions Reference

### `calculateGSTBreakdown()`
Calculate GST for a single item/amount.

```typescript
const breakdown = calculateGSTBreakdown({
  taxableAmount: 10000,
  gstRate: 18,
  buyerState: "Maharashtra",
  sellerState: "Gujarat",
});

// Returns:
// {
//   cgst: 0,
//   sgst: 0,
//   igst: 1800,
//   totalGst: 1800,
//   isInterState: true
// }
```

### `calculateLineItemsGSTBreakdown()`
Calculate combined GST for multiple line items.

```typescript
const breakdown = calculateLineItemsGSTBreakdown(
  [
    { taxableAmount: 10000, gstRate: 18 },
    { taxableAmount: 5000, gstRate: 12 },
  ],
  "Maharashtra",
  "Maharashtra"
);

// Returns combined CGST, SGST, IGST for all items
```

### `formatIndianCurrency()`
Format numbers in Indian currency format.

```typescript
formatIndianCurrency(123456.78);
// Returns: "1,23,456.78"
```

### `isInterStateTransaction()`
Check if transaction is inter-state.

```typescript
isInterStateTransaction("Maharashtra", "Gujarat");
// Returns: true
```

---

## ✅ Integration Checklist

When integrating GST breakdown into a form:

- [ ] Import GST utilities and components
- [ ] Get buyer state from customer/supplier
- [ ] Get seller state from company
- [ ] Calculate line items with GST rates
- [ ] Use `calculateLineItemsGSTBreakdown()`
- [ ] Display `GSTBreakdown` component
- [ ] Test with same state (CGST+SGST)
- [ ] Test with different states (IGST)
- [ ] Add to print/PDF layout
- [ ] Update reports to show breakdown

---

## 🎯 Demo & Testing

Visit the interactive example page:

**URL:** `/gst-breakdown-example` (when logged in)

The example page shows:
- Live GST calculation
- State selection
- All component variants
- Integration code examples
- Real-time CGST/SGST/IGST switching

---

## 🤝 Support

For questions or issues with GST integration:
1. Check the example page at `/gst-breakdown-example`
2. Review the code in `/utils/gstUtils.ts`
3. Review component code in `/components/GSTBreakdown.tsx`

---

## 📌 Key Reminders

1. **Always use buyer and seller states** - GST type depends on state comparison
2. **Calculate per line item** - Each item may have different GST rates
3. **Show breakdown everywhere** - Transparency is important for GST compliance
4. **Format numbers correctly** - Use Indian currency formatting
5. **Include in print layouts** - GST breakdown must appear on printed invoices

---

**Last Updated:** November 2024
