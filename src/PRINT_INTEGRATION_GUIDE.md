# Print Integration Guide for All Modules

## ✅ Completed Print Integrations

### 1. Sales Orders ✅
- **Location**: `/features/sales-orders/components/SalesOrders.tsx`
- **Print Component**: `SalesOrderPrint`
- **Status**: COMPLETE

### 2. Purchase Orders ✅  
- **Location**: `/features/purchase-orders/components/PurchaseOrders.tsx`
- **Print Component**: `PurchaseOrderPrint`
- **Status**: COMPLETE

### 3. Invoices ✅
- **Location**: `/pages/Invoices/InvoicesPage.tsx`
- **Print Components**: `InvoicePrint` and `ExportInvoicePrint`
- **Status**: COMPLETE (with batch printing)

---

## 🔄 Pending Print Integrations

### 4. Material Receipt
- **Location**: `/features/material-receipt/components/MaterialReceiptList.tsx`
- **Print Component**: `MaterialReceiptPrint`
- **Integration Steps**:

```typescript
// 1. Import the print component
import { MaterialReceiptPrint } from "../../../components/MaterialReceiptPrint";
import { Printer } from "lucide-react";

// 2. Add state for printing
const [printingReceipt, setPrintingReceipt] = useState<MaterialReceipt | null>(null);

// 3. Add print handler
const handlePrintClick = (receipt: MaterialReceipt) => {
  setPrintingReceipt(receipt);
};

// 4. Add print button in actions column
<Button
  variant="ghost"
  size="sm"
  onClick={() => handlePrintClick(row as MaterialReceipt)}
  title="Print Material Receipt"
>
  <Printer className="h-4 w-4" />
</Button>

// 5. Add print component at the end of the component
{printingReceipt && (
  <MaterialReceiptPrint
    receipt={printingReceipt}
    onClose={() => setPrintingReceipt(null)}
  />
)}
```

### 5. Outward Challan / Delivery Challan
- **Location**: `/features/outward-challan/components/OutwardChallanList.tsx`
- **Print Component**: `DeliveryChallanPrint`
- **Integration Steps**: (Same as above, replace MaterialReceipt with OutwardChallan)

### 6. Vouchers  
- **Location**: `/features/vouchers/components/VoucherList.tsx`
- **Print Component**: `VoucherPrint` (Already exists)
- **Integration Steps**:

```typescript
import { VoucherPrint } from "../../../components/VoucherPrint";
import { Printer } from "lucide-react";

const [printingVoucher, setPrintingVoucher] = useState<Voucher | null>(null);

const handlePrintClick = (voucher: Voucher) => {
  setPrintingVoucher(voucher);
};

// In actions column
<Button
  variant="ghost"
  size="sm"
  onClick={() => handlePrintClick(row as Voucher)}
  title="Print Voucher"
>
  <Printer className="h-4 w-4" />
</Button>

// At the end
{printingVoucher && (
  <VoucherPrint
    voucher={printingVoucher}
    onClose={() => setPrintingVoucher(null)}
  />
)}
```

### 7. Bank Module - RTGS/NEFT Forms
- **Location**: `/features/bank-reconciliation/` or `/features/payments/`
- **Print Component**: `RTGSFormPrint`
- **Integration Steps**:

```typescript
import { RTGSFormPrint } from "../../../components/RTGSFormPrint";
import { Printer } from "lucide-react";

const [printingPayment, setPrintingPayment] = useState<Payment | null>(null);

const handlePrintRTGSForm = (payment: Payment) => {
  setPrintingPayment(payment);
};

// Add button
<Button
  onClick={() => handlePrintRTGSForm(payment)}
  variant="outline"
  size="sm"
>
  <Printer className="h-4 w-4 mr-2" />
  Print RTGS Form
</Button>

// At the end
{printingPayment && (
  <RTGSFormPrint
    payment={printingPayment}
    onClose={() => setPrintingPayment(null)}
  />
)}
```

### 8. Cheque Printing
- **Location**: `/features/bank-reconciliation/` or `/features/payments/`
- **Print Component**: `ChequePrint` (Already exists)
- **Integration Steps**:

```typescript
import { ChequePrint } from "../../../components/ChequePrint";

// Example usage
<ChequePrint
  payeeName="ABC Suppliers Pvt Ltd"
  amount={125000.50}
  amountInWords="One Lakh Twenty Five Thousand Rupees and Fifty Paise Only"
  date="20/11/2024"
  chequeNumber="123456"
  bankName="HDFC Bank"
  accountNumber="50200012345678"
  ifscCode="HDFC0001234"
  micrCode="400240002"
  companyName="Your Company Name"
  isAccountPayee={true}
/>
```

---

## 📋 Print Component Reference

### Available Print Components

| Component | Location | Usage |
|-----------|----------|-------|
| `SalesOrderPrint` | `/components/SalesOrderPrint.tsx` | Sales orders |
| `PurchaseOrderPrint` | `/components/PurchaseOrderPrint.tsx` | Purchase orders |
| `MaterialReceiptPrint` | `/components/MaterialReceiptPrint.tsx` | GRN/Material receipts |
| `DeliveryChallanPrint` | `/components/DeliveryChallanPrint.tsx` | Delivery/outward challans |
| `RTGSFormPrint` | `/components/RTGSFormPrint.tsx` | RTGS/NEFT payment forms |
| `VoucherPrint` | `/components/VoucherPrint.tsx` | All voucher types |
| `ChequePrint` | `/components/ChequePrint.tsx` | Cheque printing |
| `InvoicePrint` | `/components/InvoicePrint.tsx` | Domestic invoices |
| `ExportInvoicePrint` | `/components/ExportInvoicePrint.tsx` | Export invoices |

---

## 🎨 Standard Integration Pattern

### Step-by-Step Guide:

1. **Import Dependencies**
```typescript
import { useState } from "react";
import { PrintComponent } from "../../../components/PrintComponent";
import { Printer } from "lucide-react";
```

2. **Add State**
```typescript
const [printingItem, setPrintingItem] = useState<ItemType | null>(null);
```

3. **Add Handler**
```typescript
const handlePrintClick = (item: ItemType) => {
  setPrintingItem(item);
};
```

4. **Add Print Button** (in table actions column)
```typescript
<Button
  variant="ghost"
  size="sm"
  onClick={() => handlePrintClick(row as ItemType)}
  title="Print"
>
  <Printer className="h-4 w-4" />
</Button>
```

5. **Render Print Component** (at the end of main component, after closing div)
```typescript
{printingItem && (
  <PrintComponent
    item={printingItem}
    onClose={() => setPrintingItem(null)}
  />
)}
```

---

## 🔧 Form Integration (Add Print to Forms)

### For Sales Order Form
**Location**: `/features/sales-orders/components/SalesOrderForm.tsx`

```typescript
import { useState } from "react";
import { SalesOrderPrint } from "../../../components/SalesOrderPrint";
import { Printer } from "lucide-react";

// Inside the form component
const [showPrint, setShowPrint] = useState(false);
const formData = watch(); // Get form data from react-hook-form

// Add button in form header
<Button
  type="button"
  variant="outline"
  onClick={() => setShowPrint(true)}
>
  <Printer className="h-4 w-4 mr-2" />
  Print Preview
</Button>

// At the end
{showPrint && (
  <SalesOrderPrint
    order={formData}
    onClose={() => setShowPrint(false)}
  />
)}
```

Apply the same pattern to:
- Purchase Order Form
- Material Receipt Form
- Delivery Challan Form
- Voucher Entry Form

---

## ✨ Batch Printing Pattern (Optional Enhancement)

### Example: Batch Print Sales Orders

```typescript
const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
const [batchPrinting, setBatchPrinting] = useState(false);
const [currentPrintIndex, setCurrentPrintIndex] = useState(0);

const handleBatchPrint = () => {
  if (selectedOrders.length === 0) {
    toast.error("Please select orders to print");
    return;
  }
  setBatchPrinting(true);
  setCurrentPrintIndex(0);
};

// In the component return
{batchPrinting && currentPrintIndex < selectedOrders.length && (
  <SalesOrderPrint
    order={salesOrders.find(o => o.id === selectedOrders[currentPrintIndex])}
    onClose={() => {
      if (currentPrintIndex < selectedOrders.length - 1) {
        setCurrentPrintIndex(currentPrintIndex + 1);
      } else {
        setBatchPrinting(false);
        setSelectedOrders([]);
        toast.success(`Printed ${selectedOrders.length} orders`);
      }
    }}
  />
)}
```

---

## 📱 Mobile/Responsive Considerations

All print components are designed to:
- Display a full-screen print preview on desktop
- Show a compact preview on mobile
- Hide preview controls during actual printing
- Use standard A4 size (210mm) for print output

---

## 🎯 Testing Checklist

For each integration:
- [ ] Print button appears in list view
- [ ] Print button appears in form view (if applicable)
- [ ] Clicking print shows preview dialog
- [ ] Preview displays correct data
- [ ] Close button works
- [ ] Print button triggers browser print dialog
- [ ] Printed output is properly formatted
- [ ] No layout issues on print
- [ ] Company details display correctly
- [ ] All calculations are accurate

---

## 🚀 Quick Integration Script

Run this pattern for each module:

1. Open the list component file
2. Add imports (Printer icon + Print component)
3. Add state for `printingItem`
4. Add `handlePrintClick` function
5. Add `<Printer />` button in actions column
6. Add print component render at the end
7. Test the integration
8. Move to next module

---

## 📊 Integration Progress Tracker

### Lists (9 total):
- [x] Sales Orders List
- [x] Purchase Orders List  
- [x] Invoices List (with batch printing)
- [ ] Material Receipt List
- [ ] Outward Challan List
- [ ] Vouchers List
- [ ] Payments List (RTGS/NEFT)
- [ ] Bank Transactions (Cheque)
- [ ] Sales Returns
- [ ] Purchase Returns

### Forms (7 total):
- [ ] Sales Order Form
- [ ] Purchase Order Form
- [ ] Material Receipt Form
- [ ] Delivery Challan Form
- [ ] Voucher Entry Form
- [ ] Payment Entry Form
- [ ] Invoice Form

---

## 🎨 Customization Options

### Adding Company Logo
```typescript
// In each print component, add:
const companyInfo = {
  ...company,
  logo: "/path/to/logo.png" // Add this
};

// In the header section:
{companyInfo.logo && (
  <img src={companyInfo.logo} alt="Logo" className="h-16 mb-2" />
)}
```

### Custom Letterhead
Add a custom letterhead section before the document type header.

### Watermarks
```typescript
<div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
  <div className="text-8xl text-gray-400 rotate-45">DRAFT</div>
</div>
```

---

## 📞 Support

If you encounter issues:
1. Check console for errors
2. Verify data structure matches print component expectations
3. Ensure all required props are passed
4. Test print preview in different browsers

---

**Last Updated**: November 20, 2024
**Status**: 3/16 integrations complete (Sales Orders, Purchase Orders, Invoices)
**Next Priority**: Material Receipt, Outward Challan, Vouchers
