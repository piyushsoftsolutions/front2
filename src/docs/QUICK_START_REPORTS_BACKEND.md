# Quick Start: Backend Integration for Reports

## 🚀 5-Minute Setup Guide

This is a simplified guide to get your SmartKhata reports connected to your backend database.

---

## Step 1: Database Setup (2 minutes)

### **Option A: MySQL/PostgreSQL**

Run this SQL script to create the basic tables:

```sql
-- Create accounts table
CREATE TABLE accounts (
  id VARCHAR(50) PRIMARY KEY,
  code VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  group_name VARCHAR(100),
  opening_balance DECIMAL(15,2) DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create vouchers table
CREATE TABLE vouchers (
  id VARCHAR(50) PRIMARY KEY,
  voucher_number VARCHAR(50) UNIQUE NOT NULL,
  voucher_type VARCHAR(50) NOT NULL,
  voucher_date DATE NOT NULL,
  party_id VARCHAR(50),
  total_amount DECIMAL(15,2) NOT NULL,
  company_id VARCHAR(50),
  division_id VARCHAR(50),
  is_cancelled BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create voucher_items table
CREATE TABLE voucher_items (
  id VARCHAR(50) PRIMARY KEY,
  voucher_id VARCHAR(50) REFERENCES vouchers(id),
  account_id VARCHAR(50) REFERENCES accounts(id),
  debit_amount DECIMAL(15,2) DEFAULT 0,
  credit_amount DECIMAL(15,2) DEFAULT 0,
  narration TEXT
);

-- Create indexes for performance
CREATE INDEX idx_voucher_date ON vouchers(voucher_date);
CREATE INDEX idx_voucher_items_account ON voucher_items(account_id);
```

### **Option B: MongoDB**

```javascript
// No setup needed - MongoDB is schemaless
// Just ensure you have collections: accounts, vouchers, voucher_items
```

---

## Step 2: Backend API (3 minutes)

### **Create `/routes/reports.js`:**

```javascript
const express = require('express');
const router = express.Router();
const db = require('../db'); // Your database connection

// Trial Balance Endpoint
router.get('/trial-balance', async (req, res) => {
  try {
    const { fromDate, toDate } = req.query;
    
    const query = `
      SELECT 
        a.code AS accountCode,
        a.name AS account,
        a.group_name AS \`group\`,
        COALESCE(SUM(vi.debit_amount), 0) AS debit,
        COALESCE(SUM(vi.credit_amount), 0) AS credit
      FROM accounts a
      LEFT JOIN voucher_items vi ON a.id = vi.account_id
      LEFT JOIN vouchers v ON vi.voucher_id = v.id
      WHERE v.voucher_date BETWEEN ? AND ?
        AND v.is_cancelled = FALSE
      GROUP BY a.id, a.code, a.name, a.group_name
      HAVING ABS(debit - credit) > 0.01
      ORDER BY a.group_name, a.code
    `;
    
    const [rows] = await db.query(query, [fromDate, toDate]);
    
    const totals = {
      debit: rows.reduce((sum, r) => sum + parseFloat(r.debit), 0),
      credit: rows.reduce((sum, r) => sum + parseFloat(r.credit), 0),
    };
    
    res.json({
      data: rows,
      totals,
      difference: Math.abs(totals.debit - totals.credit),
      filters: { fromDate, toDate },
    });
    
  } catch (error) {
    console.error('Trial balance error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Stock Summary Endpoint
router.get('/stock-summary', async (req, res) => {
  try {
    const { asOnDate } = req.query;
    
    const query = `
      SELECT 
        si.code,
        si.name,
        si.group_name AS groupName,
        si.unit,
        si.opening_stock AS openingStock,
        COALESCE(SUM(CASE WHEN sm.movement_type = 'in' THEN sm.quantity ELSE 0 END), 0) AS totalIn,
        COALESCE(SUM(CASE WHEN sm.movement_type = 'out' THEN sm.quantity ELSE 0 END), 0) AS totalOut,
        (si.opening_stock + 
         COALESCE(SUM(CASE WHEN sm.movement_type = 'in' THEN sm.quantity ELSE -sm.quantity END), 0)) AS closingStock,
        COALESCE(AVG(sm.rate), 0) AS avgRate
      FROM stock_items si
      LEFT JOIN stock_movements sm ON si.id = sm.stock_item_id
      WHERE sm.movement_date <= ?
      GROUP BY si.id
      HAVING closingStock > 0
    `;
    
    const [rows] = await db.query(query, [asOnDate]);
    
    const data = rows.map(row => ({
      ...row,
      closingValue: row.closingStock * row.avgRate,
    }));
    
    const totalValue = data.reduce((sum, item) => sum + item.closingValue, 0);
    
    res.json({
      data,
      totalValue,
      totalItems: data.length,
    });
    
  } catch (error) {
    console.error('Stock summary error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Profit & Loss Endpoint
router.get('/profit-loss', async (req, res) => {
  try {
    const { fromDate, toDate } = req.query;
    
    const query = `
      SELECT 
        ag.nature,
        ag.name AS groupName,
        a.name AS accountName,
        SUM(vi.credit_amount - vi.debit_amount) AS amount
      FROM voucher_items vi
      JOIN accounts a ON vi.account_id = a.id
      JOIN account_groups ag ON a.group_id = ag.id
      JOIN vouchers v ON vi.voucher_id = v.id
      WHERE v.voucher_date BETWEEN ? AND ?
        AND ag.nature IN ('income', 'expense')
        AND v.is_cancelled = FALSE
      GROUP BY ag.nature, ag.name, a.name
      ORDER BY ag.nature, ag.name
    `;
    
    const [rows] = await db.query(query, [fromDate, toDate]);
    
    const income = rows.filter(r => r.nature === 'income');
    const expenses = rows.filter(r => r.nature === 'expense');
    
    const totalIncome = income.reduce((sum, i) => sum + parseFloat(i.amount), 0);
    const totalExpense = expenses.reduce((sum, e) => sum + Math.abs(parseFloat(e.amount)), 0);
    
    res.json({
      income,
      expenses,
      totalIncome,
      totalExpense,
      netProfit: totalIncome - totalExpense,
      netLoss: totalIncome < totalExpense ? totalExpense - totalIncome : 0,
    });
    
  } catch (error) {
    console.error('P&L error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
```

### **Register Routes in `app.js` or `server.js`:**

```javascript
const reportsRoutes = require('./routes/reports');
app.use('/api/reports', reportsRoutes);
```

---

## Step 3: Frontend Usage (Already Done! ✅)

The frontend is already configured. Just use the hooks in your reports:

```typescript
import { useGetTrialBalanceQuery } from '../../features/reports/api/reportsApi';

export function TrialBalanceReport() {
  const { data, isLoading, error } = useGetTrialBalanceQuery({
    fromDate: '2024-01-01',
    toDate: '2024-12-31',
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading report</div>;

  return (
    <table>
      {data?.data.map(row => (
        <tr key={row.accountCode}>
          <td>{row.account}</td>
          <td>{row.debit}</td>
          <td>{row.credit}</td>
        </tr>
      ))}
    </table>
  );
}
```

---

## 🎯 Available Report Hooks

All these hooks are **ready to use** in your frontend:

```typescript
// Financial Reports
useGetTrialBalanceQuery()      // Trial Balance
useGetLedgerReportQuery()      // Ledger Report
useGetProfitLossQuery()        // P&L Statement
useGetBalanceSheetQuery()      // Balance Sheet
useGetCashFlowQuery()          // Cash Flow
useGetFundFlowQuery()          // Fund Flow

// Inventory Reports
useGetStockSummaryQuery()      // Stock Summary
useGetStockMovementQuery()     // Stock Movement
useGetReorderStatusQuery()     // Reorder Status

// GST & Tax Reports
useGetGSTReportQuery()         // GST Report
useGetTDSReportQuery()         // TDS Report

// Receivables/Payables
useGetOutstandingReportQuery() // Outstanding Report
useGetAgeingAnalysisQuery()    // Ageing Analysis

// Registers
useGetSalesRegisterQuery()     // Sales Register
useGetPurchaseRegisterQuery()  // Purchase Register
useGetDayBookQuery()           // Day Book
useGetCashBankBookQuery()      // Cash/Bank Book

// Others
useGetBankReconciliationQuery() // Bank Reconciliation
useGetCostCentreReportQuery()  // Cost Centre Report
useGetGroupSummaryQuery()      // Group Summary
useGetRatioAnalysisQuery()     // Ratio Analysis
```

---

## 🔥 Lazy Loading (On-Demand)

For reports that should only load when the user clicks "Generate":

```typescript
import { useLazyGetTrialBalanceQuery } from '../../features/reports/api/reportsApi';

export function TrialBalanceReport() {
  const [trigger, { data, isLoading }] = useLazyGetTrialBalanceQuery();

  const handleGenerate = () => {
    trigger({
      fromDate: '2024-01-01',
      toDate: '2024-12-31',
    });
  };

  return (
    <div>
      <button onClick={handleGenerate}>Generate Report</button>
      {data && <ReportTable data={data} />}
    </div>
  );
}
```

---

## 📦 Sample Data for Testing

Insert this sample data to test your reports:

```sql
-- Sample Accounts
INSERT INTO accounts (id, code, name, group_name, opening_balance) VALUES
('ACC-001', '1001', 'Cash in Hand', 'Cash', 50000),
('ACC-002', '1002', 'Bank - SBI', 'Bank Accounts', 250000),
('ACC-003', '2001', 'Sales Account', 'Sales Accounts', 0),
('ACC-004', '3001', 'Purchase Account', 'Purchase Accounts', 0),
('ACC-005', '4001', 'Salary Expenses', 'Direct Expenses', 0);

-- Sample Vouchers
INSERT INTO vouchers (id, voucher_number, voucher_type, voucher_date, total_amount) VALUES
('V-001', 'INV-001', 'sales', '2024-01-15', 100000),
('V-002', 'PI-001', 'purchase', '2024-01-20', 60000),
('V-003', 'PAY-001', 'payment', '2024-01-25', 30000);

-- Sample Voucher Items
INSERT INTO voucher_items (id, voucher_id, account_id, debit_amount, credit_amount) VALUES
('VI-001', 'V-001', 'ACC-001', 100000, 0),
('VI-002', 'V-001', 'ACC-003', 0, 100000),
('VI-003', 'V-002', 'ACC-004', 60000, 0),
('VI-004', 'V-002', 'ACC-002', 0, 60000),
('VI-005', 'V-003', 'ACC-005', 30000, 0),
('VI-006', 'V-003', 'ACC-001', 0, 30000);
```

---

## ✅ Testing Checklist

1. **Database Setup:**
   - [ ] Tables created
   - [ ] Indexes added
   - [ ] Sample data inserted

2. **Backend API:**
   - [ ] Routes file created
   - [ ] Routes registered in app
   - [ ] Server running (e.g., `http://localhost:3001`)

3. **Frontend:**
   - [ ] `NEXT_PUBLIC_API_URL` environment variable set
   - [ ] Reports API already in Redux store ✅
   - [ ] Report component using hooks

4. **Testing:**
   - [ ] Test with Postman: `GET http://localhost:3001/api/reports/trial-balance?fromDate=2024-01-01&toDate=2024-12-31`
   - [ ] Check browser Network tab
   - [ ] Verify data shows in report UI

---

## 🔧 Troubleshooting

### **Issue: "Network Error" or "Failed to fetch"**

**Solution:**
- Check if backend is running
- Verify `NEXT_PUBLIC_API_URL` environment variable
- Check CORS settings on backend:
  ```javascript
  const cors = require('cors');
  app.use(cors());
  ```

### **Issue: "Empty data array"**

**Solution:**
- Check database has data
- Verify date range in query
- Check SQL query returns results in MySQL Workbench

### **Issue: "500 Internal Server Error"**

**Solution:**
- Check backend console for errors
- Verify database connection
- Add error logging:
  ```javascript
  console.error('Error details:', error);
  ```

---

## 🎉 You're All Set!

Your SmartKhata ERP now has:
- ✅ Complete backend API infrastructure
- ✅ Ready-to-use frontend hooks
- ✅ 20+ report types
- ✅ Real-time data from database
- ✅ Loading states and error handling
- ✅ Export and print capabilities

**Next:** Start building your backend endpoints for the reports you need most!

---

## 📚 Full Documentation

For complete details, database schemas, and advanced features, see:
- `/docs/BACKEND_REPORTS_INTEGRATION.md` - Complete integration guide
- `/docs/BACKEND_API_ENDPOINTS.md` - Company settings API docs

---

**Happy Coding! 🚀**
