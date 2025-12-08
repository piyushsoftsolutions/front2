# Mock Data Guide

## ⚠️ IMPORTANT: System Has Been Migrated

**As of November 21, 2025, this system NO LONGER uses mock data.**

The system has been successfully migrated to use the **real Supabase database**. All data is now persisted and survives page refreshes.

### What Changed

- ✅ All API modules now connect to the real backend
- ✅ Data persists across page refreshes  
- ✅ Multi-user support enabled
- ✅ Real authentication with Supabase Auth
- ✅ Production-ready data storage

### Documentation

For details about the database migration, see:
- **[/DATABASE_MIGRATION_COMPLETE.md](/DATABASE_MIGRATION_COMPLETE.md)** - Complete migration guide

---

## Legacy Information (Historical Reference)

The following information describes the OLD mock data system. This is kept for historical reference only.

## Overview

The ERP system now runs entirely on **dummy/mock data** without requiring any Supabase backend connection. All data is simulated locally in the browser.

## How It Works

### Mock Data Service

All mock data and API simulation functions are located in `/services/mockDataService.ts`. This file contains:

1. **Mock Data Arrays**: Pre-populated dummy data for:
   - Users (with login credentials)
   - Companies (3 companies)
   - Divisions (6 divisions across companies)
   - Customers (5 major customers)
   - Products (3 sample products)

2. **Mock API Functions**: Simulate backend API calls with:
   - Async delays (300ms) to simulate network latency
   - CRUD operations (Create, Read, Update, Delete)
   - Error handling
   - In-memory data persistence during session

### Login Credentials

You can log in with any of these accounts:

| Email | Password | Role | Access |
|-------|----------|------|--------|
| admin@shreemangal.com | admin123 | Administrator | All companies & divisions |
| accounts@shreemangal.com | accounts123 | Accountant | COMP-001 (2 divisions) |
| sales@shreemangal.com | sales123 | Sales Manager | COMP-001, COMP-002 |
| inventory@shreemangal.com | inventory123 | Inventory Manager | COMP-001 (2 divisions) |

### Data Available

#### Companies
- **Shree Mangal Industries** (COMP-001) - Manufacturing
- **Shree Tirupati Trading** (COMP-002) - Trading  
- **Bharat Services** (COMP-003) - Service

#### Divisions
- Head Office - Corporate (DIV-001) - COMP-001
- Manufacturing Plant - Ahmedabad (DIV-002) - COMP-001
- Mumbai Branch Office (DIV-003) - COMP-001
- Distribution Center - Vapi (DIV-004) - COMP-001
- Tirupati HO Mumbai (DIV-005) - COMP-002
- Bharat Services HO (DIV-006) - COMP-003

#### Customers
- Tata Steel Limited
- Reliance Industries Limited
- Larsen & Toubro Limited
- Adani Enterprises Limited
- Torrent Pharmaceuticals Limited

#### Products
- Industrial Motor 5HP
- Bearing SKF 6205
- Steel Pipe 2 inch

## Modified API Files

The following API files have been updated to use mock data instead of Supabase:

1. `/features/auth/api/authApi.ts` - Authentication (login/logout)
2. `/features/companies/api/companiesApi.ts` - Company management
3. `/features/divisions/api/divisionsApi.ts` - Division management
4. `/features/customers/api/customersApi.ts` - Customer management
5. `/features/products/api/productsApi.ts` - Product management

## How to Add More Mock Data

To add more dummy data to the system:

1. **Open** `/services/mockDataService.ts`
2. **Add data** to the appropriate array (e.g., `mockCustomers`, `mockProducts`)
3. **Follow the structure** of existing items
4. **Generate unique IDs** (e.g., `CUST-006`, `PROD-004`)

Example - Adding a new customer:

```typescript
{
  id: 'CUST-006',
  code: 'NEW-001',
  name: 'New Company Limited',
  displayName: 'New Company',
  contactPerson: 'Mr. John Doe',
  category: 'Corporate',
  address: '123 Business Street',
  city: 'Delhi',
  state: 'Delhi',
  pincode: '110001',
  phone: '+91 11 1234 5678',
  email: 'contact@newcompany.com',
  gstNumber: '07AABCN1234D1Z5',
  panNumber: 'AABCN1234D',
  creditLimit: 10000000,
  creditDays: 30,
  openingBalance: 500000,
  balanceType: 'Dr',
  isActive: true,
  companyId: 'COMP-001',
  divisionId: 'DIV-001',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}
```

## Data Persistence

⚠️ **Important**: All data changes are stored **in-memory only**. This means:

- Data persists during your browsing session
- Refreshing the page will **reset all data** to the initial mock values
- Creating, updating, or deleting records only affects the current session

## Switching Back to Supabase

If you need to switch back to using the Supabase backend:

1. Each API file has the original implementation commented out or can be restored
2. Change the `queryFn` calls back to `query` calls
3. Remove the mock data service imports
4. The backend server code in `/supabase/functions/server/` remains intact

## Benefits of Mock Data

✅ **Instant Setup** - No backend configuration required
✅ **Fast Development** - No network latency during testing
✅ **Offline Work** - Works without internet connection
✅ **Safe Testing** - Can't corrupt real data
✅ **Easy Demos** - Always has consistent demo data

## Limitations

⚠️ **No Real Persistence** - Data resets on page refresh
⚠️ **Limited Data** - Only sample data available
⚠️ **No Multi-user** - Can't simulate multiple users or real-time updates
⚠️ **No Advanced Features** - File uploads, reports generation may be limited

## Next Steps

For a production system, you would:
1. Connect to a real Supabase instance
2. Implement proper authentication
3. Add data validation and business logic
4. Implement real-time features
5. Add comprehensive error handling