# Server-Side Pagination Implementation Guide

## ✅ What's Been Completed

### 1. AdvancedDataTable Component Updated
- **File**: `/components/AdvancedDataTable.tsx`
- **Status**: ✅ COMPLETE
- **New Features**:
  - Added `serverSide` prop to enable server-side mode
  - Added `paginationMeta` interface for server pagination data
  - Added `onServerStateChange` callback for state changes
  - Automatic client/server mode detection
  - Smart filtering, sorting, and pagination based on mode

### 2. New Types Added
```typescript
export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export interface ServerSideState {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: Record<string, any>;
}
```

---

## 🔧 Implementation Steps

### Step 1: Update API Endpoint (Mock Data)

**Example**: Sales Orders API

```typescript
// /features/sales-orders/api/salesOrdersApi.ts

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { SalesOrder } from '../types/salesOrderTypes';
import { PaginationMeta } from '../../../components/AdvancedDataTable';
import { mockSalesOrders } from '../../../mocks/salesOrdersMock';

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface QueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: Record<string, any>;
}

export const salesOrdersApi = createApi({
  reducerPath: 'salesOrdersApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/' }),
  tagTypes: ['SalesOrders'],
  endpoints: (builder) => ({
    getSalesOrders: builder.query<PaginatedResponse<SalesOrder>, QueryParams | void>({
      queryFn: async (params = {}) => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 300));

        const {
          page = 1,
          limit = 10,
          search = '',
          sortBy,
          sortOrder = 'desc',
          filters = {},
        } = params;

        let filtered = [...mockSalesOrders];

        // Apply search
        if (search) {
          const searchLower = search.toLowerCase();
          filtered = filtered.filter(order =>
            order.orderNumber?.toLowerCase().includes(searchLower) ||
            order.customerName?.toLowerCase().includes(searchLower) ||
            order.customerId?.toLowerCase().includes(searchLower)
          );
        }

        // Apply filters
        Object.entries(filters).forEach(([key, value]) => {
          if (value) {
            filtered = filtered.filter(order =>
              String(order[key as keyof SalesOrder])
                .toLowerCase()
                .includes(String(value).toLowerCase())
            );
          }
        });

        // Apply sorting
        if (sortBy) {
          filtered.sort((a, b) => {
            const aValue = a[sortBy as keyof SalesOrder];
            const bValue = b[sortBy as keyof SalesOrder];
            
            if (aValue === bValue) return 0;
            const comparison = aValue > bValue ? 1 : -1;
            return sortOrder === 'asc' ? comparison : -comparison;
          });
        }

        // Calculate pagination
        const totalItems = filtered.length;
        const totalPages = Math.ceil(totalItems / limit);
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginatedData = filtered.slice(startIndex, endIndex);

        return {
          data: {
            data: paginatedData,
            meta: {
              currentPage: page,
              totalPages,
              totalItems,
              itemsPerPage: limit,
            },
          },
        };
      },
      providesTags: ['SalesOrders'],
    }),
    
    // Keep other endpoints (deleteSalesOrder, etc.)
    deleteSalesOrder: builder.mutation<void, string>({
      queryFn: async (id) => {
        // Existing delete logic
        return { data: undefined };
      },
      invalidatesTags: ['SalesOrders'],
    }),
  }),
});

export const { useGetSalesOrdersQuery, useDeleteSalesOrderMutation } = salesOrdersApi;
```

### Step 2: Update List Component

**Example**: Sales Orders List

```typescript
// /features/sales-orders/components/SalesOrders.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { AdvancedDataTable, ColumnDef, ServerSideState } from "../../../components/AdvancedDataTable";
import { Edit, Trash2, Plus, Printer } from "lucide-react";
import { format } from "date-fns";
import { useGetSalesOrdersQuery, useDeleteSalesOrderMutation } from "../api/salesOrdersApi";
import { toast } from "sonner@2.0.3";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../../components/ui/alert-dialog";
import { SalesOrderPrint } from "../../../components/SalesOrderPrint";
import type { SalesOrder } from "../types/salesOrderTypes";

export function SalesOrders() {
  const navigate = useNavigate();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedSalesOrder, setSelectedSalesOrder] = useState<SalesOrder | null>(null);
  const [printingSalesOrder, setPrintingSalesOrder] = useState<SalesOrder | null>(null);

  // Server-side state
  const [serverState, setServerState] = useState<ServerSideState>({
    page: 1,
    limit: 10,
    search: '',
    sortBy: undefined,
    sortOrder: 'desc',
    filters: {},
  });

  // Fetch data with server-side parameters
  const { data: response, isLoading } = useGetSalesOrdersQuery(serverState);
  const salesOrders = response?.data || [];
  const paginationMeta = response?.meta;

  const [deleteSalesOrder] = useDeleteSalesOrderMutation();

  const handleEdit = (salesOrder: SalesOrder) => {
    navigate(`/sales-orders/entry/${salesOrder.id}`);
  };

  const handleDelete = async () => {
    if (!selectedSalesOrder) return;

    try {
      await deleteSalesOrder(selectedSalesOrder.id).unwrap();
      toast.success("Sales order deleted successfully");
      setDeleteDialogOpen(false);
      setSelectedSalesOrder(null);
    } catch (error) {
      toast.error("Failed to delete sales order");
      console.error(error);
    }
  };

  const handleDeleteClick = (salesOrder: SalesOrder) => {
    setSelectedSalesOrder(salesOrder);
    setDeleteDialogOpen(true);
  };

  const handlePrintClick = (salesOrder: SalesOrder) => {
    setPrintingSalesOrder(salesOrder);
  };

  // Handle server-side state changes
  const handleServerStateChange = (newState: ServerSideState) => {
    setServerState(newState);
  };

  const columns: ColumnDef[] = [
    {
      id: "orderNumber",
      header: "Order #",
      accessorKey: "orderNumber",
      enableSorting: true,
      enableFiltering: true,
      width: "140px",
      cell: (row) => (
        <div className="font-mono font-medium text-primary">
          {row.orderNumber}
        </div>
      ),
    },
    // ... rest of columns
    {
      id: "actions",
      header: "Actions",
      accessorKey: "id",
      enableSorting: false,
      width: "150px",
      cell: (row) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleEdit(row as SalesOrder)}
            title="Edit Sales Order"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDeleteClick(row as SalesOrder)}
            title="Delete Sales Order"
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handlePrintClick(row as SalesOrder)}
            title="Print Sales Order"
          >
            <Printer className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Sales Orders</h1>
          <p className="text-muted-foreground">
            Manage customer orders and track order fulfillment
          </p>
        </div>
        <Button onClick={() => navigate("/sales-orders/entry/new")}>
          <Plus className="mr-2 h-4 w-4" />
          New Order
        </Button>
      </div>

      <AdvancedDataTable
        data={salesOrders}
        columns={columns}
        isLoading={isLoading}
        searchPlaceholder="Search sales orders..."
        searchKeys={["orderNumber", "customerName", "customerId"]}
        // Enable server-side mode
        serverSide={true}
        paginationMeta={paginationMeta}
        onServerStateChange={handleServerStateChange}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete sales order{" "}
              <span className="font-semibold">{selectedSalesOrder?.orderNumber}</span>.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {printingSalesOrder && (
        <SalesOrderPrint
          order={printingSalesOrder}
          onClose={() => setPrintingSalesOrder(null)}
        />
      )}
    </div>
  );
}
```

---

## 📋 Modules to Update

### Priority 1 - High Traffic Lists (Update These First)

| Module | List File | API File | Status |
|--------|-----------|----------|--------|
| **Invoices** | `/pages/Invoices/InvoicesPage.tsx` | `/features/invoices/api/invoicesApi.ts` | ⏳ Pending |
| **Sales Orders** | `/features/sales-orders/components/SalesOrders.tsx` | `/features/sales-orders/api/salesOrdersApi.ts` | ⏳ Pending |
| **Purchase Orders** | `/features/purchase-orders/components/PurchaseOrders.tsx` | `/features/purchase-orders/api/purchaseOrdersApi.ts` | ⏳ Pending |
| **Products** | `/features/products/components/Products.tsx` | `/features/products/api/productsApi.ts` | ⏳ Pending |
| **Customers** | `/features/customers/components/Customers.tsx` | `/features/customers/api/customersApi.ts` | ⏳ Pending |

### Priority 2 - Moderate Traffic Lists

| Module | List File | API File | Status |
|--------|-----------|----------|--------|
| **Suppliers** | `/features/suppliers/components/Suppliers.tsx` | `/features/suppliers/api/suppliersApi.ts` | ⏳ Pending |
| **Expenses** | `/features/expenses/components/ExpenseList.tsx` | `/features/expenses/api/expensesApi.ts` | ⏳ Pending |
| **Vouchers** | `/features/vouchers/components/VoucherList.tsx` | `/features/vouchers/api/vouchersApi.ts` | ⏳ Pending |
| **Purchases** | `/features/purchases/components/Purchases.tsx` | `/features/purchases/api/purchasesApi.ts` | ⏳ Pending |
| **Outward Challan** | `/features/outward-challan/components/OutwardChallan.tsx` | `/features/outward-challan/api/outwardChallanApi.ts` | ⏳ Pending |

### Priority 3 - Low Traffic / Master Lists

| Module | List File | API File | Status |
|--------|-----------|----------|--------|
| **Categories** | `/features/categories/components/Categories.tsx` | `/features/categories/api/categoriesApi.ts` | ⏳ Pending |
| **Cities** | `/features/cities/components/Cities.tsx` | `/features/cities/api/citiesApi.ts` | ⏳ Pending |
| **Brokers** | `/features/brokers/components/Brokers.tsx` | `/features/brokers/api/brokersApi.ts` | ⏳ Pending |
| **Transport** | `/features/transport/components/TransportList.tsx` | `/features/transport/api/transportApi.ts` | ⏳ Pending |
| **Salespersons** | `/features/salespersons/components/Salespersons.tsx` | `/features/salespersons/api/salespersonsApi.ts` | ⏳ Pending |

---

## 🎯 Quick Implementation Checklist

For each module:

### API Layer (5-10 minutes per module)
- [ ] Add `PaginatedResponse<T>` and `QueryParams` interfaces
- [ ] Update query to accept pagination parameters
- [ ] Implement search filtering
- [ ] Implement column filtering
- [ ] Implement sorting
- [ ] Implement pagination logic
- [ ] Return data + meta in response

### Component Layer (5 minutes per module)
- [ ] Add `serverState` useState hook
- [ ] Update query hook to pass `serverState`
- [ ] Extract `data` and `meta` from response
- [ ] Add `handleServerStateChange` function
- [ ] Pass `serverSide={true}` to AdvancedDataTable
- [ ] Pass `paginationMeta` to AdvancedDataTable
- [ ] Pass `onServerStateChange` to AdvancedDataTable

---

## 🚀 Benefits of Server-Side Pagination

### Performance
- ✅ **Faster initial load** - Only loads current page data
- ✅ **Reduced memory usage** - Don't store all records in browser
- ✅ **Better for large datasets** - 1000+ records handled smoothly

### User Experience
- ✅ **Instant pagination** - No client-side processing delay
- ✅ **Real-time search** - Search against full dataset
- ✅ **Faster filtering** - Server handles complex queries
- ✅ **Better sorting** - Database-level sorting is faster

### Scalability
- ✅ **Database optimization** - Use indexes for faster queries
- ✅ **Caching** - Can cache frequently accessed pages
- ✅ **API efficiency** - Transfer less data over network
- ✅ **Future-proof** - Ready for real backend integration

---

## 🔍 Testing Checklist

For each implementation:

- [ ] Pagination works (next/previous/first/last)
- [ ] Page size selector works (10/20/50/100)
- [ ] Search filters correctly
- [ ] Column filters work
- [ ] Sorting works (asc/desc)
- [ ] Loading states show correctly
- [ ] Empty states display properly
- [ ] Row counts are accurate
- [ ] Actions (edit/delete/print) still work
- [ ] Performance is improved

---

## 📊 Implementation Progress Tracker

**Total Modules**: 25  
**Completed**: 0  
**In Progress**: 0  
**Pending**: 25  

### Progress by Priority
- **Priority 1** (5 modules): 0% complete
- **Priority 2** (5 modules): 0% complete
- **Priority 3** (5 modules): 0% complete
- **Other** (10 modules): 0% complete

---

## 🎓 Advanced Features (Optional)

### 1. Debounced Search
```typescript
import { useDebounce } from '../../../hooks/useDebounce';

const [searchInput, setSearchInput] = useState('');
const debouncedSearch = useDebounce(searchInput, 500);

useEffect(() => {
  setServerState(prev => ({ ...prev, search: debouncedSearch }));
}, [debouncedSearch]);
```

### 2. URL Query Parameters
```typescript
import { useSearchParams } from 'react-router-dom';

const [searchParams, setSearchParams] = useSearchParams();

const handleServerStateChange = (newState: ServerSideState) => {
  setServerState(newState);
  setSearchParams({
    page: String(newState.page),
    limit: String(newState.limit),
    search: newState.search || '',
  });
};
```

### 3. Saved Filters
```typescript
const saveFilters = () => {
  localStorage.setItem('salesOrders_filters', JSON.stringify(serverState));
};

const loadFilters = () => {
  const saved = localStorage.getItem('salesOrders_filters');
  if (saved) {
    setServerState(JSON.parse(saved));
  }
};
```

---

## ⚡ Quick Start - Copy/Paste Template

### API Template
```typescript
export const [MODULE]Api = createApi({
  // ... existing config
  endpoints: (builder) => ({
    get[MODULE]: builder.query<PaginatedResponse<[TYPE]>, QueryParams | void>({
      queryFn: async (params = {}) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        const { page = 1, limit = 10, search = '', sortBy, sortOrder = 'desc', filters = {} } = params;
        
        let filtered = [...mock[MODULE]];
        
        // Search
        if (search) {
          filtered = filtered.filter(item => /* search logic */);
        }
        
        // Filters
        Object.entries(filters).forEach(([key, value]) => {
          if (value) filtered = filtered.filter(item => /* filter logic */);
        });
        
        // Sort
        if (sortBy) {
          filtered.sort((a, b) => /* sort logic */);
        }
        
        // Paginate
        const totalItems = filtered.length;
        const totalPages = Math.ceil(totalItems / limit);
        const paginatedData = filtered.slice((page - 1) * limit, page * limit);
        
        return {
          data: {
            data: paginatedData,
            meta: { currentPage: page, totalPages, totalItems, itemsPerPage: limit },
          },
        };
      },
      providesTags: ['[MODULE]'],
    }),
  }),
});
```

### Component Template
```typescript
const [serverState, setServerState] = useState<ServerSideState>({
  page: 1,
  limit: 10,
  search: '',
  sortBy: undefined,
  sortOrder: 'desc',
  filters: {},
});

const { data: response, isLoading } = useGet[MODULE]Query(serverState);
const items = response?.data || [];
const paginationMeta = response?.meta;

return (
  <AdvancedDataTable
    data={items}
    columns={columns}
    isLoading={isLoading}
    serverSide={true}
    paginationMeta={paginationMeta}
    onServerStateChange={setServerState}
  />
);
```

---

## 📞 Support

If you encounter issues:
1. Check that API returns `{ data: [], meta: {} }` format
2. Verify `serverSide={true}` is set
3. Ensure `onServerStateChange` is connected
4. Check console for errors
5. Verify mock data exists

---

**Created**: November 20, 2024  
**Status**: Ready for Implementation  
**Estimated Time**: 3-4 hours for all 25 modules  
**Priority**: High - Improves performance significantly
