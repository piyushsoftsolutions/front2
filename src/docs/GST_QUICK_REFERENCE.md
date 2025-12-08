# GST Breakdown - Quick Reference Card

## 🎯 One-Line Integration

```typescript
// 1. Import
import { calculateLineItemsGSTBreakdown } from '../utils/gstUtils';
import { GSTBreakdown } from '../components/GSTBreakdown';

// 2. Calculate
const gst = calculateLineItemsGSTBreakdown(lineItems, buyerState, sellerState);

// 3. Display
<GSTBreakdown breakdown={gst} subtotal={subtotal} />
```

---

## 📊 GST Rules (India)

| Transaction Type | CGST | SGST | IGST |
|-----------------|------|------|------|
| **Intra-State** (Same State) | 50% | 50% | 0% |
| **Inter-State** (Different States) | 0% | 0% | 100% |

---

## 🎨 Component Quick Pick

| Use Case | Component | Code |
|----------|-----------|------|
| **Summary Section** | `GSTBreakdown` | `<GSTBreakdown breakdown={gst} subtotal={amt} />` |
| **Compact Display** | `CompactGSTBreakdown` | `<CompactGSTBreakdown breakdown={gst} />` |
| **Table Cell** | `InlineGSTBreakdown` | `<InlineGSTBreakdown breakdown={gst} />` |

---

## 🔧 Common Functions

```typescript
// Single item GST
calculateGSTBreakdown({ 
  taxableAmount, gstRate, buyerState, sellerState 
})

// Multiple items GST
calculateLineItemsGSTBreakdown(
  lineItems, // [{ taxableAmount, gstRate }]
  buyerState,
  sellerState
)

// Format currency
formatIndianCurrency(123456.78) // "1,23,456.78"

// Check inter-state
isInterStateTransaction(buyerState, sellerState) // true/false
```

---

## ✅ Integration Locations

### Must Have
- ✅ Sales Invoice
- ✅ Purchase Invoice
- ✅ Sales Order
- ✅ Purchase Order
- ✅ Quotation

### Should Have
- ✅ Sales Return
- ✅ Purchase Return
- ✅ Invoice Reports
- ✅ GST Reports
- ✅ Print Layouts

---

## 🎓 Example: Sales Invoice

```typescript
function SalesInvoiceForm() {
  // Get states
  const buyerState = customer?.state;
  const sellerState = company?.state;
  
  // Calculate GST
  const gstBreakdown = calculateLineItemsGSTBreakdown(
    lineItems.map(item => ({
      taxableAmount: item.quantity * item.rate,
      gstRate: item.gstRate
    })),
    buyerState,
    sellerState
  );
  
  // Display
  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-2">
        {/* Form fields */}
      </div>
      <div>
        <GSTBreakdown
          breakdown={gstBreakdown}
          subtotal={subtotal}
          otherCharges={500}
          discount={200}
        />
      </div>
    </div>
  );
}
```

---

## 📍 Live Demo

Navigate to: **`/gst-breakdown-example`**

---

## 💡 Pro Tips

1. **Always validate states** - Ensure buyer and seller states are set
2. **Calculate on change** - Recalculate when line items or parties change
3. **Show even if zero** - Display "0" for CGST/SGST in inter-state transactions
4. **Format consistently** - Use `formatIndianCurrency()` everywhere
5. **Include in PDFs** - GST breakdown is legally required on invoices

---

## 🚨 Common Mistakes

❌ **Don't:** Show only total GST  
✅ **Do:** Always show CGST/SGST or IGST breakdown

❌ **Don't:** Hardcode CGST/SGST split  
✅ **Do:** Calculate based on buyer/seller states

❌ **Don't:** Forget to update on state change  
✅ **Do:** Recalculate when customer/supplier changes

---

## 📚 Full Documentation

See `/docs/GST_INTEGRATION_GUIDE.md` for complete details.
