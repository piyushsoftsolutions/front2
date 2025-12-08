# 🚀 Quick Start Guide - Testing Sales Order to Invoice

Get started testing the Sales Order to Invoice utility in under 2 minutes!

---

## ⚡ Fastest Way to Test (Recommended)

### Step 1: Use the Development Component

The easiest way is to use the pre-built development component that has everything configured:

```typescript
// In your router configuration file (e.g., App.tsx or routes.tsx)

// Add this import at the top
import { SalesOrderToInvoiceDev } from './features/sales-orders/pages/SalesOrderToInvoice.dev';

// Update your route
<Route path="/sales-orders/to-invoice" element={<SalesOrderToInvoiceDev />} />
```

### Step 2: Navigate & Test

1. **Open the page:** Navigate to `/sales-orders/to-invoice`
2. **Mock data is enabled by default** - You'll see a purple "Development Mode" card at the top
3. **Click a test scenario button** (e.g., "Single Order") to load pre-configured data
4. **Start testing!** All features are ready to use

---

## 🎯 5-Minute Testing Walkthrough

### Test 1: Basic Invoice Generation (30 seconds)

1. Click the **"Single Order"** button in the Development Mode card
2. You'll see **3 pending items** appear in the table
3. Click **"Fill Max Quantities"** button
4. Select a **numbering series** (e.g., "Invoice Series A - Mumbai Branch")
5. Click **"Preview Invoice"** button
6. ✅ Check the toast notification and browser console for results

**Expected:** Success message showing 1 invoice would be generated

---

### Test 2: Multiple Customers with Grouping (1 minute)

1. Click the **"Multi Customer"** button
2. You'll see **8 items from 3 different customers**
3. Click **"Fill Max Quantities"**
4. **Enable** the "Create separate invoices per customer" checkbox
5. Select numbering series
6. Click **"Preview Invoice"**

**Expected:** Success message showing 3 invoices (one per customer)

---

### Test 3: Manual Quantity Entry (1 minute)

1. Click **"Clear"** to reset
2. Manually select **SO-2024-001** by clicking on it
3. For each item, use the **+/- buttons** to adjust quantities
4. Try the **"Max"** button on one item
5. Watch the **totals update in real-time** (blue, green, orange, purple cards)
6. Select numbering series and generate

**Expected:** Real-time calculation updates, amounts change as you adjust quantities

---

### Test 4: Validation Testing (30 seconds)

1. Select an order and enter quantities
2. Try to generate **without selecting numbering series**
   - ✅ Should show error: "Please select a numbering series"
3. Clear quantities, select series, try again
   - ✅ Should show error: "Please enter quantities to bill"

---

## 📊 Understanding Mock Data

### Available Orders

| Order | Customer | Items | What to Test |
|-------|----------|-------|--------------|
| SO-2024-001 | Acme Corporation | 3 items (partial) | Mixed pending quantities |
| SO-2024-002 | TechVista Solutions | 2 items (partial) | Large quantities |
| SO-2024-003 | SmartOffice Enterprises | 3 items (full) | All items pending |
| SO-2024-004 | Acme Corporation | 2 items (partial) | Repeat customer |
| SO-2024-005 | Digital Innovations | 2 items* | One fully billed item |

*Note: SO-2024-005 has 3 items but only 2 show as pending (one is fully billed)

### Quick Stats

- **Total Orders:** 5
- **Total Pending Items:** 11 line items
- **Unique Customers:** 4
- **Total Value:** ₹56+ lakhs

---

## 🔧 Toggle Mock Data On/Off

The development component lets you **switch between mock and real data**:

```
┌─────────────────────────────┐
│ Using Mock Data     [ON ✓]  │  ← Toggle this switch
└─────────────────────────────┘
```

- **ON (Green):** Uses mock data, no backend needed
- **OFF (Blue):** Uses real API calls to your backend

---

## 🎨 UI Components Reference

### Order Selection Cards
- **Orange border** = Selected
- **Gray border** = Not selected
- **Badge colors:** Blue = Confirmed, Gray = Pending
- Click anywhere on card to select/deselect

### Pending Products Table
- **Yellow badge** = Pending quantity
- **Quantity controls:**
  - `-` button = Decrease by 1
  - Input field = Type any number
  - `+` button = Increase by 1
  - `Max` button = Fill to pending quantity

### Totals Cards (at bottom)
- **Blue** = Items count
- **Green** = Subtotal (after discount)
- **Orange** = GST amount
- **Purple** = Grand total

---

## 🧪 Test Scenarios Explained

### "Single Order" Button
**Loads:** SO-2024-001 (Acme Corporation)  
**Items:** 3 products with mixed pending quantities  
**Use for:** Basic functionality testing

### "Same Customer" Button
**Loads:** SO-2024-001 + SO-2024-004 (both Acme Corporation)  
**Items:** 5 products from same customer  
**Use for:** Testing customer grouping with single customer

### "Multi Customer" Button
**Loads:** SO-2024-001, SO-2024-002, SO-2024-003  
**Items:** 8 products from 3 different customers  
**Use for:** Testing customer grouping with multiple customers

---

## 💡 Pro Tips

1. **Check Browser Console:** All mock operations log details to console
2. **Use "Fill Max":** Quickly populate all quantities for testing
3. **Test Incrementally:** Start with single order, then move to complex scenarios
4. **Watch Calculations:** Totals update instantly as you change quantities
5. **Read Toast Messages:** They show what would happen in real mode

---

## 🐛 Troubleshooting

### No orders showing?
- Check mock data toggle is **ON**
- Look for the green "Using Mock Data" indicator
- Verify you're on the `.dev` version of the component

### Calculations seem wrong?
- Formula: `Amount = Qty × Rate × (1 - Discount/100)`
- GST calculated on **taxable amount** (after discount)
- Use calculator to verify one line manually

### Can't generate invoice?
- Ensure numbering series is selected
- Ensure at least one item has "To Bill" quantity > 0
- Check browser console for detailed errors

---

## 📁 File Structure

```
/features/sales-orders/
├── __mocks__/
│   ├── salesOrdersMockData.ts    ← All mock data
│   ├── README.md                  ← Detailed documentation
│   └── QUICK_START.md             ← This file
├── pages/
│   ├── SalesOrderToInvoice.tsx    ← Production component
│   └── SalesOrderToInvoice.dev.tsx ← Development component ⭐
└── components/
    └── MockDataTestCard.tsx       ← Summary card component
```

---

## ✅ Success Checklist

After testing, you should have verified:

- [ ] Orders can be selected/deselected
- [ ] Pending items display correctly
- [ ] Quantity controls work (increment, decrement, manual entry)
- [ ] "Fill Max Quantities" populates all items
- [ ] Real-time totals update correctly
- [ ] Numbering series dropdown works
- [ ] "Group by Customer" checkbox changes behavior
- [ ] Validation prevents invalid invoice generation
- [ ] Toast notifications appear for all actions
- [ ] Console logs show detailed mock output
- [ ] Can switch between mock and real data

---

## 🎯 Next Steps

Once testing is complete:

1. **Switch back to production component** in your routes
2. **Test with real backend** by toggling mock data OFF
3. **Remove dev component** from production build if needed
4. **Keep mock data** for future regression testing

---

## 💬 Need More Help?

- **Detailed docs:** See `/features/sales-orders/__mocks__/README.md`
- **Mock data file:** `/features/sales-orders/__mocks__/salesOrdersMockData.ts`
- **Component code:** `/features/sales-orders/pages/SalesOrderToInvoice.dev.tsx`

---

**Happy Testing! 🚀**

The development component is designed to make testing fast, easy, and comprehensive. All the data you need is pre-configured - just load a scenario and start clicking!
