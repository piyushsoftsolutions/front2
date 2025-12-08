# Where to Check Delivery Schedule Feature

## Quick Access URLs

### 1. **Interactive Demo Page** (NEW!)
**URL:** `/delivery-schedule-demo`

Navigate to: `http://localhost:5173/delivery-schedule-demo`

This demo page shows:
- Live examples of delivery schedules
- How-to guide with step-by-step instructions
- Interactive dialog you can try out
- Feature benefits and use cases

---

## 2. **Sales Orders** (Production Feature)

### Step-by-Step:

1. **Navigate to Sales Orders**
   - URL: `/sales-orders`
   - Or click **Sales Orders** in the sidebar menu

2. **Create or Edit an Order**
   - Click **"Create New Sales Order"** button
   - Or click **Edit** on any existing order

3. **Add Line Items**
   - Add products to the order as usual
   - Enter quantity, rate, etc.

4. **Look for the Delivery Schedule Button**
   - On each line item row, you'll see a button with a calendar icon 📅
   - Button text: **"Delivery Schedule"**
   - If schedules exist, a badge shows the count

5. **Click to Open Dialog**
   - Click the **"Delivery Schedule"** button
   - A modal dialog opens with schedule management options

6. **Add Schedules**
   - Click **"Add Schedule"**
   - Select delivery date
   - Enter quantity
   - Add multiple schedules as needed
   - Or use **"Auto Distribute"** for quick setup

7. **View Summary**
   - After saving, scroll down below line items
   - See **"Delivery Schedule Overview"** section
   - Shows statistics and upcoming deliveries

---

## 3. **Purchase Orders** (Production Feature)

### Step-by-Step:

1. **Navigate to Purchase Orders**
   - URL: `/purchase-orders`
   - Or click **Purchase Orders** in the sidebar menu

2. **Create or Edit an Order**
   - Click **"Create New Purchase Order"** button
   - Or click **Edit** on any existing order

3. **Add Line Items**
   - Add products to the order
   - Enter quantity, rate, etc.

4. **Click Delivery Schedule Button**
   - Same as Sales Orders
   - Look for calendar icon 📅 button on each line item

5. **Manage Schedules**
   - Same functionality as Sales Orders
   - Add dates and quantities
   - Use auto-distribute if needed

---

## Visual Indicators to Look For

### In Line Items Table:
```
┌─────────────────────────────────────────────────────┐
│ Product Name    Qty    Rate    Amount    Actions    │
├─────────────────────────────────────────────────────┤
│ Cotton Trouser  500    450     225000    [📅 Delivery Schedule] [2]  │
│                                           └── Button  └── Badge      │
└─────────────────────────────────────────────────────┘
```

### The Dialog:
```
┌──────────────────────────────────────┐
│  📅 Delivery Schedule                │
│  Cotton Trouser - Size 32            │
├──────────────────────────────────────┤
│  Total Quantity: 500 pcs             │
│  Scheduled: 500 pcs                  │
│  Remaining: 0 pcs                    │
├──────────────────────────────────────┤
│  [Date]      [Qty]     [Delete]      │
│  2025-12-15   200      [🗑️]          │
│  2025-12-22   300      [🗑️]          │
├──────────────────────────────────────┤
│  [➕ Add Schedule] [✨ Auto Distribute] │
│  [Cancel] [Save Schedules]           │
└──────────────────────────────────────┘
```

### The Summary Card:
```
┌─────────────────────────────────────────────┐
│  📦 Delivery Schedule Overview              │
├─────────────────────────────────────────────┤
│  📊 Statistics                              │
│  • Total Schedules: 4                       │
│  • Pending: 3                               │
│  • Delivered: 1                             │
├─────────────────────────────────────────────┤
│  📅 Upcoming Deliveries                     │
│  • Dec 15, 2025 - Cotton Trouser (200 pcs) │
│  • Dec 20, 2025 - Fabric Blue (500 m)      │
└─────────────────────────────────────────────┘
```

---

## Quick Test Scenario

### Try This:

1. Go to `/sales-orders/entry` (new sales order)
2. Fill in basic details (customer, date)
3. Add a line item:
   - Product: Any product
   - Quantity: 1000
   - Rate: 100
4. Click **"Delivery Schedule"** button on that line item
5. Click **"Auto Distribute"**
6. Enter: **4** (for 4 deliveries)
7. Click OK
8. See 4 schedules created automatically with dates and quantities
9. Click **"Save Schedules"**
10. See the badge showing **[4]** next to the button
11. Scroll down to see **"Delivery Schedule Overview"** card

---

## Troubleshooting

### Can't Find the Button?
- Make sure you've added at least one line item
- Look in the "Actions" column of the line items table
- Button has a calendar icon (📅) and text "Delivery Schedule"

### Dialog Not Opening?
- Check browser console for errors
- Refresh the page
- Try a different order

### Schedules Not Saving?
- Make sure you click "Save Schedules" in the dialog
- Don't forget to save the entire order after adding schedules

### Summary Card Not Showing?
- Summary only appears if at least one line item has schedules
- Scroll down below the line items table
- It's a separate card section

---

## Feature Locations

| Feature | File Location |
|---------|--------------|
| Main Dialog | `/components/DeliveryScheduleDialog.tsx` |
| Summary Card | `/components/DeliveryScheduleSummary.tsx` |
| Sales Order Form | `/features/sales-orders/components/SalesOrderForm.tsx` |
| Purchase Order Form | `/features/purchase-orders/components/PurchaseOrderFormEnhanced.tsx` |
| Demo Page | `/delivery-schedule-demo` route |

---

## Need Help?

Check these additional resources:
- Full implementation guide: `/docs/DELIVERY_SCHEDULE_IMPLEMENTATION.md`
- Quick guide component: `DeliveryScheduleQuickGuide`
- Example component: `DeliveryScheduleExample`
