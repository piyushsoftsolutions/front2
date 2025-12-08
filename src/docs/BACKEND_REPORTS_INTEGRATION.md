# Backend Reports Integration Guide

## 📊 Complete Guide: How to Derive Data into Reports from Backend

This comprehensive guide covers how to integrate backend data with your SmartKhata ERP reports system, including database design, API endpoints, frontend integration, and best practices.

---

## 🏗️ Architecture Overview

### **Current State:**
```
Reports Component → Mock Data (hardcoded)
```

### **Target State:**
```
Reports Component → RTK Query API → Backend API → Database → Real Data
```

---

## 📋 Table of Contents

1. [Database Design](#1-database-design)
2. [Backend API Endpoints](#2-backend-api-endpoints)
3. [Frontend API Layer (RTK Query)](#3-frontend-api-layer-rtk-query)
4. [Report Component Integration](#4-report-component-integration)
5. [Complete Example Implementation](#5-complete-example-implementation)
6. [Advanced Features](#6-advanced-features)
7. [Performance Optimization](#7-performance-optimization)

---

## 1. Database Design

### **1.1 Core Tables Needed for Reports**

```sql
-- ==================== LEDGER/ACCOUNTS ====================
CREATE TABLE accounts (
  id VARCHAR(50) PRIMARY KEY,
  code VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  group_id VARCHAR(50) REFERENCES account_groups(id),
  parent_id VARCHAR(50) REFERENCES accounts(id),
  opening_balance DECIMAL(15,2) DEFAULT 0,
  opening_balance_type ENUM('debit', 'credit') DEFAULT 'debit',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_group (group_id),
  INDEX idx_code (code)
);

CREATE TABLE account_groups (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  parent_id VARCHAR(50) REFERENCES account_groups(id),
  nature ENUM('asset', 'liability', 'income', 'expense') NOT NULL,
  affects_gross_profit BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE
);

-- ==================== VOUCHERS/TRANSACTIONS ====================
CREATE TABLE vouchers (
  id VARCHAR(50) PRIMARY KEY,
  voucher_number VARCHAR(50) UNIQUE NOT NULL,
  voucher_type ENUM('sales', 'purchase', 'payment', 'receipt', 'journal', 'contra', 'debit_note', 'credit_note') NOT NULL,
  voucher_date DATE NOT NULL,
  party_id VARCHAR(50) REFERENCES accounts(id),
  narration TEXT,
  total_amount DECIMAL(15,2) NOT NULL,
  company_id VARCHAR(50) REFERENCES companies(id),
  division_id VARCHAR(50) REFERENCES divisions(id),
  created_by VARCHAR(50) REFERENCES users(id),
  approved_by VARCHAR(50) REFERENCES users(id),
  approved_at TIMESTAMP,
  is_cancelled BOOLEAN DEFAULT FALSE,
  cancelled_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_date (voucher_date),
  INDEX idx_type (voucher_type),
  INDEX idx_company_division (company_id, division_id),
  INDEX idx_party (party_id)
);

CREATE TABLE voucher_items (
  id VARCHAR(50) PRIMARY KEY,
  voucher_id VARCHAR(50) REFERENCES vouchers(id) ON DELETE CASCADE,
  account_id VARCHAR(50) REFERENCES accounts(id),
  debit_amount DECIMAL(15,2) DEFAULT 0,
  credit_amount DECIMAL(15,2) DEFAULT 0,
  cost_centre_id VARCHAR(50) REFERENCES cost_centres(id),
  narration TEXT,
  line_number INT,
  INDEX idx_voucher (voucher_id),
  INDEX idx_account (account_id),
  INDEX idx_cost_centre (cost_centre_id)
);

-- ==================== INVENTORY ====================
CREATE TABLE stock_items (
  id VARCHAR(50) PRIMARY KEY,
  code VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  group_id VARCHAR(50) REFERENCES stock_groups(id),
  unit VARCHAR(50),
  opening_stock DECIMAL(15,3) DEFAULT 0,
  opening_value DECIMAL(15,2) DEFAULT 0,
  reorder_level DECIMAL(15,3) DEFAULT 0,
  godown_id VARCHAR(50) REFERENCES godowns(id),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_code (code),
  INDEX idx_group (group_id)
);

CREATE TABLE stock_movements (
  id VARCHAR(50) PRIMARY KEY,
  voucher_id VARCHAR(50) REFERENCES vouchers(id),
  stock_item_id VARCHAR(50) REFERENCES stock_items(id),
  movement_type ENUM('in', 'out', 'adjustment') NOT NULL,
  quantity DECIMAL(15,3) NOT NULL,
  rate DECIMAL(15,2) NOT NULL,
  amount DECIMAL(15,2) NOT NULL,
  godown_id VARCHAR(50) REFERENCES godowns(id),
  batch_number VARCHAR(100),
  movement_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_stock_item_date (stock_item_id, movement_date),
  INDEX idx_voucher (voucher_id),
  INDEX idx_godown (godown_id)
);

-- ==================== COST CENTRES ====================
CREATE TABLE cost_centres (
  id VARCHAR(50) PRIMARY KEY,
  code VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  is_active BOOLEAN DEFAULT TRUE
);

-- ==================== COMPANIES & DIVISIONS ====================
CREATE TABLE companies (
  id VARCHAR(50) PRIMARY KEY,
  code VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE divisions (
  id VARCHAR(50) PRIMARY KEY,
  code VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  company_id VARCHAR(50) REFERENCES companies(id),
  is_active BOOLEAN DEFAULT TRUE
);

-- ==================== BANK RECONCILIATION ====================
CREATE TABLE bank_reconciliation (
  id VARCHAR(50) PRIMARY KEY,
  voucher_id VARCHAR(50) REFERENCES vouchers(id),
  bank_account_id VARCHAR(50) REFERENCES accounts(id),
  cheque_number VARCHAR(50),
  cheque_date DATE,
  is_cleared BOOLEAN DEFAULT FALSE,
  cleared_date DATE,
  bank_balance DECIMAL(15,2)
);

-- ==================== GST & TDS ====================
CREATE TABLE gst_transactions (
  id VARCHAR(50) PRIMARY KEY,
  voucher_id VARCHAR(50) REFERENCES vouchers(id),
  gstin VARCHAR(15),
  taxable_amount DECIMAL(15,2),
  cgst_amount DECIMAL(15,2),
  sgst_amount DECIMAL(15,2),
  igst_amount DECIMAL(15,2),
  gst_type ENUM('intra_state', 'inter_state'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tds_transactions (
  id VARCHAR(50) PRIMARY KEY,
  voucher_id VARCHAR(50) REFERENCES vouchers(id),
  pan_number VARCHAR(10),
  tds_section VARCHAR(20),
  tds_rate DECIMAL(5,2),
  gross_amount DECIMAL(15,2),
  tds_amount DECIMAL(15,2),
  net_amount DECIMAL(15,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 2. Backend API Endpoints

### **2.1 Trial Balance API**

```javascript
// routes/reports.js
const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const db = require('../db');

/**
 * GET /api/reports/trial-balance
 * Query params: fromDate, toDate, companyId, divisionId, isConsolidated
 */
router.get('/trial-balance', authenticateToken, async (req, res) => {
  try {
    const { fromDate, toDate, companyId, divisionId, isConsolidated } = req.query;
    const userId = req.user.id;

    // Build dynamic WHERE clause
    let whereConditions = ['v.created_by = ?'];
    let params = [userId];

    if (fromDate) {
      whereConditions.push('v.voucher_date >= ?');
      params.push(fromDate);
    }

    if (toDate) {
      whereConditions.push('v.voucher_date <= ?');
      params.push(toDate);
    }

    if (!isConsolidated && companyId) {
      whereConditions.push('v.company_id = ?');
      params.push(companyId);
    }

    if (!isConsolidated && divisionId) {
      whereConditions.push('v.division_id = ?');
      params.push(divisionId);
    }

    const whereClause = whereConditions.length > 0 
      ? 'WHERE ' + whereConditions.join(' AND ')
      : '';

    // Query to calculate trial balance
    const query = `
      SELECT 
        a.id,
        a.code AS account_code,
        a.name AS account_name,
        ag.name AS group_name,
        COALESCE(
          a.opening_balance + 
          CASE WHEN a.opening_balance_type = 'debit' 
            THEN SUM(vi.debit_amount - vi.credit_amount)
            ELSE SUM(vi.credit_amount - vi.debit_amount)
          END,
          a.opening_balance
        ) AS balance,
        CASE 
          WHEN COALESCE(
            a.opening_balance + 
            CASE WHEN a.opening_balance_type = 'debit' 
              THEN SUM(vi.debit_amount - vi.credit_amount)
              ELSE SUM(vi.credit_amount - vi.debit_amount)
            END,
            a.opening_balance
          ) >= 0 THEN 'debit' ELSE 'credit'
        END AS balance_type,
        SUM(vi.debit_amount) AS total_debit,
        SUM(vi.credit_amount) AS total_credit
      FROM accounts a
      LEFT JOIN account_groups ag ON a.group_id = ag.id
      LEFT JOIN voucher_items vi ON a.id = vi.account_id
      LEFT JOIN vouchers v ON vi.voucher_id = v.id
      ${whereClause}
      GROUP BY a.id, a.code, a.name, ag.name, a.opening_balance, a.opening_balance_type
      HAVING ABS(balance) > 0.01
      ORDER BY ag.name, a.code
    `;

    const [rows] = await db.query(query, params);

    // Transform data
    const trialBalance = rows.map(row => ({
      accountCode: row.account_code,
      account: row.account_name,
      group: row.group_name,
      debit: row.balance_type === 'debit' ? Math.abs(row.balance) : 0,
      credit: row.balance_type === 'credit' ? Math.abs(row.balance) : 0,
      totalDebit: row.total_debit || 0,
      totalCredit: row.total_credit || 0,
    }));

    // Calculate totals
    const totals = {
      debit: trialBalance.reduce((sum, item) => sum + item.debit, 0),
      credit: trialBalance.reduce((sum, item) => sum + item.credit, 0),
    };

    res.json({
      data: trialBalance,
      totals,
      difference: Math.abs(totals.debit - totals.credit),
      filters: { fromDate, toDate, companyId, divisionId, isConsolidated },
    });

  } catch (error) {
    console.error('Trial balance error:', error);
    res.status(500).json({ error: 'Failed to generate trial balance' });
  }
});

/**
 * GET /api/reports/ledger/:accountId
 */
router.get('/ledger/:accountId', authenticateToken, async (req, res) => {
  try {
    const { accountId } = req.params;
    const { fromDate, toDate } = req.query;
    const userId = req.user.id;

    // Get account details
    const [account] = await db.query(
      'SELECT * FROM accounts WHERE id = ? AND created_by = ?',
      [accountId, userId]
    );

    if (!account || account.length === 0) {
      return res.status(404).json({ error: 'Account not found' });
    }

    // Get ledger entries
    const query = `
      SELECT 
        v.voucher_date AS date,
        v.voucher_number,
        v.voucher_type,
        v.narration,
        vi.debit_amount AS debit,
        vi.credit_amount AS credit,
        vi.narration AS particular
      FROM voucher_items vi
      JOIN vouchers v ON vi.voucher_id = v.id
      WHERE vi.account_id = ?
        AND v.created_by = ?
        ${fromDate ? 'AND v.voucher_date >= ?' : ''}
        ${toDate ? 'AND v.voucher_date <= ?' : ''}
        AND v.is_cancelled = FALSE
      ORDER BY v.voucher_date ASC, v.voucher_number ASC
    `;

    const params = [accountId, userId];
    if (fromDate) params.push(fromDate);
    if (toDate) params.push(toDate);

    const [entries] = await db.query(query, params);

    // Calculate running balance
    let runningBalance = account[0].opening_balance;
    const ledgerEntries = entries.map(entry => {
      if (account[0].opening_balance_type === 'debit') {
        runningBalance += entry.debit - entry.credit;
      } else {
        runningBalance += entry.credit - entry.debit;
      }

      return {
        ...entry,
        balance: Math.abs(runningBalance),
        balanceType: runningBalance >= 0 ? 'debit' : 'credit',
      };
    });

    res.json({
      account: account[0],
      openingBalance: account[0].opening_balance,
      openingBalanceType: account[0].opening_balance_type,
      entries: ledgerEntries,
      closingBalance: Math.abs(runningBalance),
      closingBalanceType: runningBalance >= 0 ? 'debit' : 'credit',
    });

  } catch (error) {
    console.error('Ledger report error:', error);
    res.status(500).json({ error: 'Failed to generate ledger report' });
  }
});

/**
 * GET /api/reports/profit-loss
 */
router.get('/profit-loss', authenticateToken, async (req, res) => {
  try {
    const { fromDate, toDate, companyId, divisionId } = req.query;
    const userId = req.user.id;

    let whereConditions = ['v.created_by = ?'];
    let params = [userId];

    if (fromDate) {
      whereConditions.push('v.voucher_date >= ?');
      params.push(fromDate);
    }
    if (toDate) {
      whereConditions.push('v.voucher_date <= ?');
      params.push(toDate);
    }
    if (companyId) {
      whereConditions.push('v.company_id = ?');
      params.push(companyId);
    }
    if (divisionId) {
      whereConditions.push('v.division_id = ?');
      params.push(divisionId);
    }

    const whereClause = 'WHERE ' + whereConditions.join(' AND ');

    // Get income and expense accounts
    const query = `
      SELECT 
        ag.nature,
        ag.name AS group_name,
        a.name AS account_name,
        SUM(vi.credit_amount - vi.debit_amount) AS amount
      FROM voucher_items vi
      JOIN accounts a ON vi.account_id = a.id
      JOIN account_groups ag ON a.group_id = ag.id
      JOIN vouchers v ON vi.voucher_id = v.id
      ${whereClause}
        AND ag.nature IN ('income', 'expense')
        AND v.is_cancelled = FALSE
      GROUP BY ag.nature, ag.name, a.name
      ORDER BY ag.nature, ag.name, a.name
    `;

    const [rows] = await db.query(query, params);

    const income = rows.filter(r => r.nature === 'income');
    const expenses = rows.filter(r => r.nature === 'expense');

    const totalIncome = income.reduce((sum, item) => sum + parseFloat(item.amount), 0);
    const totalExpense = expenses.reduce((sum, item) => sum + Math.abs(parseFloat(item.amount)), 0);
    const netProfit = totalIncome - totalExpense;

    res.json({
      income,
      expenses,
      totalIncome,
      totalExpense,
      netProfit,
      netLoss: netProfit < 0 ? Math.abs(netProfit) : 0,
    });

  } catch (error) {
    console.error('P&L report error:', error);
    res.status(500).json({ error: 'Failed to generate P&L report' });
  }
});

/**
 * GET /api/reports/stock-summary
 */
router.get('/stock-summary', authenticateToken, async (req, res) => {
  try {
    const { asOnDate, groupId, godownId } = req.query;
    const userId = req.user.id;

    let whereConditions = ['si.created_by = ?'];
    let params = [userId];

    if (groupId) {
      whereConditions.push('si.group_id = ?');
      params.push(groupId);
    }

    if (asOnDate) {
      whereConditions.push('sm.movement_date <= ?');
      params.push(asOnDate);
    }

    if (godownId) {
      whereConditions.push('sm.godown_id = ?');
      params.push(godownId);
    }

    const whereClause = whereConditions.length > 0 
      ? 'WHERE ' + whereConditions.join(' AND ')
      : '';

    const query = `
      SELECT 
        si.code,
        si.name,
        sg.name AS group_name,
        si.unit,
        si.opening_stock,
        COALESCE(SUM(CASE WHEN sm.movement_type = 'in' THEN sm.quantity ELSE 0 END), 0) AS total_in,
        COALESCE(SUM(CASE WHEN sm.movement_type = 'out' THEN sm.quantity ELSE 0 END), 0) AS total_out,
        si.opening_stock + 
        COALESCE(SUM(CASE WHEN sm.movement_type = 'in' THEN sm.quantity ELSE -sm.quantity END), 0) AS closing_stock,
        COALESCE(AVG(sm.rate), 0) AS avg_rate,
        (si.opening_stock + 
         COALESCE(SUM(CASE WHEN sm.movement_type = 'in' THEN sm.quantity ELSE -sm.quantity END), 0)) *
        COALESCE(AVG(sm.rate), 0) AS closing_value
      FROM stock_items si
      LEFT JOIN stock_groups sg ON si.group_id = sg.id
      LEFT JOIN stock_movements sm ON si.id = sm.stock_item_id
      ${whereClause}
      GROUP BY si.id, si.code, si.name, sg.name, si.unit, si.opening_stock
      HAVING closing_stock > 0
      ORDER BY sg.name, si.code
    `;

    const [rows] = await db.query(query, params);

    const totalValue = rows.reduce((sum, item) => sum + parseFloat(item.closing_value || 0), 0);

    res.json({
      data: rows,
      totalValue,
      totalItems: rows.length,
    });

  } catch (error) {
    console.error('Stock summary error:', error);
    res.status(500).json({ error: 'Failed to generate stock summary' });
  }
});

/**
 * GET /api/reports/gst-report
 */
router.get('/gst-report', authenticateToken, async (req, res) => {
  try {
    const { fromDate, toDate, gstType } = req.query;
    const userId = req.user.id;

    let whereConditions = ['v.created_by = ?'];
    let params = [userId];

    if (fromDate && toDate) {
      whereConditions.push('v.voucher_date BETWEEN ? AND ?');
      params.push(fromDate, toDate);
    }

    if (gstType) {
      whereConditions.push('gt.gst_type = ?');
      params.push(gstType);
    }

    const whereClause = 'WHERE ' + whereConditions.join(' AND ');

    const query = `
      SELECT 
        v.voucher_date,
        v.voucher_number,
        v.voucher_type,
        a.name AS party_name,
        gt.gstin,
        gt.taxable_amount,
        gt.cgst_amount,
        gt.sgst_amount,
        gt.igst_amount,
        (gt.taxable_amount + gt.cgst_amount + gt.sgst_amount + gt.igst_amount) AS total_amount,
        gt.gst_type
      FROM gst_transactions gt
      JOIN vouchers v ON gt.voucher_id = v.id
      LEFT JOIN accounts a ON v.party_id = a.id
      ${whereClause}
        AND v.is_cancelled = FALSE
      ORDER BY v.voucher_date, v.voucher_number
    `;

    const [rows] = await db.query(query, params);

    const totals = {
      taxable: rows.reduce((sum, r) => sum + parseFloat(r.taxable_amount || 0), 0),
      cgst: rows.reduce((sum, r) => sum + parseFloat(r.cgst_amount || 0), 0),
      sgst: rows.reduce((sum, r) => sum + parseFloat(r.sgst_amount || 0), 0),
      igst: rows.reduce((sum, r) => sum + parseFloat(r.igst_amount || 0), 0),
      total: rows.reduce((sum, r) => sum + parseFloat(r.total_amount || 0), 0),
    };

    res.json({
      data: rows,
      totals,
    });

  } catch (error) {
    console.error('GST report error:', error);
    res.status(500).json({ error: 'Failed to generate GST report' });
  }
});

module.exports = router;
```

### **2.2 Register Backend Routes**

```javascript
// app.js or server.js
const reportsRoutes = require('./routes/reports');

app.use('/api/reports', reportsRoutes);
```

---

## 3. Frontend API Layer (RTK Query)

### **3.1 Create Reports API**

Create file: `/features/reports/api/reportsApi.ts`

```typescript
import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery } from '../../../services/apiUtils';

export interface TrialBalanceFilters {
  fromDate?: string;
  toDate?: string;
  companyId?: string;
  divisionId?: string;
  isConsolidated?: boolean;
}

export interface TrialBalanceData {
  accountCode: string;
  account: string;
  group: string;
  debit: number;
  credit: number;
  totalDebit: number;
  totalCredit: number;
}

export interface TrialBalanceResponse {
  data: TrialBalanceData[];
  totals: {
    debit: number;
    credit: number;
  };
  difference: number;
  filters: TrialBalanceFilters;
}

export interface LedgerFilters {
  accountId: string;
  fromDate?: string;
  toDate?: string;
}

export interface LedgerEntry {
  date: string;
  voucherNumber: string;
  voucherType: string;
  narration: string;
  particular: string;
  debit: number;
  credit: number;
  balance: number;
  balanceType: 'debit' | 'credit';
}

export interface LedgerResponse {
  account: {
    id: string;
    code: string;
    name: string;
  };
  openingBalance: number;
  openingBalanceType: 'debit' | 'credit';
  entries: LedgerEntry[];
  closingBalance: number;
  closingBalanceType: 'debit' | 'credit';
}

export interface ProfitLossFilters {
  fromDate?: string;
  toDate?: string;
  companyId?: string;
  divisionId?: string;
}

export interface ProfitLossResponse {
  income: Array<{
    nature: string;
    groupName: string;
    accountName: string;
    amount: number;
  }>;
  expenses: Array<{
    nature: string;
    groupName: string;
    accountName: string;
    amount: number;
  }>;
  totalIncome: number;
  totalExpense: number;
  netProfit: number;
  netLoss: number;
}

export interface StockSummaryFilters {
  asOnDate?: string;
  groupId?: string;
  godownId?: string;
}

export interface StockSummaryData {
  code: string;
  name: string;
  groupName: string;
  unit: string;
  openingStock: number;
  totalIn: number;
  totalOut: number;
  closingStock: number;
  avgRate: number;
  closingValue: number;
}

export interface StockSummaryResponse {
  data: StockSummaryData[];
  totalValue: number;
  totalItems: number;
}

export interface GSTReportFilters {
  fromDate?: string;
  toDate?: string;
  gstType?: 'intra_state' | 'inter_state';
}

export interface GSTReportData {
  voucherDate: string;
  voucherNumber: string;
  voucherType: string;
  partyName: string;
  gstin: string;
  taxableAmount: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  totalAmount: number;
  gstType: string;
}

export interface GSTReportResponse {
  data: GSTReportData[];
  totals: {
    taxable: number;
    cgst: number;
    sgst: number;
    igst: number;
    total: number;
  };
}

export const reportsApi = createApi({
  reducerPath: 'reportsApi',
  baseQuery: createAuthBaseQuery(),
  tagTypes: ['Reports'],
  endpoints: (builder) => ({
    // ==================== TRIAL BALANCE ====================
    getTrialBalance: builder.query<TrialBalanceResponse, TrialBalanceFilters>({
      query: (filters) => ({
        url: '/reports/trial-balance',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== LEDGER REPORT ====================
    getLedgerReport: builder.query<LedgerResponse, LedgerFilters>({
      query: ({ accountId, ...filters }) => ({
        url: `/reports/ledger/${accountId}`,
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== PROFIT & LOSS ====================
    getProfitLoss: builder.query<ProfitLossResponse, ProfitLossFilters>({
      query: (filters) => ({
        url: '/reports/profit-loss',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== BALANCE SHEET ====================
    getBalanceSheet: builder.query<any, { asOnDate?: string; companyId?: string }>({
      query: (filters) => ({
        url: '/reports/balance-sheet',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== STOCK SUMMARY ====================
    getStockSummary: builder.query<StockSummaryResponse, StockSummaryFilters>({
      query: (filters) => ({
        url: '/reports/stock-summary',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== GST REPORT ====================
    getGSTReport: builder.query<GSTReportResponse, GSTReportFilters>({
      query: (filters) => ({
        url: '/reports/gst-report',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== OUTSTANDING REPORT ====================
    getOutstandingReport: builder.query<any, { asOnDate?: string; partyType?: string }>({
      query: (filters) => ({
        url: '/reports/outstanding',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== DAY BOOK ====================
    getDayBook: builder.query<any, { date: string }>({
      query: (filters) => ({
        url: '/reports/day-book',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== CASH/BANK BOOK ====================
    getCashBankBook: builder.query<any, { accountId: string; fromDate?: string; toDate?: string }>({
      query: (filters) => ({
        url: '/reports/cash-bank-book',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),
  }),
});

export const {
  useGetTrialBalanceQuery,
  useLazyGetTrialBalanceQuery,
  useGetLedgerReportQuery,
  useLazyGetLedgerReportQuery,
  useGetProfitLossQuery,
  useLazyGetProfitLossQuery,
  useGetBalanceSheetQuery,
  useLazyGetBalanceSheetQuery,
  useGetStockSummaryQuery,
  useLazyGetStockSummaryQuery,
  useGetGSTReportQuery,
  useLazyGetGSTReportQuery,
  useGetOutstandingReportQuery,
  useGetDayBookQuery,
  useGetCashBankBookQuery,
} = reportsApi;
```

### **3.2 Register Reports API in Store**

```typescript
// app/store.ts
import { reportsApi } from '../features/reports/api/reportsApi';

export const store = configureStore({
  reducer: {
    // ... other reducers
    [reportsApi.reducerPath]: reportsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      // ... other middleware
      reportsApi.middleware,
    ),
});
```

---

## 4. Report Component Integration

### **4.1 Update Trial Balance Report**

```typescript
// components/reports/TrialBalanceReport.tsx
import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { ArrowLeft, Printer, Download, Loader2 } from "lucide-react";
import { useGetTrialBalanceQuery } from "../../features/reports/api/reportsApi";
import { ReportFilters } from "./ReportFilters";
import { useReportFilters } from "../../hooks/useReportFilters";
import { toast } from 'sonner@2.0.3';

interface TrialBalanceReportProps {
  onClose: () => void;
}

export function TrialBalanceReport({ onClose }: TrialBalanceReportProps) {
  const [showPrint, setShowPrint] = useState(false);
  
  const {
    filters,
    updateFilters,
    companies,
    divisions,
    currentCompany,
    currentDivision,
    isConsolidated,
  } = useReportFilters();

  // ✅ Fetch data from backend
  const { 
    data: reportData, 
    isLoading, 
    isFetching,
    error,
    refetch 
  } = useGetTrialBalanceQuery({
    fromDate: filters.fromDate,
    toDate: filters.toDate,
    companyId: currentCompany?.id,
    divisionId: currentDivision?.id,
    isConsolidated,
  });

  const handleGenerateReport = () => {
    refetch();
    toast.success('Report generated successfully!');
  };

  const handlePrint = () => {
    setShowPrint(true);
    setTimeout(() => {
      window.print();
      setShowPrint(false);
    }, 100);
  };

  const handleExport = () => {
    if (!reportData) return;
    
    // Convert to CSV
    const csv = [
      ['Account Code', 'Account Name', 'Group', 'Debit', 'Credit'],
      ...reportData.data.map(row => [
        row.accountCode,
        row.account,
        row.group,
        row.debit.toFixed(2),
        row.credit.toFixed(2),
      ]),
      ['', '', 'TOTAL', reportData.totals.debit.toFixed(2), reportData.totals.credit.toFixed(2)],
    ].map(row => row.join(',')).join('\n');

    // Download
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trial-balance-${filters.fromDate}-${filters.toDate}.csv`;
    a.click();
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        <span className="ml-3">Loading trial balance...</span>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <Card className="p-6">
        <div className="text-center text-red-600">
          <p>Error loading trial balance</p>
          <p className="text-sm mt-2">{error.toString()}</p>
          <Button onClick={() => refetch()} className="mt-4">
            Retry
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onClose}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-2xl font-semibold">Trial Balance</h2>
            <p className="text-sm text-gray-600">
              As on {new Date(filters.toDate).toLocaleDateString('en-IN')}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button variant="outline" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4 print:hidden">
        <ReportFilters
          filters={filters}
          onFiltersChange={updateFilters}
          companies={companies}
          divisions={divisions}
          showConsolidated={true}
        />
        <div className="mt-4">
          <Button 
            onClick={handleGenerateReport} 
            className="w-full"
            disabled={isFetching}
          >
            {isFetching ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              'Generate Report'
            )}
          </Button>
        </div>
      </Card>

      {/* Report Content */}
      {reportData && (
        <div className={showPrint ? "print-content" : ""}>
          <Card className="p-6">
            {/* Print Header */}
            <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
              <h1 className="text-2xl font-bold">Your Company Name</h1>
              <h2 className="text-xl font-bold mt-4">TRIAL BALANCE</h2>
              <p className="text-sm">
                From {new Date(filters.fromDate).toLocaleDateString('en-IN')} 
                to {new Date(filters.toDate).toLocaleDateString('en-IN')}
              </p>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-gray-800">
                    <th className="text-left p-2">Code</th>
                    <th className="text-left p-2">Account Name</th>
                    <th className="text-left p-2">Group</th>
                    <th className="text-right p-2">Debit (₹)</th>
                    <th className="text-right p-2">Credit (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.data.map((row, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="p-2">{row.accountCode}</td>
                      <td className="p-2">{row.account}</td>
                      <td className="p-2 text-sm text-gray-600">{row.group}</td>
                      <td className="p-2 text-right">
                        {row.debit > 0 ? row.debit.toFixed(2) : '-'}
                      </td>
                      <td className="p-2 text-right">
                        {row.credit > 0 ? row.credit.toFixed(2) : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-gray-800 font-bold">
                    <td colSpan={3} className="p-2 text-right">TOTAL:</td>
                    <td className="p-2 text-right">
                      {reportData.totals.debit.toFixed(2)}
                    </td>
                    <td className="p-2 text-right">
                      {reportData.totals.credit.toFixed(2)}
                    </td>
                  </tr>
                  {reportData.difference > 0 && (
                    <tr className="text-red-600">
                      <td colSpan={5} className="p-2 text-center">
                        ⚠️ Difference: ₹{reportData.difference.toFixed(2)}
                      </td>
                    </tr>
                  )}
                </tfoot>
              </table>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
```

---

## 5. Complete Example Implementation

### **5.1 Stock Summary Report (Full Integration)**

Create file: `/components/reports/StockSummaryReportBackend.tsx`

```typescript
import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ArrowLeft, Printer, Download, Loader2, Package } from "lucide-react";
import { useGetStockSummaryQuery } from "../../features/reports/api/reportsApi";
import { useGetStockGroupsQuery } from "../../features/inventory/api/inventoryApi";
import { useGetGodownsQuery } from "../../features/inventory/api/inventoryApi";
import { toast } from 'sonner@2.0.3';

interface StockSummaryReportBackendProps {
  onClose: () => void;
}

export function StockSummaryReportBackend({ onClose }: StockSummaryReportBackendProps) {
  const [asOnDate, setAsOnDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const [selectedGodown, setSelectedGodown] = useState<string>('all');
  const [showPrint, setShowPrint] = useState(false);

  // Fetch master data
  const { data: groups = [] } = useGetStockGroupsQuery();
  const { data: godowns = [] } = useGetGodownsQuery();

  // Fetch report data
  const { 
    data: reportData, 
    isLoading, 
    isFetching,
    error,
    refetch 
  } = useGetStockSummaryQuery({
    asOnDate,
    groupId: selectedGroup !== 'all' ? selectedGroup : undefined,
    godownId: selectedGodown !== 'all' ? selectedGodown : undefined,
  });

  const handleGenerateReport = () => {
    refetch();
    toast.success('Stock summary generated!');
  };

  const handlePrint = () => {
    setShowPrint(true);
    setTimeout(() => {
      window.print();
      setShowPrint(false);
    }, 100);
  };

  const handleExport = () => {
    if (!reportData) return;
    
    const csv = [
      ['Code', 'Product', 'Group', 'Unit', 'Opening', 'In', 'Out', 'Closing', 'Rate', 'Value'],
      ...reportData.data.map(row => [
        row.code,
        row.name,
        row.groupName,
        row.unit,
        row.openingStock,
        row.totalIn,
        row.totalOut,
        row.closingStock,
        row.avgRate.toFixed(2),
        row.closingValue.toFixed(2),
      ]),
      ['', '', '', '', '', '', '', '', 'TOTAL:', reportData.totalValue.toFixed(2)],
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stock-summary-${asOnDate}.csv`;
    a.click();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        <span className="ml-3">Loading stock summary...</span>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-6">
        <div className="text-center text-red-600">
          <p>Error loading stock summary</p>
          <Button onClick={() => refetch()} className="mt-4">
            Retry
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onClose}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-2xl font-semibold flex items-center gap-2">
              <Package className="h-6 w-6 text-green-600" />
              Stock Summary
            </h2>
            <p className="text-sm text-gray-600">
              As on {new Date(asOnDate).toLocaleDateString('en-IN')}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button variant="outline" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4 print:hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>As On Date</Label>
            <Input
              type="date"
              value={asOnDate}
              onChange={(e) => setAsOnDate(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Stock Group</Label>
            <Select value={selectedGroup} onValueChange={setSelectedGroup}>
              <SelectTrigger>
                <SelectValue placeholder="All Groups" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Groups</SelectItem>
                {groups.map((group) => (
                  <SelectItem key={group.id} value={group.id}>
                    {group.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Godown</Label>
            <Select value={selectedGodown} onValueChange={setSelectedGodown}>
              <SelectTrigger>
                <SelectValue placeholder="All Godowns" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Godowns</SelectItem>
                {godowns.map((godown) => (
                  <SelectItem key={godown.id} value={godown.id}>
                    {godown.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-4">
          <Button 
            onClick={handleGenerateReport} 
            className="w-full"
            disabled={isFetching}
          >
            {isFetching ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              'Generate Report'
            )}
          </Button>
        </div>
      </Card>

      {/* Report Content */}
      {reportData && (
        <div className={showPrint ? "print-content" : ""}>
          <Card className="p-6">
            {/* Summary Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6 print:hidden">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Total Items</p>
                <p className="text-2xl font-bold text-blue-600">
                  {reportData.totalItems}
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Total Stock Value</p>
                <p className="text-2xl font-bold text-green-600">
                  ₹{reportData.totalValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </p>
              </div>
            </div>

            {/* Print Header */}
            <div className="hidden print:block text-center mb-6 border-b-2 pb-4">
              <h1 className="text-2xl font-bold">Your Company Name</h1>
              <h2 className="text-xl font-bold mt-4">STOCK SUMMARY</h2>
              <p className="text-sm">As on {new Date(asOnDate).toLocaleDateString('en-IN')}</p>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-800 bg-gray-100">
                    <th className="text-left p-2">Code</th>
                    <th className="text-left p-2">Product Name</th>
                    <th className="text-left p-2">Group</th>
                    <th className="text-center p-2">Unit</th>
                    <th className="text-right p-2">Opening</th>
                    <th className="text-right p-2">Inward</th>
                    <th className="text-right p-2">Outward</th>
                    <th className="text-right p-2">Closing</th>
                    <th className="text-right p-2">Rate</th>
                    <th className="text-right p-2">Value (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.data.map((row, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="p-2 font-mono text-xs">{row.code}</td>
                      <td className="p-2">{row.name}</td>
                      <td className="p-2 text-gray-600">{row.groupName}</td>
                      <td className="p-2 text-center">{row.unit}</td>
                      <td className="p-2 text-right">{row.openingStock.toFixed(2)}</td>
                      <td className="p-2 text-right text-green-600">{row.totalIn.toFixed(2)}</td>
                      <td className="p-2 text-right text-red-600">{row.totalOut.toFixed(2)}</td>
                      <td className="p-2 text-right font-semibold">{row.closingStock.toFixed(2)}</td>
                      <td className="p-2 text-right">{row.avgRate.toFixed(2)}</td>
                      <td className="p-2 text-right font-semibold">
                        {row.closingValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-gray-800 font-bold bg-gray-100">
                    <td colSpan={9} className="p-2 text-right">TOTAL STOCK VALUE:</td>
                    <td className="p-2 text-right text-green-600">
                      ₹{reportData.totalValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
```

---

## 6. Advanced Features

### **6.1 Lazy Loading Reports (On-Demand)**

```typescript
// Use lazy query for better performance
import { useLazyGetTrialBalanceQuery } from "../../features/reports/api/reportsApi";

export function TrialBalanceReport({ onClose }: TrialBalanceReportProps) {
  const [trigger, { data, isLoading, isFetching }] = useLazyGetTrialBalanceQuery();

  const handleGenerateReport = () => {
    trigger({
      fromDate: filters.fromDate,
      toDate: filters.toDate,
      companyId: currentCompany?.id,
    });
  };

  return (
    // ... UI
    <Button onClick={handleGenerateReport}>
      Generate Report
    </Button>
  );
}
```

### **6.2 Real-Time Report Updates (Polling)**

```typescript
const { data } = useGetStockSummaryQuery(
  { asOnDate },
  {
    pollingInterval: 30000, // Refresh every 30 seconds
    refetchOnMountOrArgChange: true,
  }
);
```

### **6.3 Cached Reports with Selective Invalidation**

```typescript
// In your mutation (e.g., creating a voucher)
createVoucher: builder.mutation({
  // ...
  invalidatesTags: ['Reports'], // ✅ This will refresh all reports
});
```

---

## 7. Performance Optimization

### **7.1 Database Indexing**

```sql
-- Critical indexes for report performance
CREATE INDEX idx_vouchers_date_company ON vouchers(voucher_date, company_id);
CREATE INDEX idx_voucher_items_account ON voucher_items(account_id, voucher_id);
CREATE INDEX idx_stock_movements_item_date ON stock_movements(stock_item_id, movement_date);
CREATE INDEX idx_gst_transactions_voucher ON gst_transactions(voucher_id);
```

### **7.2 Backend Query Optimization**

```javascript
// Use prepared statements
const stmt = db.prepare(`
  SELECT ... FROM accounts WHERE ...
`);

// Use connection pooling
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  database: 'smartkhata',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
```

### **7.3 Frontend Caching Strategy**

```typescript
export const reportsApi = createApi({
  // ...
  keepUnusedDataFor: 300, // Cache for 5 minutes
  refetchOnMountOrArgChange: 60, // Refetch if data older than 60 seconds
});
```

---

## 📊 Summary Checklist

### **Backend:**
- [ ] Create database tables for accounts, vouchers, stock, GST, TDS
- [ ] Add proper indexes for performance
- [ ] Create REST API endpoints for each report
- [ ] Implement authentication middleware
- [ ] Add error handling and logging
- [ ] Test API endpoints with Postman

### **Frontend:**
- [ ] Create RTK Query API definitions
- [ ] Register API in Redux store
- [ ] Update report components to use API hooks
- [ ] Add loading and error states
- [ ] Implement export functionality
- [ ] Add print functionality

### **Integration:**
- [ ] Connect frontend to backend API
- [ ] Test with real data
- [ ] Optimize performance
- [ ] Add caching strategy
- [ ] Document API usage

---

## 🎯 Next Steps

1. **Start with one report** (e.g., Trial Balance)
2. **Test the complete flow** from database to UI
3. **Replicate for other reports** using the same pattern
4. **Add advanced features** like drill-downs, exports, etc.

Your SmartKhata ERP is now ready for full backend integration! 🚀
