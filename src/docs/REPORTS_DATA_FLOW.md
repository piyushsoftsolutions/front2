# SmartKhata Reports Data Flow Architecture

## 🏗️ Complete System Architecture

This document explains exactly how data flows from your database through the backend API to the frontend reports.

---

## 📊 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    SMARTKHATA ERP SYSTEM                         │
└─────────────────────────────────────────────────────────────────┘

┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   DATABASE   │ ──▶ │   BACKEND    │ ──▶ │   FRONTEND   │
│              │     │   (Node.js)  │     │   (React)    │
└──────────────┘     └──────────────┘     └──────────────┘
    MySQL/                Express.js          RTK Query
    PostgreSQL            REST API            Hooks
    MongoDB
```

---

## 🔄 Detailed Data Flow: Trial Balance Report Example

### **Step 1: User Action (Frontend)**

```typescript
// User clicks "Generate Report" button in Trial Balance component
// File: /components/reports/TrialBalanceReport.tsx

import { useGetTrialBalanceQuery } from '../../features/reports/api/reportsApi';

export function TrialBalanceReport() {
  const { data, isLoading, error } = useGetTrialBalanceQuery({
    fromDate: '2024-01-01',
    toDate: '2024-12-31',
    companyId: 'COMP-001',
  });

  // Component renders the data
  return <ReportTable data={data} />;
}
```

**What happens:**
1. User opens Trial Balance report
2. Component mounts and automatically calls the API hook
3. RTK Query prepares the request

---

### **Step 2: Frontend API Layer (RTK Query)**

```typescript
// File: /features/reports/api/reportsApi.ts

export const reportsApi = createApi({
  baseQuery: createAuthBaseQuery(), // Adds auth token
  endpoints: (builder) => ({
    getTrialBalance: builder.query<TrialBalanceResponse, TrialBalanceFilters>({
      query: (filters) => ({
        url: '/reports/trial-balance',  // ← API endpoint
        params: filters,                 // ← Query parameters
      }),
    }),
  }),
});
```

**What happens:**
1. RTK Query builds the HTTP request
2. Adds authentication token from localStorage
3. Sends GET request to backend

**Actual HTTP Request:**
```http
GET http://localhost:3001/api/reports/trial-balance?fromDate=2024-01-01&toDate=2024-12-31&companyId=COMP-001
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

### **Step 3: Backend API Route (Express.js)**

```javascript
// File: /routes/reports.js (in your Node.js backend)

const express = require('express');
const router = express.Router();
const db = require('../db'); // MySQL connection

router.get('/trial-balance', authenticateToken, async (req, res) => {
  try {
    // 1. Extract query parameters
    const { fromDate, toDate, companyId } = req.query;
    
    // 2. Build SQL query
    const query = `
      SELECT 
        a.code AS accountCode,
        a.name AS account,
        a.group_name AS \`group\`,
        SUM(vi.debit_amount) AS debit,
        SUM(vi.credit_amount) AS credit
      FROM accounts a
      LEFT JOIN voucher_items vi ON a.id = vi.account_id
      LEFT JOIN vouchers v ON vi.voucher_id = v.id
      WHERE v.voucher_date BETWEEN ? AND ?
        AND v.company_id = ?
        AND v.is_cancelled = FALSE
      GROUP BY a.id
      ORDER BY a.group_name, a.code
    `;
    
    // 3. Execute query
    const [rows] = await db.query(query, [fromDate, toDate, companyId]);
    
    // 4. Calculate totals
    const totals = {
      debit: rows.reduce((sum, r) => sum + r.debit, 0),
      credit: rows.reduce((sum, r) => sum + r.credit, 0),
    };
    
    // 5. Send response
    res.json({
      data: rows,
      totals,
      difference: Math.abs(totals.debit - totals.credit),
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
```

**What happens:**
1. Express receives the HTTP request
2. `authenticateToken` middleware validates JWT token
3. Extracts query parameters from URL
4. Queries the database with parameterized SQL
5. Processes the results
6. Sends JSON response back

---

### **Step 4: Database Query Execution**

```sql
-- This SQL runs on your MySQL/PostgreSQL database

SELECT 
  a.code AS accountCode,
  a.name AS account,
  a.group_name AS `group`,
  SUM(vi.debit_amount) AS debit,
  SUM(vi.credit_amount) AS credit
FROM accounts a
LEFT JOIN voucher_items vi ON a.id = vi.account_id
LEFT JOIN vouchers v ON vi.voucher_id = v.id
WHERE v.voucher_date BETWEEN '2024-01-01' AND '2024-12-31'
  AND v.company_id = 'COMP-001'
  AND v.is_cancelled = FALSE
GROUP BY a.id, a.code, a.name, a.group_name
ORDER BY a.group_name, a.code;
```

**Database Tables Involved:**
```
accounts
├── id (PK)
├── code
├── name
└── group_name

vouchers
├── id (PK)
├── voucher_date
├── company_id
└── is_cancelled

voucher_items
├── id (PK)
├── voucher_id (FK → vouchers.id)
├── account_id (FK → accounts.id)
├── debit_amount
└── credit_amount
```

**Query Result:**
```json
[
  {
    "accountCode": "1001",
    "account": "Cash in Hand",
    "group": "Cash",
    "debit": 150000.00,
    "credit": 50000.00
  },
  {
    "accountCode": "1002",
    "account": "Bank - SBI",
    "group": "Bank Accounts",
    "debit": 500000.00,
    "credit": 200000.00
  },
  // ... more rows
]
```

---

### **Step 5: Backend Response**

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "data": [
    {
      "accountCode": "1001",
      "account": "Cash in Hand",
      "group": "Cash",
      "debit": 150000,
      "credit": 50000
    },
    {
      "accountCode": "1002",
      "account": "Bank - SBI",
      "group": "Bank Accounts",
      "debit": 500000,
      "credit": 200000
    }
  ],
  "totals": {
    "debit": 2200000,
    "credit": 2200000
  },
  "difference": 0
}
```

---

### **Step 6: Frontend Processing**

```typescript
// RTK Query automatically:
// 1. Receives the response
// 2. Caches the data
// 3. Updates the component state

// Your component now has the data:
export function TrialBalanceReport() {
  const { data } = useGetTrialBalanceQuery(...);
  
  return (
    <table>
      <thead>
        <tr>
          <th>Code</th>
          <th>Account</th>
          <th>Group</th>
          <th>Debit</th>
          <th>Credit</th>
        </tr>
      </thead>
      <tbody>
        {data?.data.map((row) => (
          <tr key={row.accountCode}>
            <td>{row.accountCode}</td>
            <td>{row.account}</td>
            <td>{row.group}</td>
            <td>₹{row.debit.toLocaleString()}</td>
            <td>₹{row.credit.toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={3}>TOTAL</td>
          <td>₹{data?.totals.debit.toLocaleString()}</td>
          <td>₹{data?.totals.credit.toLocaleString()}</td>
        </tr>
      </tfoot>
    </table>
  );
}
```

**What the user sees:**
```
┌─────────────────────────────────────────────────────┐
│          SMARTKHATA TRIAL BALANCE REPORT            │
│          From: 01/01/2024  To: 31/12/2024          │
├──────┬─────────────────┬───────────┬────────┬────────┤
│ Code │ Account Name    │ Group     │ Debit  │ Credit │
├──────┼─────────────────┼───────────┼────────┼────────┤
│ 1001 │ Cash in Hand    │ Cash      │150,000 │ 50,000 │
│ 1002 │ Bank - SBI      │ Bank Acct │500,000 │200,000 │
│ 2001 │ Sales Account   │ Sales     │      0 │650,000 │
│ 3001 │ Purchase Acct   │ Purchase  │450,000 │      0 │
├──────┴─────────────────┴───────────┼────────┼────────┤
│                            TOTAL:  │2,200,000│2,200,000│
└────────────────────────────────────┴────────┴────────┘
```

---

## 🎯 Complete Flow Diagram

```
┌────────────────────────────────────────────────────────────────────┐
│ USER                                                               │
│  │                                                                 │
│  │ 1. Opens Trial Balance Report                                  │
│  ▼                                                                 │
│ ┌──────────────────────────────────────────┐                      │
│ │  TrialBalanceReport Component            │                      │
│ │  - Calls useGetTrialBalanceQuery()       │                      │
│ └──────────────────────────────────────────┘                      │
└────────────────────────────────────────────────────────────────────┘
                     │
                     │ 2. RTK Query Hook
                     ▼
┌────────────────────────────────────────────────────────────────────┐
│ FRONTEND API LAYER (RTK Query)                                     │
│  ┌──────────────────────────────────────────┐                      │
│  │ reportsApi.ts                            │                      │
│  │ - Builds HTTP request                    │                      │
│  │ - Adds auth token                        │                      │
│  │ - Manages caching                        │                      │
│  └──────────────────────────────────────────┘                      │
└────────────────────────────────────────────────────────────────────┘
                     │
                     │ 3. HTTP GET Request
                     │    /api/reports/trial-balance?fromDate=...
                     ▼
┌────────────────────────────────────────────────────────────────────┐
│ BACKEND API (Node.js + Express)                                    │
│  ┌──────────────────────────────────────────┐                      │
│  │ /routes/reports.js                       │                      │
│  │ 1. Validate auth token                   │                      │
│  │ 2. Extract parameters                    │                      │
│  │ 3. Build SQL query                       │                      │
│  │ 4. Execute database query                │                      │
│  │ 5. Process results                       │                      │
│  │ 6. Send JSON response                    │                      │
│  └──────────────────────────────────────────┘                      │
└────────────────────────────────────────────────────────────────────┘
                     │
                     │ 4. SQL Query
                     ▼
┌────────────────────────────────────────────────────────────────────┐
│ DATABASE (MySQL/PostgreSQL/MongoDB)                                │
│  ┌──────────────────────────────────────────┐                      │
│  │ Tables:                                  │                      │
│  │ - accounts                               │                      │
│  │ - vouchers                               │                      │
│  │ - voucher_items                          │                      │
│  │ - companies                              │                      │
│  │ - divisions                              │                      │
│  │                                          │                      │
│  │ Query executes and returns rows          │                      │
│  └──────────────────────────────────────────┘                      │
└────────────────────────────────────────────────────────────────────┘
                     │
                     │ 5. Database Results
                     ▼
┌────────────────────────────────────────────────────────────────────┐
│ BACKEND PROCESSING                                                  │
│  - Calculate totals                                                │
│  - Format response                                                 │
│  - Add metadata                                                    │
└────────────────────────────────────────────────────────────────────┘
                     │
                     │ 6. JSON Response
                     ▼
┌────────────────────────────────────────────────────────────────────┐
│ FRONTEND PROCESSING                                                 │
│  - RTK Query caches data                                           │
│  - Component state updates                                         │
│  - UI re-renders                                                   │
└────────────────────────────────────────────────────────────────────┘
                     │
                     │ 7. Display
                     ▼
┌────────────────────────────────────────────────────────────────────┐
│ USER                                                               │
│  Sees the Trial Balance Report with real data!                     │
└────────────────────────────────────────────────────────────────────┘
```

---

## 📦 Technology Stack

### **Frontend:**
- **React** - UI framework
- **RTK Query** - Data fetching and caching
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling

### **Backend:**
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MySQL/PostgreSQL/MongoDB** - Database
- **JWT** - Authentication

### **Communication:**
- **REST API** - HTTP/JSON
- **CORS** - Cross-origin requests

---

## 🔐 Security Flow

```
┌──────────────┐
│   Login      │
│   Screen     │
└──────────────┘
       │
       │ 1. User enters email/password
       ▼
┌──────────────┐
│ POST /login  │
│   Backend    │
└──────────────┘
       │
       │ 2. Backend validates credentials
       │ 3. Generates JWT token
       ▼
┌──────────────┐
│  localStorage│ ← 4. Token stored
│  'erpToken'  │
└──────────────┘
       │
       │ 5. Every API request includes token
       ▼
┌─────────────────────────────────┐
│ Authorization: Bearer <token>   │
└─────────────────────────────────┘
       │
       │ 6. Backend validates token
       ▼
┌──────────────┐
│  Database    │ ← 7. Query only user's data
│  Access      │
└──────────────┘
```

---

## 💾 Data Models Relationships

```
companies
  ├── divisions
  │     └── vouchers
  │           ├── voucher_items
  │           │     └── accounts
  │           ├── gst_transactions
  │           └── tds_transactions
  │
  └── users
        └── permissions
```

**Example:**
```
Company: "SmartKhata Mumbai"
  └── Division: "Manufacturing"
        └── Voucher: "INV-2024-0001"
              ├── Item 1: Debit Cash Account ₹100,000
              ├── Item 2: Credit Sales Account ₹85,000
              └── Item 3: Credit GST Output ₹15,000
```

---

## 🎨 Frontend State Management

```
┌──────────────────────────────────────┐
│     Redux Store                      │
│  ┌────────────────────────────────┐  │
│  │  RTK Query Cache               │  │
│  │  ┌──────────────────────────┐  │  │
│  │  │ reportsApi              │  │  │
│  │  │  - trialBalance         │  │  │
│  │  │  - ledgerReport         │  │  │
│  │  │  - profitLoss           │  │  │
│  │  │  - stockSummary         │  │  │
│  │  │  - ...                  │  │  │
│  │  └──────────────────────────┘  │  │
│  └────────────────────────────────┘  │
│                                      │
│  ┌────────────────────────────────┐  │
│  │  Other APIs                    │  │
│  │  - customersApi                │  │
│  │  - invoicesApi                 │  │
│  │  - productsApi                 │  │
│  │  - ...                         │  │
│  └────────────────────────────────┘  │
└──────────────────────────────────────┘
```

**Cache Strategy:**
- Reports cached for 5 minutes
- Automatic refetch on window focus
- Manual refetch via "Generate Report" button
- Invalidation when related data changes

---

## 🚀 Performance Optimization

### **1. Database Indexing:**
```sql
CREATE INDEX idx_voucher_date ON vouchers(voucher_date);
CREATE INDEX idx_voucher_items_account ON voucher_items(account_id);
CREATE INDEX idx_company_division ON vouchers(company_id, division_id);
```

### **2. Backend Caching:**
```javascript
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 300 }); // 5 minutes

router.get('/trial-balance', async (req, res) => {
  const cacheKey = `tb_${req.query.fromDate}_${req.query.toDate}`;
  
  const cached = cache.get(cacheKey);
  if (cached) return res.json(cached);
  
  const data = await generateTrialBalance(req.query);
  cache.set(cacheKey, data);
  res.json(data);
});
```

### **3. Frontend Query Optimization:**
```typescript
useGetTrialBalanceQuery(filters, {
  skip: !filters.fromDate, // Don't fetch until user selects date
  pollingInterval: 60000,  // Auto-refresh every minute
  refetchOnMountOrArgChange: 120, // Refetch if cache older than 2 min
});
```

---

## 📊 All Available Reports & Endpoints

| Report | Frontend Hook | Backend Endpoint | Database Tables |
|--------|--------------|------------------|-----------------|
| Trial Balance | `useGetTrialBalanceQuery` | `GET /api/reports/trial-balance` | accounts, vouchers, voucher_items |
| Ledger | `useGetLedgerReportQuery` | `GET /api/reports/ledger/:id` | accounts, vouchers, voucher_items |
| P&L | `useGetProfitLossQuery` | `GET /api/reports/profit-loss` | accounts, account_groups, voucher_items |
| Balance Sheet | `useGetBalanceSheetQuery` | `GET /api/reports/balance-sheet` | accounts, account_groups, voucher_items |
| Stock Summary | `useGetStockSummaryQuery` | `GET /api/reports/stock-summary` | stock_items, stock_movements |
| GST Report | `useGetGSTReportQuery` | `GET /api/reports/gst-report` | gst_transactions, vouchers |
| Outstanding | `useGetOutstandingReportQuery` | `GET /api/reports/outstanding` | vouchers, voucher_items, accounts |
| Day Book | `useGetDayBookQuery` | `GET /api/reports/day-book` | vouchers, voucher_items |
| Cash/Bank Book | `useGetCashBankBookQuery` | `GET /api/reports/cash-bank-book` | vouchers, voucher_items, accounts |

---

## ✅ Summary

**Your SmartKhata ERP data flow is:**

1. ✅ **Frontend** - React components with RTK Query hooks
2. ✅ **API Layer** - Type-safe API definitions (`/features/reports/api/reportsApi.ts`)
3. ✅ **Backend** - Express.js REST API routes
4. ✅ **Database** - MySQL/PostgreSQL with proper schema
5. ✅ **Security** - JWT authentication on all endpoints
6. ✅ **Caching** - Both frontend (RTK Query) and backend (Node Cache)
7. ✅ **Error Handling** - Comprehensive error states
8. ✅ **Performance** - Database indexing and query optimization

**Everything is connected and ready to use! 🎉**

For implementation guides, see:
- `/docs/QUICK_START_REPORTS_BACKEND.md` - Quick setup (5 minutes)
- `/docs/BACKEND_REPORTS_INTEGRATION.md` - Complete guide
- `/docs/BACKEND_API_ENDPOINTS.md` - API specifications
