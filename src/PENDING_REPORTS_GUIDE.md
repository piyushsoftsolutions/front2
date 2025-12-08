# 📊 SmartKhata Pending Reports & Pendency Tracking Guide

## 🎯 Overview
This guide shows you where to find pending reports for Sales Orders, Purchase Orders, Inward/Outward integrations, and other pendencies in your SmartKhata ERP system.

---

## 📍 Where to Find Pending Reports

### 1. **Sales Order Pendencies** 🛍️

#### **Sales Order to Invoice Utility** (Recommended)
- **Path**: `/sales-orders/to-invoice`
- **Access**: 
  - Sidebar: Sales & Invoicing → Sales Orders → "Order to Invoice" button
  - Global Search: `Ctrl+K` → Type "Sales Order → Invoice"
- **Features**:
  - ✅ View all confirmed sales orders with pending items
  - ✅ See ordered vs billed quantities
  - ✅ Track pending quantities for each product
  - ✅ Convert pending orders to invoices
  - ✅ Filter by customer
  - ✅ Real-time pendency calculations

#### **Sales Orders List Page**
- **Path**: `/sales-orders`
- **Features**:
  - View orders by status (Pending, Confirmed, Completed)
  - Filter and search capabilities
  - Quick access to conversion utility

---

### 2. **Purchase Order Pendencies** 🛒

#### **Purchase Orders Module**
- **Path**: `/purchase-orders`
- **Status**: Currently basic implementation
- **Recommended Enhancement**: Create "Purchase Order → Bill" utility similar to Sales Order utility

**What You Need:**
```
Similar to Sales Order to Invoice:
├── View pending purchase orders
├── Track ordered vs received quantities
├── Convert to purchase bills
└── Material receipt integration
```

---

### 3. **Inventory Pendencies** (READY!)
Navigate to: **Reports → Inventory Reports**

##### **A. Stock Movement Report**
- **Report ID**: `stock-movement`
- **Purpose**: Track inward and outward movements
- **Features**:
  - Opening stock
  - Inward entries (purchases, returns received)
  - Outward entries (sales, returns given)
  - Closing stock
  - Period-wise analysis

##### **B. Reorder Status Report**
- **Report ID**: `reorder-status`
- **Purpose**: Items needing reordering (pendency indicator)
- **Features**:
  - Items below reorder level
  - Current stock vs minimum stock
  - Suggested reorder quantities
  - Priority-based ordering

##### **C. Godown Summary Report**
- **Report ID**: `godown-summary`
- **Purpose**: Location-wise stock tracking
- **Features**:
  - Warehouse/location-wise stock
  - Pending transfers
  - Stock availability by location

##### **D. Stock Summary Report**
- **Report ID**: `stock-summary`
- **Purpose**: Overall stock position
- **Features**:
  - Quantity and value
  - Stock-in-hand
  - Pending orders impact

##### **E. Ageing Analysis Report (Inventory)**
- **Report ID**: `ageing-analysis`
- **Purpose**: Inventory holding period analysis
- **Features**:
  - Age-wise stock analysis (0-30, 31-60, 61-90, 91-180, 180+ days)
  - Slow-moving items identification
  - Fast-moving items tracking
  - Dead stock alerts
  - Item-wise detailed ageing
  - Movement analysis with recommendations
  - Visual charts (bar charts & pie charts)
  - Stock value by age bracket

---

### 4. **Outstanding & Receivables** 💰

#### **Outstanding Report**
- **Path**: Reports → Accounting Reports → Outstanding Report ✅ FIXED!
- **Report ID**: `outstanding-report`
- **Features**:
  - Outstanding invoices (pending payments)
  - Receivables from customers
  - Payables to suppliers
  - Due date tracking
  - Real-time balance tracking

#### **Ageing Analysis Report (Accounts)**
- **Path**: Reports → Accounting Reports → Ageing Analysis ✅ FIXED!
- **Report ID**: `ageing-report`
- **Features**:
  - 0-30 days outstanding
  - 31-60 days outstanding
  - 61-90 days outstanding
  - 91-180 days outstanding
  - 180+ days outstanding
  - Customer/supplier-wise breakdown
  - Visual charts and analytics

---

### 5. **Material Receipt Tracking** 📥

#### **Material Receipt Module**
- **Path**: `/material-receipt`
- **Purpose**: Track inward stock against purchase orders
- **Pending Integration**: Link to purchase order pendencies

---

### 6. **Delivery Challan Tracking** 📤

#### **Delivery Challan Module**
- **Path**: `/delivery-challans`
- **Purpose**: Track outward deliveries against sales orders
- **Pending Integration**: Link to sales order pendencies

---

## 🔍 How to Access Reports

### Method 1: Sidebar Navigation
```
Dashboard → Reports → Select Category → Choose Report
```

### Method 2: Global Menu Search (Fastest! ⚡)
```
Press: Ctrl+K (Windows/Linux) or Cmd+K (Mac)
Type: Report name (e.g., "stock movement", "outstanding")
Hit: Enter
```

### Method 3: Direct URL
```
Navigate to: /reports
Select category and report
```

---

## 📋 Report Categories Available

### 🏦 Financial Reports
- Trial Balance
- Profit & Loss
- Balance Sheet
- Cash Flow Statement
- Fund Flow Statement
- Ratio Analysis

### 📦 Inventory Reports
- Stock Summary
- Godown Summary
- **Stock Movement** ← Inward/Outward tracking
- Stock Group Summary
- Batch-Wise Summary
- **Reorder Status** ← Pending reorders
- **Ageing Analysis** ← Inventory holding period

### 📊 Accounting Reports
- Day Book
- Ledger
- Group Summary
- Cash/Bank Book
- Receipts & Payments
- Contra Register
- Journal Register
- Sales & Purchase Register
- **Outstanding Report** ← Receivables & Payables ✅ NOW AVAILABLE!
- **Ageing Analysis** ← Age-wise outstanding ✅ NOW AVAILABLE!

### 📜 Statutory Reports
- GST Summary
- GSTR-1, GSTR-2, GSTR-3B
- HSN/SAC Summary
- TDS/TCS Reports
- e-Way Bill Report

### 🏧 Banking Reports
- Bank Reconciliation (BRS)
- Cheque Register
- Deposit Slip
- Payment Advice

### 📈 MIS Reports
- Cost Centre Reports
- Cost Category Summary
- Budget Variance Report
- Scenario Management

### 🔍 Audit Reports
- Audit Trail
- Verification Reports
- Voucher Types Analysis

---

## 🚀 Quick Access for Common Pendencies

### For Sales Team:
```
1. Pending Sales Orders → /sales-orders (filter: confirmed/pending)
2. Order to Invoice → /sales-orders/to-invoice ⭐ BEST
3. Outstanding Invoices → Reports → Outstanding Report
4. Ageing Analysis → Reports → Ageing Analysis
```

### For Purchase Team:
```
1. Pending Purchase Orders → /purchase-orders
2. Material Receipt → /material-receipt
3. Supplier Outstanding → Reports → Outstanding Report
```

### For Warehouse Team:
```
1. Stock Movement → Reports → Stock Movement Report
2. Reorder Status → Reports → Reorder Status Report
3. Godown Summary → Reports → Godown Summary
4. Delivery Challans → /delivery-challans
```

### For Accounts Team:
```
1. Outstanding → Reports → Outstanding Report
2. Ageing Analysis → Reports → Ageing Analysis
3. Bank Reconciliation → Reports → Bank Reconciliation
4. GST Reports → Reports → Statutory → GST Reports
```

---

## ⚡ Recommended Enhancements

### High Priority:
1. **✅ COMPLETED**: Sales Order to Invoice Utility
2. **🔄 TODO**: Purchase Order to Bill Utility
3. **🔄 TODO**: Pending Orders Dashboard Widget
4. **🔄 TODO**: Integrated Pendency Report (All modules)

### Medium Priority:
1. **🔄 TODO**: Material Receipt vs Purchase Order Report
2. **🔄 TODO**: Delivery Challan vs Sales Order Report
3. **🔄 TODO**: Stock Transfer Pendencies
4. **🔄 TODO**: Quality Check Pendencies

---

## 💡 Pro Tips

### Tip 1: Use Global Search
The fastest way to access any report:
```
Ctrl+K → Type report name → Enter
```

### Tip 2: Bookmark Frequently Used Reports
Add these to your browser bookmarks:
- Sales Order to Invoice: `/sales-orders/to-invoice`
- Outstanding Report: `/reports` (then select Outstanding)
- Stock Movement: `/reports` (then select Stock Movement)

### Tip 3: Filter and Export
All reports support:
- Date range filtering
- Excel/PDF export
- Print functionality
- Drill-down capabilities

### Tip 4: Dashboard Widgets
Key metrics are available on the main dashboard:
- `/` (Dashboard home)
- Quick counts for pending items
- Recent transactions

---

## 🎯 Summary Table

| Pendency Type | Location | Module | Status |
|--------------|----------|--------|--------|
| **Sales Order → Invoice** | `/sales-orders/to-invoice` | Sales | ✅ Ready |
| **Purchase Order → Bill** | `/purchase-orders` | Purchase | 🔄 Basic |
| **Stock Movement (Inward/Outward)** | Reports → Inventory | Inventory | ✅ Ready |
| **Outstanding Invoices** | Reports → Accounting | Accounts | ✅ Ready |
| **Reorder Pendencies** | Reports → Inventory | Inventory | ✅ Ready |
| **Material Receipt** | `/material-receipt` | Warehouse | ✅ Ready |
| **Delivery Challan** | `/delivery-challans` | Warehouse | ✅ Ready |
| **Ageing Analysis** | Reports → Inventory/Accounts | Multiple | ✅ Ready |

---

## 📞 Need Help?

### Help Center
- Press `Ctrl+Shift+H` to open Help Center
- Video tutorials available for each module
- Contextual help on each page

### Global Menu Search
- Press `Ctrl+K` to search all features
- Type keywords like "pending", "outstanding", "report"

---

## 🔮 Future Enhancements Roadmap

### Phase 1 (Immediate):
- [ ] Purchase Order to Bill utility (mirror of Sales Order to Invoice)
- [ ] Unified Pendency Dashboard

### Phase 2 (Short-term):
- [ ] Automated reorder suggestions based on pendencies
- [ ] WhatsApp/Email alerts for critical pendencies
- [ ] Mobile app support for pendency tracking

### Phase 3 (Long-term):
- [ ] AI-based demand forecasting
- [ ] Automated order fulfillment workflows
- [ ] Supplier integration for auto-PO

---

**Last Updated**: November 24, 2024
**Version**: SmartKhata ERP v2.0
**Module**: Comprehensive Reporting & Pendency Tracking