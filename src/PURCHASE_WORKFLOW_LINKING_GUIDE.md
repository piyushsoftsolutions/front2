# 📦 Purchase Workflow Linking System - Complete Guide

## Overview
Comprehensive purchase workflow with mandatory document linking system that ensures proper tracking from vehicle entry through material receipt to final purchase bill.

---

## 🔗 Document Linking Architecture

### Workflow Chain
```
┌─────────────────┐
│  Vehicle Entry  │ ────┐
│   OR            │     │
│ Purchase Order  │ ────┤
└─────────────────┘     │
                        ▼
                 ┌──────────────────┐
                 │ Material Receipt │ (REQUIRED LINK)
                 │      (MRN)       │
                 └──────────────────┘
                        │
                        │ (Optional Link)
                        ▼
                 ┌──────────────────┐
                 │  Purchase Bill   │
                 └──────────────────┘
```

---

## 📋 Material Receipt Note (MRN) - Document Linking

### Required Linking
**Material Receipt MUST be linked to either:**
1. **Vehicle Entry** - For direct material delivery tracking
2. **Purchase Order** - For planned procurement tracking

### Implementation Details

#### Fields Added:
```typescript
interface MaterialReceipt {
  // Linking fields - REQUIRED
  linkType: 'vehicleEntry' | 'purchaseOrder'; // Mandatory
  
  // Link to Vehicle Entry (if linkType = 'vehicleEntry')
  vehicleEntryId?: string;
  vehicleEntryNumber?: string;
  
  // Link to Purchase Order (if linkType = 'purchaseOrder')
  purchaseOrderId?: string;
  purchaseOrderNumber?: string;
  
  // Other fields...
  lineItems: MaterialReceiptLineItem[];
}
```

#### Line Items Structure:
```typescript
interface MaterialReceiptLineItem {
  id: string;
  productId: string;
  productCode?: string;
  productName: string;
  description?: string;
  hsnCode?: string;
  
  // Quantity tracking
  orderedQuantity?: number;    // From PO/Vehicle Entry
  receivedQuantity: number;    // Actual received
  acceptedQuantity?: number;   // After QC
  rejectedQuantity?: number;   // After QC
  
  unit: string;
  rate?: number;
  amount?: number;
  
  // Inventory details
  batchNumber?: string;
  expiryDate?: string;
  manufacturingDate?: string;
  godownLocation?: string;
  remarks?: string;
}
```

### Features:
1. **Auto-population**: Line items automatically loaded from selected Vehicle Entry or Purchase Order
2. **Quantity Tracking**: Tracks ordered, received, accepted, and rejected quantities
3. **QC Integration**: Supports quality control workflow with accept/reject quantities
4. **Inventory Management**: Batch numbers, expiry dates, and godown locations

---

## 💰 Purchase Bill - Document Linking & Comprehensive Line Items

### Optional Linking
**Purchase Bill CAN be linked to:**
1. **Material Receipt** - Most common, links to received materials
2. **Purchase Order** - Direct PO to bill (bypass MRN)
3. **None** - Direct entry without linking

### Implementation Details

#### Fields Added:
```typescript
interface Purchase {
  // Linking fields - OPTIONAL
  materialReceiptId?: string;  // Link to Material Receipt
  materialReceiptNumber?: string;
  purchaseOrderId?: string;    // Link to Purchase Order
  purchaseOrderNumber?: string;
  
  // Comprehensive line items
  lineItems: PurchaseLineItem[];
  
  // All totals
  subtotal: number;
  totalDiscount: number;
  totalTaxable: number;
  totalCGST: number;
  totalSGST: number;
  totalIGST: number;
  totalGST: number;
  totalTDS: number;
  roundOff?: number;
  grandTotal: number;
}
```

#### Comprehensive Line Items (All Columns):
```typescript
interface PurchaseLineItem {
  id: string;
  productId: string;
  productCode?: string;
  productName: string;
  description?: string;
  hsnCode?: string;
  
  // Quantity & Unit
  quantity: number;
  unit: string;
  
  // Pricing
  rate: number;
  amount: number; // quantity * rate
  
  // Discount
  discountType?: 'percentage' | 'amount';
  discountValue?: number;
  discountAmount?: number;
  
  // Taxable amount
  taxableAmount: number; // amount - discountAmount
  
  // GST (All Types)
  gstRate?: number;
  cgstRate?: number;    // Central GST
  sgstRate?: number;    // State GST
  igstRate?: number;    // Integrated GST
  cgstAmount?: number;
  sgstAmount?: number;
  igstAmount?: number;
  gstAmount?: number;   // Total GST
  
  // TDS (Tax Deducted at Source)
  tdsRate?: number;
  tdsAmount?: number;
  tdsSection?: string;  // e.g., "194C", "194J"
  
  // Totals
  totalAmount: number;  // taxableAmount + gstAmount
  netAmount: number;    // totalAmount - tdsAmount
  
  // Additional fields
  batchNumber?: string;
  expiryDate?: string;
  manufacturingDate?: string;
  godownLocation?: string;
  remarks?: string;
}
```

### Features:
1. **Auto-population**: Line items loaded from linked MRN or PO
2. **Complete Tax Support**: CGST, SGST, IGST calculations
3. **TDS Integration**: TDS deduction at line item level
4. **Discount Management**: Both percentage and fixed amount
5. **Inventory Details**: Batch, expiry, manufacturing dates
6. **Enhanced Line Items Component**: Uses the same EnhancedLineItems component as invoices

---

## 🎯 User Experience Flow

### Creating Material Receipt

#### Step 1: Choose Link Type
```
┌─────────────────────────────────────────┐
│ Document Linking (Required)             │
├─────────────────────────────────────────┤
│ ⚠️ Material Receipt must be linked to  │
│    either a Vehicle Entry OR PO         │
│                                         │
│ Link Type: [Vehicle Entry ▼]           │
│                                         │
│ Vehicle Entry: [VEH-001 - ABC... ▼]    │
│ ✓ Data will be auto-populated          │
└─────────────────────────────────────────┘
```

#### Step 2: Auto-Population
- Supplier details auto-filled
- Vehicle information populated (if Vehicle Entry)
- Line items automatically loaded
- Quantities pre-filled from source document

#### Step 3: Quality Control
- Modify received quantities
- Set accepted/rejected quantities after QC
- Update batch numbers and locations

### Creating Purchase Bill

#### Step 1: Choose Link Type (Optional)
```
┌─────────────────────────────────────────┐
│ Supplier & Document Linking             │
├─────────────────────────────────────────┤
│ Supplier: [ABC Suppliers Ltd ▼]        │
│                                         │
│ Link to Document (Optional):            │
│ [Link to Material Receipt ▼]           │
│                                         │
│ Material Receipt: [MRN-001 - ABC... ▼] │
│ ✓ Line items will be auto-populated    │
└─────────────────────────────────────────┘
```

#### Step 2: Comprehensive Line Items
```
┌──────────────────────────────────────────────────────────────┐
│ Product │ Qty │ Rate │ Amt │ Disc │ Taxable │ GST │ TDS │ Net │
├──────────────────────────────────────────────────────────────┤
│ Item A  │ 10  │ 100  │1000 │  50  │   950   │ 171 │ 10  │1111 │
│         │     │      │     │      │         │     │     │     │
│ ├ CGST (9%): ₹85.50                                         │
│ ├ SGST (9%): ₹85.50                                         │
│ └ TDS (1%): ₹10.00                                          │
└──────────────────────────────────────────────────────────────┘
```

#### Step 3: Automatic Calculations
- Subtotal calculated
- Discounts applied
- GST computed (CGST/SGST for intra-state, IGST for inter-state)
- TDS deducted
- Round-off applied
- Grand total computed

---

## 📊 Complete Data Flow Example

### Example 1: Vehicle Entry → MRN → Purchase Bill

#### 1. Vehicle Entry Created
```json
{
  "vehicleNumber": "GJ-01-AB-1234",
  "supplierId": "SUP-001",
  "supplierName": "ABC Suppliers",
  "lineItems": [
    {
      "productId": "PROD-001",
      "productName": "Steel Rod",
      "quantity": 100,
      "unit": "KG"
    }
  ]
}
```

#### 2. Material Receipt Created (Linked to Vehicle Entry)
```json
{
  "mrnNumber": "MRN-001",
  "linkType": "vehicleEntry",
  "vehicleEntryId": "VEH-001",
  "supplierId": "SUP-001", // Auto-populated
  "lineItems": [            // Auto-populated from Vehicle Entry
    {
      "productId": "PROD-001",
      "productName": "Steel Rod",
      "orderedQuantity": 100,
      "receivedQuantity": 98,  // Actual received
      "acceptedQuantity": 95,   // After QC
      "rejectedQuantity": 3,    // Defective
      "unit": "KG",
      "batchNumber": "BATCH-2024-001"
    }
  ]
}
```

#### 3. Purchase Bill Created (Linked to MRN)
```json
{
  "purchaseNumber": "PUR-001",
  "materialReceiptId": "MRN-001",
  "supplierId": "SUP-001",
  "billNumber": "SUPP-INV-123",
  "lineItems": [              // Auto-populated from MRN
    {
      "productId": "PROD-001",
      "productName": "Steel Rod",
      "quantity": 95,           // From accepted qty
      "rate": 50,
      "amount": 4750,
      "discountType": "percentage",
      "discountValue": 2,
      "discountAmount": 95,
      "taxableAmount": 4655,
      "cgstRate": 9,
      "sgstRate": 9,
      "cgstAmount": 418.95,
      "sgstAmount": 418.95,
      "gstAmount": 837.90,
      "tdsRate": 1,
      "tdsAmount": 46.55,
      "totalAmount": 5492.90,
      "netAmount": 5446.35
    }
  ],
  "subtotal": 4750,
  "totalDiscount": 95,
  "totalTaxable": 4655,
  "totalGST": 837.90,
  "totalTDS": 46.55,
  "grandTotal": 5493 // After rounding
}
```

---

## 🎨 UI Components Created

### 1. MaterialReceiptFormEnhanced
**Location**: `/features/material-receipt/components/MaterialReceiptFormEnhanced.tsx`

**Features**:
- ✅ Mandatory document linking (Vehicle Entry OR Purchase Order)
- ✅ Auto-population of supplier and vehicle details
- ✅ Auto-loading of line items from source document
- ✅ Comprehensive line item table with QC fields
- ✅ Batch number and godown location tracking
- ✅ Real-time validation
- ✅ Keyboard shortcuts integration
- ✅ Form navigation with Enter key

### 2. PurchaseFormEnhanced
**Location**: `/features/purchases/components/PurchaseFormEnhanced.tsx`

**Features**:
- ✅ Optional document linking (MRN or PO)
- ✅ Auto-population from linked documents
- ✅ Enhanced line items with all tax columns
- ✅ Complete GST support (CGST/SGST/IGST)
- ✅ TDS calculation at line item level
- ✅ Discount management (percentage/amount)
- ✅ Automatic totals calculation
- ✅ Round-off handling
- ✅ Keyboard shortcuts integration
- ✅ Traditional Indian accounting UI

---

## 🔄 Integration Points

### APIs Updated
1. **Material Receipt API** (`materialReceiptApi.ts`)
   - Added `getMaterialReceiptByIdQuery`
   - Support for new linking fields

2. **Purchase API** (`purchasesApi.ts`)
   - Added `getPurchaseByIdQuery`
   - Support for comprehensive line items

3. **Vehicle Entry API** (`vehicleInApi.ts`)
   - Added alias `useGetVehicleEntriesQuery`

### Types Updated
1. **Global Types** (`app/types.d.ts`)
   - Added comprehensive `Purchase` interface
   - Added comprehensive `PurchaseLineItem` interface

2. **Material Receipt Types** (`features/material-receipt/types/materialReceiptTypes.ts`)
   - Added linking fields
   - Added `MaterialReceiptLineItem` interface
   - Added `MaterialReceiptFilters` interface

### Pages Updated
1. **MaterialReceiptEntryPage** - Now uses enhanced form
2. **PurchaseEntryPage** - Now uses enhanced form

---

## 📱 Features Summary

### Material Receipt
✅ Mandatory linking to Vehicle Entry or PO  
✅ Auto-population from source documents  
✅ QC workflow support (accepted/rejected quantities)  
✅ Batch and expiry date tracking  
✅ Godown location management  
✅ Multi-line item support  
✅ Real-time validation  

### Purchase Bill
✅ Optional linking to MRN or PO  
✅ All GST columns (CGST, SGST, IGST)  
✅ TDS support with section codes  
✅ Discount management  
✅ Auto-calculation of all totals  
✅ Round-off handling  
✅ Batch and inventory details  
✅ Comprehensive line items  

---

## 🚀 Business Benefits

1. **Complete Traceability**: Track from vehicle entry to final bill
2. **Data Accuracy**: Auto-population reduces manual errors
3. **QC Integration**: Quality control built into the workflow
4. **Tax Compliance**: Complete GST and TDS calculations
5. **Inventory Management**: Batch and location tracking
6. **Audit Trail**: Clear linking between all documents
7. **Efficiency**: Less manual data entry
8. **Flexibility**: Optional linking for different scenarios

---

## 📖 Usage Examples

### Scenario 1: Standard Flow (Vehicle → MRN → Bill)
1. Gate security creates Vehicle Entry
2. Warehouse creates Material Receipt linked to Vehicle Entry
3. QC team updates accepted/rejected quantities in MRN
4. Accounts creates Purchase Bill linked to MRN
5. All data flows automatically

### Scenario 2: PO-based Flow (PO → MRN → Bill)
1. Purchase team creates Purchase Order
2. Warehouse creates Material Receipt linked to PO
3. QC updates quantities
4. Accounts creates Purchase Bill linked to MRN
5. Bill matches PO rates and quantities

### Scenario 3: Direct Entry (No MRN)
1. Supplier sends bill for services (no material receipt)
2. Accounts creates Purchase Bill without linking
3. Manual entry of all details
4. No material receipt required

---

## ⚙️ Configuration

### Line Items Configuration
All line item fields are configured in `utils/lineItemsConfig.ts`:
- GST rates and calculations
- TDS sections and rates
- Discount types
- Rounding rules

### Adjustment Types
Tax adjustment types configured in `utils/adjustmentTypesConfig.ts`

---

## 🔧 Technical Notes

### State Management
- Uses Redux Toolkit Query for API calls
- React Hook Form for form management
- Local state for UI interactions

### Validation
- Required field validation
- Number range validation
- Linking validation (ensures proper links)
- Line item validation

### Performance
- Auto-save disabled (manual save only)
- Debounced calculations
- Optimized re-renders with React.memo

---

## 📚 Related Documentation
- [Keyboard Shortcuts Guide](./KEYBOARD_SHORTCUTS_GUIDE.md)
- [UI Consistency Plan](./UI_CONSISTENCY_MODERNIZATION_PLAN.md)
- [Line Items Configuration](./utils/lineItemsConfig.ts)

---

**Version**: 1.0  
**Last Updated**: November 2025  
**Status**: ✅ Fully Implemented
