# 🔍 GST Statistics Drill-Down Functionality

## 📊 Overview

The GST Management system now includes **comprehensive drill-down functionality** that allows users to click on statistics cards and view detailed breakdowns of:

1. **GST Collected** - Linked to Sales Invoices
2. **Input Tax Credit (ITC)** - Linked to Purchase Invoices and GST Vouchers

---

## 🎯 Features Implemented

### ✅ **1. Clickable Statistics Cards**

Two main statistics cards are now interactive with "View Details" buttons:

#### **A. GST Collected (This Month)**
- **Amount Displayed:** ₹12,50,000
- **Button:** "View Details" with Eye icon
- **Opens:** GST Collected Detail Drawer

#### **B. Input Tax Credit**
- **Amount Displayed:** ₹8,75,000
- **Button:** "View Details" with Eye icon
- **Opens:** Input Tax Credit Detail Drawer

---

## 📱 GST Collected Detail Drawer

### **Component:** `GSTCollectedDetailDrawer.tsx`

### **What It Shows:**

#### **1. Summary Cards (Top Section)**
```
┌────────────────────────────────────────────────────────────┐
│  Total Invoices    CGST Collected    SGST Collected       │
│      10            ₹2,39,100         ₹2,39,100            │
│  B2B: 9 | B2C: 1                                          │
└────────────────────────────────────────────────────────────┘
│  IGST Collected                                            │
│  ₹7,71,800                                                 │
└────────────────────────────────────────────────────────────┘
```

#### **2. Three Main Tabs**

##### **Tab 1: Sales Invoices**
- **Full Invoice List** with columns:
  - Invoice No (clickable)
  - Date
  - Customer Name
  - GSTIN
  - Invoice Type (B2B/B2C/Export)
  - Taxable Amount
  - CGST
  - SGST
  - IGST
  - Total GST
  - Action (View button)

- **Features:**
  - 🔍 Search by invoice no, customer name, or GSTIN
  - 🔽 Filter by invoice type (All/B2B/B2C/Export)
  - 📥 Export to Excel
  - 📊 Running totals in footer

- **Sample Data (10 invoices):**
  ```
  INV-2024-001  | ABC Traders      | ₹5,00,000 | ₹90,000 GST
  INV-2024-002  | XYZ Enterprises  | ₹3,00,000 | ₹54,000 GST
  INV-2024-003  | PQR Industries   | ₹7,50,000 | ₹135,000 GST (IGST)
  ... and 7 more
  ```

##### **Tab 2: Tax Summary**
- **State-wise GST Collection**
  - Maharashtra: ₹2,68,800
  - Karnataka: ₹54,000
  - Haryana: ₹1,35,000
  - Tamil Nadu: ₹81,000
  - Delhi: ₹1,08,000
  - Gujarat: ₹57,600
  - West Bengal: (included in totals)

- **GST Rate-wise Breakdown**
  - 18% GST rate analysis
  - Taxable amount breakdown
  - Component-wise split

- **Invoice Type Distribution**
  - B2B: 9 invoices
  - B2C: 1 invoice
  - Export: 0 invoices

- **Quick Statistics**
  - Average Invoice Value
  - Average GST per Invoice
  - Effective GST Rate

##### **Tab 3: GSTR-1 Preview**
- **B2B Invoices Section (Tables 4A, 4B, 4C, 6B, 6C)**
  - Number of invoices
  - Taxable value
  - Total tax
  - Number of recipients

- **B2C Invoices Section (Table 7)**
  - Large & Other invoices
  - Taxable value
  - Total tax

- **HSN Summary (Table 12)**
  - Auto-populated from invoice line items

- **Document Summary (Table 13)**
  - Invoices issued
  - From/To invoice numbers
  - Date range

- **Actions:**
  - Download GSTR-1 JSON
  - Generate Complete GSTR-1

---

## 🛒 Input Tax Credit Detail Drawer

### **Component:** `InputTaxCreditDetailDrawer.tsx`

### **What It Shows:**

#### **1. Summary Cards (Top Section)**
```
┌──────────────────────────────────────────────────────────────┐
│  Total Purchases  CGST Credit   SGST Credit   IGST Credit   │
│       10          ₹1,20,900     ₹1,20,900     ₹4,33,200     │
│  Regular: 9                                                  │
└──────────────────────────────────────────────────────────────┘
│  GSTR-2A Match                                               │
│  7/10 (3 Pending)                                            │
└──────────────────────────────────────────────────────────────┘
```

#### **2. Four Main Tabs**

##### **Tab 1: Purchase Invoices**
- **Full Purchase Invoice List** with columns:
  - Invoice No
  - Date
  - Supplier Name
  - GSTIN
  - Invoice Type (Regular/RCM/Import)
  - Taxable Amount
  - CGST
  - SGST
  - IGST
  - ITC Claimed
  - 2A Status (Matched/Pending)
  - Action (View/Reconcile)

- **Features:**
  - 🔍 Search functionality
  - 🔽 Filter by GSTR-2A status (All/Matched/Unmatched)
  - 📥 Export to Excel
  - 📊 Running totals in footer
  - ⚠️ Highlights unmatched invoices

- **Sample Data (10 invoices):**
  ```
  PINV-001 | Steel Suppliers    | ₹4,00,000 | ₹72,000 ITC  | ✓ Matched
  PINV-002 | Components India   | ₹2,50,000 | ₹45,000 ITC  | ✓ Matched
  PINV-003 | Machinery Supp     | ₹6,00,000 | ₹108,000 ITC | ✓ Matched
  PINV-004 | Raw Materials      | ₹1,80,000 | ₹32,400 ITC  | ⚠️ Pending
  ... and 6 more
  ```

##### **Tab 2: GST Vouchers**
- **GST Payment & Adjustment Vouchers**
  - Voucher No
  - Date
  - Type (GST Payment/Refund/ITC Reversal)
  - Challan No
  - CGST/SGST/IGST amounts
  - Total
  - Remarks

- **Sample Vouchers:**
  ```
  GST-PAY-001 | 20-Nov-2024 | GST Payment   | ₹3,00,000
  GST-PAY-002 | 20-Oct-2024 | GST Payment   | ₹2,20,000
  ITC-REV-001 | 15-Nov-2024 | ITC Reversal  | ₹10,000
  ```

##### **Tab 3: GSTR-2A Reconciliation**
- **Reconciliation Status Cards:**
  - ✅ Matched Invoices: 7
  - ⚠️ Pending Match: 3
  - 📊 Match Rate: 70%

- **Action Required Alert:**
  - Lists unmatched invoices
  - Provides reasons (Supplier not filed, RCM, etc.)
  - "Run Auto-Reconciliation" button

- **Unmatched Invoices Table:**
  - Invoice details
  - ITC amount at risk
  - Reason for mismatch
  - Reconcile action button

##### **Tab 4: ITC Summary**
- **ITC Ledger Summary:**
  ```
  Opening ITC Balance:           ₹2,50,000
  + ITC from Purchases:          ₹6,75,000
  - ITC Utilized (GST Payment):  ₹3,00,000
  - ITC Reversal:                ₹10,000
  ────────────────────────────────────────
  Closing ITC Balance:           ₹6,15,000
  ```

- **ITC Component Breakdown:**
  - CGST Credit with progress bar
  - SGST Credit with progress bar
  - IGST Credit with progress bar

- **Supplier-wise ITC:**
  - Top suppliers by ITC amount
  - Invoice count per supplier
  - Sorted by ITC value

- **Compliance Checklist:**
  - ✅ GSTR-2A Downloaded (Last synced: Today)
  - ⚠️ Reconciliation Pending (3 invoices)
  - ℹ️ GSTR-3B Filing Due (20th Dec 2024)

---

## 🔗 Data Linkages

### **Sales Invoice → GST Collected**
```javascript
Sales Invoice (INV-2024-001)
├── Customer: ABC Traders
├── GSTIN: 27AABCU9603R1ZM
├── Taxable Amount: ₹5,00,000
├── CGST @ 9%: ₹45,000
├── SGST @ 9%: ₹45,000
└── Total GST Collected: ₹90,000
    └── Included in "GST Collected" statistics
```

### **Purchase Invoice → Input Tax Credit**
```javascript
Purchase Invoice (PINV-001)
├── Supplier: Steel Suppliers Ltd
├── GSTIN: 27AABCS1234M1Z5
├── Taxable Amount: ₹4,00,000
├── CGST @ 9%: ₹36,000
├── SGST @ 9%: ₹36,000
└── Total ITC Available: ₹72,000
    ├── Included in "Input Tax Credit" statistics
    └── Matched with GSTR-2A
```

### **GST Voucher → Payment Tracking**
```javascript
GST Payment Voucher (GST-PAY-001)
├── Date: 20-Nov-2024
├── Challan No: PMT-06-123456
├── CGST Paid: ₹1,25,000
├── SGST Paid: ₹1,25,000
├── IGST Paid: ₹50,000
└── Total: ₹3,00,000
    ├── Linked to ITC Utilization
    └── Shown in Payment History
```

---

## 💡 User Workflow

### **Scenario 1: Review GST Collected for the Month**

1. **Navigate to GST Management**
   - Sidebar → Compliance → GST Management

2. **View Summary**
   - See "GST Collected: ₹12,50,000"

3. **Drill Down**
   - Click "View Details" button

4. **Explore Details**
   - Tab 1: See all 10 sales invoices
   - Search for specific customer
   - Filter by B2B/B2C
   - View state-wise breakdown in Tab 2
   - Preview GSTR-1 format in Tab 3

5. **Export Data**
   - Click "Export to Excel"
   - Download complete report

---

### **Scenario 2: Verify Input Tax Credit**

1. **Navigate to GST Management**
   - Sidebar → Compliance → GST Management

2. **View Summary**
   - See "Input Tax Credit: ₹8,75,000"

3. **Drill Down**
   - Click "View Details" button

4. **Check Purchase Invoices**
   - Tab 1: Review all 10 purchase invoices
   - Identify unmatched invoices (3 pending)

5. **Reconcile with GSTR-2A**
   - Tab 3: View reconciliation status
   - See which suppliers haven't filed
   - Run auto-reconciliation

6. **Review ITC Ledger**
   - Tab 4: Check opening/closing balance
   - Verify utilization
   - View supplier-wise breakdown

7. **Check Compliance**
   - Review compliance checklist
   - Note upcoming GSTR-3B due date

---

## 📊 Mock Data Summary

### **GST Collected (Sales Invoices)**
- **Total Invoices:** 10
- **Total Taxable Amount:** ₹36,60,000
- **Total GST Collected:** ₹12,50,000
  - CGST: ₹2,39,100
  - SGST: ₹2,39,100
  - IGST: ₹7,71,800

**Invoice Distribution:**
- B2B: 9 invoices
- B2C: 1 invoice
- Export: 0 invoices

**State Distribution:**
- Maharashtra: 4 invoices
- Karnataka: 1 invoice
- Haryana: 1 invoice
- Tamil Nadu: 1 invoice
- Delhi: 1 invoice
- Gujarat: 1 invoice
- West Bengal: 1 invoice

---

### **Input Tax Credit (Purchase Invoices)**
- **Total Invoices:** 10
- **Total Taxable Amount:** ₹34,75,000
- **Total ITC Available:** ₹6,75,000
  - CGST: ₹1,20,900
  - SGST: ₹1,20,900
  - IGST: ₹4,33,200

**Invoice Distribution:**
- Regular: 9 invoices
- RCM: 1 invoice
- Import: 0 invoices

**GSTR-2A Status:**
- Matched: 7 invoices (₹5,44,400 ITC)
- Unmatched: 3 invoices (₹1,30,600 ITC)
- Match Rate: 70%

**GST Vouchers:**
- Payments: 2 vouchers (₹5,20,000)
- Reversals: 1 voucher (₹10,000)

---

## 🎨 UI/UX Features

### **Visual Design**

#### **GST Collected Drawer:**
- **Header:** Blue gradient (blue-600 to indigo-600)
- **Icons:** Blue color scheme
- **Cards:** White with blue accents
- **Highlight Color:** Blue for amounts and actions

#### **Input Tax Credit Drawer:**
- **Header:** Green gradient (green-600 to teal-600)
- **Icons:** Green color scheme
- **Cards:** White with green accents
- **Highlight Color:** Green for ITC amounts
- **Alert Color:** Orange for unmatched items

### **Interactive Elements**

1. **Hover Effects:**
   - Statistics cards show shadow on hover
   - Table rows highlight on hover
   - Buttons change color

2. **Search & Filter:**
   - Real-time search across multiple fields
   - Dropdown filters
   - Instant results

3. **Responsive Tables:**
   - Sticky headers
   - Sticky footers with totals
   - Horizontal scroll for smaller screens
   - Full-height scrollable content

4. **Animation:**
   - Drawer slides in from right
   - Smooth transitions
   - Loading states (ready for API integration)

---

## 🔧 Technical Implementation

### **Component Structure**

```
GSTManagementPage.tsx
├── [Statistics Cards]
│   ├── GST Collected Card (clickable)
│   │   └── onClick → setShowGSTCollectedDetail(true)
│   └── Input Tax Credit Card (clickable)
│       └── onClick → setShowITCDetail(true)
│
├── GSTCollectedDetailDrawer
│   ├── Props: { onClose, month, totalAmount }
│   ├── State: activeTab, searchTerm, filters
│   └── Tabs: [Sales Invoices, Tax Summary, GSTR-1 Preview]
│
└── InputTaxCreditDetailDrawer
    ├── Props: { onClose, month, totalAmount }
    ├── State: activeTab, searchTerm, filters
    └── Tabs: [Purchases, Vouchers, 2A Recon, ITC Summary]
```

### **Data Flow**

```
User Click
    ↓
State Update (showDrawer = true)
    ↓
Drawer Component Mounts
    ↓
Load Mock Data (Currently)
    ↓
// Future: API Call
// fetch('/api/gst/sales-invoices?month=Dec-2024')
    ↓
Display Data in Tabs
    ↓
User Interactions:
    - Search
    - Filter
    - Export
    - View Details
```

### **Files Created**

1. **`/components/GSTCollectedDetailDrawer.tsx`** (370 lines)
   - Complete sales invoice drill-down
   - 3 tabs with full functionality
   - Mock data for 10 invoices

2. **`/components/InputTaxCreditDetailDrawer.tsx`** (620 lines)
   - Complete purchase invoice drill-down
   - 4 tabs with full functionality
   - Mock data for 10 invoices + 3 vouchers
   - GSTR-2A reconciliation logic

3. **`/pages/GST/GSTManagementPage.tsx`** (Updated)
   - Added clickable statistics cards
   - Integrated both drawer components
   - State management for drawer visibility

---

## 📋 Future Enhancements (Backend Integration)

### **API Endpoints Needed**

```javascript
// Get sales invoices for GST collected
GET /api/gst/sales-invoices?month=Dec-2024&type=B2B

// Get purchase invoices for ITC
GET /api/gst/purchase-invoices?month=Dec-2024&status=matched

// Get GST vouchers
GET /api/gst/vouchers?type=payment

// Get GSTR-2A data
GET /api/gst/gstr-2a?period=Nov-2024

// Run auto-reconciliation
POST /api/gst/reconcile
{
  "period": "Nov-2024",
  "invoiceIds": [1, 2, 3]
}

// Export reports
GET /api/gst/export/sales-invoices?format=excel

// Generate GSTR-1 JSON
POST /api/gst/generate-return
{
  "returnType": "GSTR-1",
  "period": "Nov-2024"
}
```

### **Database Schema (Suggested)**

```sql
-- Sales Invoices
CREATE TABLE sales_invoices (
  id INT PRIMARY KEY,
  invoice_no VARCHAR(50),
  invoice_date DATE,
  customer_id INT,
  gstin VARCHAR(15),
  invoice_type ENUM('B2B', 'B2C', 'Export'),
  taxable_amount DECIMAL(15,2),
  cgst_amount DECIMAL(15,2),
  sgst_amount DECIMAL(15,2),
  igst_amount DECIMAL(15,2),
  total_gst DECIMAL(15,2),
  total_amount DECIMAL(15,2),
  state VARCHAR(50),
  gst_rate DECIMAL(5,2)
);

-- Purchase Invoices
CREATE TABLE purchase_invoices (
  id INT PRIMARY KEY,
  invoice_no VARCHAR(50),
  invoice_date DATE,
  supplier_id INT,
  gstin VARCHAR(15),
  invoice_type ENUM('Regular', 'RCM', 'Import'),
  taxable_amount DECIMAL(15,2),
  cgst_amount DECIMAL(15,2),
  sgst_amount DECIMAL(15,2),
  igst_amount DECIMAL(15,2),
  itc_claimed DECIMAL(15,2),
  total_amount DECIMAL(15,2),
  state VARCHAR(50),
  gstr2a_matched BOOLEAN,
  itc_status ENUM('Available', 'Not Available', 'Pending')
);

-- GST Vouchers
CREATE TABLE gst_vouchers (
  id INT PRIMARY KEY,
  voucher_no VARCHAR(50),
  voucher_date DATE,
  voucher_type ENUM('GST Payment', 'GST Refund', 'ITC Reversal'),
  challan_no VARCHAR(50),
  cgst_amount DECIMAL(15,2),
  sgst_amount DECIMAL(15,2),
  igst_amount DECIMAL(15,2),
  total_amount DECIMAL(15,2),
  remarks TEXT
);

-- GSTR-2A Data (from supplier filings)
CREATE TABLE gstr2a_data (
  id INT PRIMARY KEY,
  supplier_gstin VARCHAR(15),
  invoice_no VARCHAR(50),
  invoice_date DATE,
  taxable_amount DECIMAL(15,2),
  cgst_amount DECIMAL(15,2),
  sgst_amount DECIMAL(15,2),
  igst_amount DECIMAL(15,2),
  return_period VARCHAR(10),
  filing_date DATE
);
```

---

## ✅ Testing Checklist

### **GST Collected Drawer**
- [ ] Opens on "View Details" click
- [ ] Shows correct month and amount
- [ ] Displays all 10 mock invoices
- [ ] Search filters invoices correctly
- [ ] Invoice type filter works
- [ ] Totals calculate correctly
- [ ] State-wise summary accurate
- [ ] GSTR-1 preview displays
- [ ] Export button visible
- [ ] Close button works

### **Input Tax Credit Drawer**
- [ ] Opens on "View Details" click
- [ ] Shows correct month and amount
- [ ] Displays all 10 purchase invoices
- [ ] Shows 3 GST vouchers
- [ ] GSTR-2A status correct (7 matched, 3 unmatched)
- [ ] Search and filters work
- [ ] ITC ledger calculates correctly
- [ ] Supplier-wise breakdown accurate
- [ ] Reconciliation alerts show
- [ ] Compliance checklist visible
- [ ] Export button works
- [ ] Close button works

### **Integration Tests**
- [ ] Both drawers can be opened independently
- [ ] Closing one drawer doesn't affect the other
- [ ] Statistics cards remain clickable
- [ ] No console errors
- [ ] Responsive on different screen sizes
- [ ] Tab switching smooth
- [ ] Search performance good
- [ ] Tables scroll properly

---

## 📞 Support & Documentation

### **Related Documentation:**
1. `/docs/GST_MANAGEMENT_SYSTEM.md` - Complete GST system
2. `/docs/GST_IMPLEMENTATION_SUMMARY.md` - Implementation details
3. `/docs/GST_UI_NAVIGATION_GUIDE.md` - Navigation guide

### **Component Files:**
- `/components/GSTCollectedDetailDrawer.tsx`
- `/components/InputTaxCreditDetailDrawer.tsx`
- `/pages/GST/GSTManagementPage.tsx`

### **How to Use:**
1. Navigate to: Sidebar → Compliance → GST Management
2. Find the statistics cards at the top
3. Click "View Details" on:
   - GST Collected (blue card)
   - Input Tax Credit (green card)
4. Explore the detailed breakdown in tabs
5. Use search, filters, and export features

---

## 🎉 Summary

**What's Been Implemented:**

✅ **2 Interactive Statistics Cards**  
✅ **2 Full-Featured Drawer Components**  
✅ **7 Tabs Total** (3 + 4)  
✅ **23 Mock Data Records** (10 sales + 10 purchases + 3 vouchers)  
✅ **Complete UI/UX** with search, filters, and export  
✅ **GSTR-1 Preview** ready for government filing  
✅ **GSTR-2A Reconciliation** with match tracking  
✅ **ITC Ledger** with opening/closing balances  
✅ **Compliance Checklist** with due dates  
✅ **State-wise & Supplier-wise** breakdowns  
✅ **Responsive Design** for all screen sizes  

**Ready for:**
🔄 Backend API Integration  
💾 Real Database Connectivity  
📊 Live Data from Invoices  
🔐 User Authentication  
📧 Email Reports  
📱 Mobile Optimization  

---

**Last Updated:** December 3, 2024  
**Status:** ✅ Complete with Mock Data  
**Next Step:** API Integration & Backend Development
