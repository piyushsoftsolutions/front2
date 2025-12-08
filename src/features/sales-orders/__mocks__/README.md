# Sales Order to Invoice - Mock Data & Testing Guide

This directory contains comprehensive mock data for testing the **Sales Order to Invoice** utility without requiring backend API calls.

## 📋 Overview

The mock data provides realistic Indian business scenarios with:
- **5 Sales Orders** from different customers
- **13 Product Line Items** with varying pending quantities
- **Multiple test scenarios** for different use cases
- **Complete GST/GSTIN** information
- **Realistic product data** with HSN codes, weights, and packaging

---

## 🚀 Quick Start

### Option 1: Using the Development Component (Recommended)

1. **Import the dev component in your routes:**

```typescript
// In your routing configuration
import { SalesOrderToInvoiceDev } from '../features/sales-orders/pages/SalesOrderToInvoice.dev';

// Replace the regular component with dev version
<Route path="/sales-orders/to-invoice" element={<SalesOrderToInvoiceDev />} />
```

2. **Use the UI toggle:**
   - The dev component has a purple "Development Mode" card at the top
   - Toggle "Use Mock Data" switch to enable/disable mock data
   - Click pre-configured test scenario buttons to quickly load test data

### Option 2: Direct Import in Regular Component

1. **Temporarily modify** `SalesOrderToInvoice.tsx`:

```typescript
// At the top of the file, add:
import { mockSalesOrders, mockNumberingSeries } from '../__mocks__/salesOrdersMockData';

// Replace the API calls with:
const salesOrders = mockSalesOrders;
const numberingSeries = mockNumberingSeries;
const isLoading = false;

// Comment out:
// const { data: salesOrders, isLoading: loadingOrders } = useGetSalesOrdersQuery();
// const { series: numberingSeries, isLoading: loadingSeries } = useNumberingSeries({ moduleType: 'invoice' });
```

---

## 📊 Mock Data Structure

### Sales Orders Summary

| Order Number | Customer | Status | Items | Pending Items | Total Value |
|-------------|----------|---------|-------|---------------|-------------|
| SO-2024-001 | Acme Corporation | Confirmed | 3 | 3 (partial) | ₹11,46,150 |
| SO-2024-002 | TechVista Solutions | Confirmed | 2 | 2 (partial) | ₹16,61,250 |
| SO-2024-003 | SmartOffice Enterprises | Confirmed | 3 | 3 (full) | ₹18,89,050 |
| SO-2024-004 | Acme Corporation | Pending | 2 | 2 (partial) | ₹8,65,800 |
| SO-2024-005 | Digital Innovations | Confirmed | 3 | 2 (partial) | ₹12,52,000 |

### Detailed Item Breakdown

#### SO-2024-001 - Acme Corporation
1. **HP EliteBook 840 G9**
   - Ordered: 10 | Billed: 6 | **Pending: 4**
   - Rate: ₹75,000 | GST: 18% | Discount: 5%

2. **Logitech MX Master 3**
   - Ordered: 20 | Billed: 0 | **Pending: 20**
   - Rate: ₹8,500 | GST: 18% | Discount: 10%

3. **Dell DA310 USB-C Hub**
   - Ordered: 15 | Billed: 10 | **Pending: 5**
   - Rate: ₹6,500 | GST: 18% | No discount

#### SO-2024-002 - TechVista Solutions
1. **Dell UltraSharp 27" 4K Monitor**
   - Ordered: 25 | Billed: 15 | **Pending: 10**
   - Rate: ₹45,000 | GST: 18% | Discount: 8%

2. **Logitech G Pro Keyboard**
   - Ordered: 30 | Billed: 0 | **Pending: 30**
   - Rate: ₹12,500 | GST: 18% | Discount: 5%

#### SO-2024-003 - SmartOffice Enterprises
1. **Ergonomic Executive Office Chair**
   - Ordered: 50 | Billed: 0 | **Pending: 50**
   - Rate: ₹18,500 | GST: 18% | Discount: 12%

2. **Height Adjustable Standing Desk**
   - Ordered: 20 | Billed: 0 | **Pending: 20**
   - Rate: ₹35,000 | GST: 18% | Discount: 10%

3. **Smart LED Desk Lamp**
   - Ordered: 30 | Billed: 0 | **Pending: 30**
   - Rate: ₹4,500 | GST: 18% | Discount: 5%

#### SO-2024-004 - Acme Corporation (Repeat Customer)
1. **Logitech Brio 4K Webcam**
   - Ordered: 15 | Billed: 5 | **Pending: 10**
   - Rate: ₹22,000 | GST: 18% | Discount: 7%

2. **Jabra Evolve2 65 Headset**
   - Ordered: 25 | Billed: 0 | **Pending: 25**
   - Rate: ₹18,500 | GST: 18% | Discount: 10%

#### SO-2024-005 - Digital Innovations
1. **Samsung T7 Portable SSD 2TB**
   - Ordered: 40 | Billed: 20 | **Pending: 20**
   - Rate: ₹16,500 | GST: 18% | Discount: 8%

2. **HP Thunderbolt Dock G2**
   - Ordered: 12 | Billed: 0 | **Pending: 12**
   - Rate: ₹28,000 | GST: 18% | Discount: 5%

3. **APC Back-UPS Pro 1500VA**
   - Ordered: 8 | Billed: 8 | **Pending: 0** (Fully billed)

---

## 🧪 Test Scenarios

### 1. Single Order - Partial Billing
**Purpose:** Test basic functionality with one order containing mixed pending quantities

```typescript
// Auto-load using dev component button "Single Order"
// Or manually select: SO-2024-001
```

**Expected:**
- 3 pending items displayed
- Ordered, Billed, and Pending quantities clearly shown
- Ability to enter partial or full quantities to bill

**Test Steps:**
1. Select SO-2024-001
2. Verify 3 items appear in pending products table
3. Enter quantity to bill (less than pending)
4. Verify calculations update in real-time
5. Generate invoice with selected quantities

---

### 2. Multiple Orders - Same Customer
**Purpose:** Test grouping functionality with multiple orders from same customer

```typescript
// Auto-load using dev component button "Same Customer"
// Or manually select: SO-2024-001 and SO-2024-004
```

**Expected:**
- 5 pending items total (3 from SO-001 + 2 from SO-004)
- Both orders from "Acme Corporation"
- Option to group by customer creates single invoice

**Test Steps:**
1. Select SO-2024-001 and SO-2024-004
2. Verify 5 items from same customer appear
3. Enable "Create separate invoices per customer" checkbox
4. Should still generate only 1 invoice (same customer)
5. Verify invoice includes references to both SO numbers

---

### 3. Multiple Orders - Different Customers
**Purpose:** Test grouping with orders from multiple customers

```typescript
// Auto-load using dev component button "Multi Customer"
// Or manually select: SO-2024-001, SO-2024-002, SO-2024-003
```

**Expected:**
- 8 pending items total from 3 different customers
- Without grouping: 1 combined invoice
- With grouping: 3 separate invoices (one per customer)

**Test Steps:**
1. Select SO-2024-001, SO-2024-002, SO-2024-003
2. Verify 8 items appear
3. **Without grouping:**
   - Generate invoice
   - Should create 1 invoice with all 8 items
4. **With grouping:**
   - Enable "Create separate invoices per customer"
   - Generate invoices
   - Should create 3 invoices:
     - Invoice 1: Acme Corporation (3 items)
     - Invoice 2: TechVista Solutions (2 items)
     - Invoice 3: SmartOffice Enterprises (3 items)

---

### 4. Fully Pending Order
**Purpose:** Test order where no items have been billed yet

```typescript
// Auto-load: (not available as button, select manually)
// Manually select: SO-2024-003
```

**Expected:**
- All items show 0 billed quantity
- All ordered quantity is available to bill
- "Fill Max Quantities" button fills all items to maximum

**Test Steps:**
1. Select SO-2024-003 (SmartOffice Enterprises)
2. Verify all 3 items show "Billed: 0"
3. Click "Fill Max Quantities" button
4. Verify all "To Bill" quantities match "Pending" quantities
5. Verify total calculations are correct

---

### 5. Partially Billed Order
**Purpose:** Test order with one fully billed item and others pending

```typescript
// Manually select: SO-2024-005
```

**Expected:**
- Only 2 items appear (item with 0 pending is hidden)
- Item 3 (APC UPS) should NOT appear as it's fully billed

**Test Steps:**
1. Select SO-2024-005
2. Verify only 2 items appear (Samsung SSD and HP Dock)
3. Verify APC UPS (fully billed) does NOT appear
4. Test partial quantity entry for remaining items

---

### 6. Real-time Calculation Testing
**Purpose:** Verify all calculations work correctly

**Test Steps:**
1. Select any order with pending items
2. For each item, test:
   - **Increment button:** Increases by 1, stops at max pending
   - **Decrement button:** Decreases by 1, stops at 0
   - **Manual input:** Accepts decimal values, enforces max
   - **Max button:** Sets to full pending quantity
3. Verify totals update in real-time:
   - Items to Bill count
   - Subtotal (after discount)
   - GST Amount (calculated on taxable amount)
   - Grand Total (subtotal + GST)

---

### 7. Numbering Series Selection
**Purpose:** Test invoice number generation with different series

**Mock Series Available:**
1. **INV-MUM-** (Mumbai Branch) - Last number: 1234
2. **EINV-** (Export) - Last number: 567
3. **INV-BLR-** (Bangalore Branch) - Last number: 890

**Test Steps:**
1. Select pending items and enter quantities
2. Select each numbering series
3. Preview next invoice number format
4. In mock mode, verify console log shows correct series prefix

---

### 8. Validation Testing
**Purpose:** Test error handling and validation

**Test Steps:**
1. **No series selected:**
   - Try to generate invoice without selecting series
   - Should show error: "Please select a numbering series"

2. **No quantities entered:**
   - Select orders but don't enter any "To Bill" quantities
   - Should show error: "Please enter quantities to bill"

3. **Zero quantity:**
   - Enter 0 in "To Bill" field
   - Should not include item in invoice

4. **Exceeding pending:**
   - Try to enter quantity > pending quantity
   - Should automatically cap at max pending

---

## 🛠️ Helper Functions

### Available in Mock Data File

```typescript
// Get only orders with pending items
const ordersWithPending = getSalesOrdersWithPendingItems();

// Get total count of pending line items
const totalPending = getTotalPendingItemsCount();

// Calculate pending for specific item
const pending = calculatePendingQty(orderedQty, billedQty);
```

---

## 📱 UI Features to Test

### Order Selection Card
- ✅ Click to select/deselect
- ✅ Visual feedback (orange border when selected)
- ✅ Status badge (Confirmed/Pending)
- ✅ Customer name display
- ✅ Order date formatting (DD/MM/YYYY)
- ✅ Item count
- ✅ Total amount in Indian format

### Pending Products Table
- ✅ All columns visible and aligned properly
- ✅ SO Number, Customer, Product Name
- ✅ HSN Code (or dash if not available)
- ✅ Ordered/Billed/Pending quantities with unit
- ✅ Rate in Indian format
- ✅ Interactive quantity controls
- ✅ Amount calculation per row

### Quantity Controls
- ✅ Minus button (disabled at 0)
- ✅ Input field (accepts decimal, enforces limits)
- ✅ Plus button (disabled at max)
- ✅ Max button (fills to pending quantity)
- ✅ Global "Fill Max Quantities" button

### Totals Display
- ✅ 4 cards with color-coded totals
- ✅ Items to Bill count (blue)
- ✅ Subtotal after discount (green)
- ✅ GST amount (orange)
- ✅ Grand Total (purple)
- ✅ Indian currency formatting

### Invoice Generation Section
- ✅ Numbering series dropdown
- ✅ Group by customer checkbox
- ✅ Summary line with counts and total
- ✅ Generate button (disabled when invalid)
- ✅ Loading state during generation

---

## 🐛 Common Issues & Solutions

### Issue: No orders appearing
**Solution:** 
- Verify mock data toggle is ON
- Check console for any import errors
- Ensure `useMockData` state is true

### Issue: Items not showing in pending table
**Solution:**
- Verify orders have status 'confirmed' or 'pending'
- Check that items have pending quantity > 0
- Review mock data `billedQty` values

### Issue: Calculations incorrect
**Solution:**
- Check discount application (percentage-based)
- Verify GST calculation (on taxable amount after discount)
- Formula: Amount = Qty × Rate × (1 - Discount/100)
- GST = Amount × GST Rate / 100

### Issue: Mock invoice not generating
**Solution:**
- In dev mode, invoice generation only shows toast
- Check browser console for detailed mock output
- Verify numbering series is selected

---

## 🔄 Switching Between Mock and Real Data

### In Development Component:
```typescript
// Toggle handled by UI switch
<Switch checked={useMockData} onCheckedChange={setUseMockData} />
```

### In Regular Component (Manual):
```typescript
// Comment/uncomment these lines:

// For Mock Data:
const salesOrders = mockSalesOrders;
const numberingSeries = mockNumberingSeries;
// const { data: salesOrders } = useGetSalesOrdersQuery(); // Comment out

// For Real API:
const { data: salesOrders } = useGetSalesOrdersQuery();
const { series: numberingSeries } = useNumberingSeries({ moduleType: 'invoice' });
// Don't import mock data
```

---

## 📝 Adding More Mock Data

To add additional test scenarios:

```typescript
// In salesOrdersMockData.ts

export const mockSalesOrders: SalesOrder[] = [
  // ... existing orders
  {
    id: 'so-006',
    orderNumber: 'SO-2024-006',
    orderDate: getDateString(-1),
    customerId: 'cust-005',
    customerName: 'Your Customer Name',
    customerGstin: '27XXXXX9999X9XX',
    items: [
      {
        id: 'item-014',
        description: 'Your Product',
        productId: 'prod-014',
        productName: 'Product Name',
        quantity: 10,
        unit: 'Nos',
        rate: 1000,
        amount: 10000,
        taxRate: 18,
        gstRate: 18,
        taxAmount: 1800,
        discountPercent: 0,
        discountAmount: 0,
        billedQty: 0, // Set pending quantity here
        // ... other required fields
      },
    ],
    status: 'confirmed',
    // ... calculate totals
  },
];
```

---

## 🎯 Success Criteria

Your Sales Order to Invoice utility is working correctly when:

1. ✅ All 5 mock orders appear in selection area
2. ✅ Selecting orders displays correct pending items
3. ✅ Quantity controls work smoothly with limits
4. ✅ Real-time calculations are accurate
5. ✅ Grouping by customer works as expected
6. ✅ Numbering series selection is functional
7. ✅ Validation prevents invalid invoice generation
8. ✅ Toast notifications appear for all actions
9. ✅ UI is responsive and visually consistent
10. ✅ No console errors during any operation

---

## 💡 Tips for Effective Testing

1. **Start Simple:** Test single order before multiple orders
2. **Use Console:** Check browser console for mock output details
3. **Test Edge Cases:** Zero quantities, max quantities, decimal values
4. **Verify Calculations:** Use calculator to spot-check totals
5. **Test Grouping:** Try both grouped and ungrouped scenarios
6. **Check Formatting:** Ensure Indian number formatting works
7. **Test Responsiveness:** Check on different screen sizes
8. **Clear State:** Use "Clear" button between tests to reset

---

## 📞 Need Help?

If you encounter issues:
1. Check browser console for errors
2. Verify mock data structure matches expected format
3. Review component props and data transformations
4. Compare with working production API response format
5. Use development component's detailed logging

---

## 🎉 Happy Testing!

This comprehensive mock data setup allows you to fully test the Sales Order to Invoice utility without any backend dependencies. All calculations, validations, and UI interactions can be thoroughly tested using these realistic scenarios.
