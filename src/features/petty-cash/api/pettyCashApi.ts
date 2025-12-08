/**
 * Petty Cash API
 * RTK Query API for petty cash operations
 */

import { createApi } from '@reduxjs/toolkit/query/react';
import { fetchBaseQuery } from '@reduxjs/toolkit/query';
import type { PettyCash, PettyCashFormData, PettyCashFilters, PettyCashStats } from '../types/pettyCashTypes';

// Mock data for development
const mockPettyCashTransactions: PettyCash[] = [
  {
    id: '1',
    voucherNo: 'PCB-001',
    date: '2024-01-15',
    transactionType: 'CASH_RECEIVED',
    receivedFrom: 'Main Cash Account',
    receivedAmount: 10000,
    narration: 'Opening petty cash for the month',
    balance: 10000,
    companyId: 'comp-1',
    divisionId: 'div-1',
    createdBy: 'user-1',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    voucherNo: 'PCB-002',
    date: '2024-01-16',
    transactionType: 'EXPENSE',
    expenseCategory: 'Office Supplies',
    expenseDescription: 'Printer paper and stationery',
    expenseAmount: 450,
    payeeName: 'ABC Stationers',
    billNo: 'INV-2024-101',
    narration: 'Office supplies purchase',
    balance: 9550,
    images: [
      {
        id: 'img-1',
        name: 'receipt-001.jpg',
        url: 'https://images.unsplash.com/photo-1554224311-beee1245cf2a?w=400',
        size: 125000,
        uploadedAt: '2024-01-16T11:00:00Z',
      },
    ],
    companyId: 'comp-1',
    divisionId: 'div-1',
    createdBy: 'user-1',
    createdAt: '2024-01-16T11:00:00Z',
    updatedAt: '2024-01-16T11:00:00Z',
  },
  {
    id: '3',
    voucherNo: 'PCB-003',
    date: '2024-01-17',
    transactionType: 'EXPENSE',
    expenseCategory: 'Travel',
    expenseDescription: 'Local travel for client meeting',
    expenseAmount: 350,
    payeeName: 'Uber',
    billNo: '',
    narration: 'Client meeting travel expense',
    balance: 9200,
    images: [],
    companyId: 'comp-1',
    divisionId: 'div-1',
    createdBy: 'user-1',
    createdAt: '2024-01-17T14:30:00Z',
    updatedAt: '2024-01-17T14:30:00Z',
  },
  {
    id: '4',
    voucherNo: 'PCB-004',
    date: '2024-01-18',
    transactionType: 'EXPENSE',
    expenseCategory: 'Refreshments',
    expenseDescription: 'Tea and snacks for office',
    expenseAmount: 280,
    payeeName: 'Local Vendor',
    billNo: '',
    narration: 'Office refreshments',
    balance: 8920,
    images: [],
    companyId: 'comp-1',
    divisionId: 'div-1',
    createdBy: 'user-1',
    createdAt: '2024-01-18T10:15:00Z',
    updatedAt: '2024-01-18T10:15:00Z',
  },
];

let mockData = [...mockPettyCashTransactions];
let nextId = 5;

export const pettyCashApi = createApi({
  reducerPath: 'pettyCashApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['PettyCash', 'PettyCashStats'],
  endpoints: (builder) => ({
    getPettyCashTransactions: builder.query<PettyCash[], PettyCashFilters>({
      queryFn: async (filters) => {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 300));

        let filtered = [...mockData];

        // Apply filters
        if (filters.search) {
          const search = filters.search.toLowerCase();
          filtered = filtered.filter(
            (pc) =>
              pc.voucherNo.toLowerCase().includes(search) ||
              pc.narration?.toLowerCase().includes(search) ||
              pc.payeeName?.toLowerCase().includes(search) ||
              pc.receivedFrom?.toLowerCase().includes(search)
          );
        }

        if (filters.transactionType && filters.transactionType !== 'ALL') {
          filtered = filtered.filter((pc) => pc.transactionType === filters.transactionType);
        }

        if (filters.dateFrom) {
          filtered = filtered.filter((pc) => pc.date >= filters.dateFrom!);
        }

        if (filters.dateTo) {
          filtered = filtered.filter((pc) => pc.date <= filters.dateTo!);
        }

        if (filters.expenseCategory) {
          filtered = filtered.filter((pc) => pc.expenseCategory === filters.expenseCategory);
        }

        // Sort by date and voucher number (descending)
        filtered.sort((a, b) => {
          const dateCompare = b.date.localeCompare(a.date);
          if (dateCompare !== 0) return dateCompare;
          return b.voucherNo.localeCompare(a.voucherNo);
        });

        return { data: filtered };
      },
      providesTags: ['PettyCash'],
    }),

    getPettyCashById: builder.query<PettyCash, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 200));
        const transaction = mockData.find((pc) => pc.id === id);
        if (!transaction) {
          return { error: { status: 404, data: 'Petty cash transaction not found' } };
        }
        return { data: transaction };
      },
      providesTags: (result, error, id) => [{ type: 'PettyCash', id }],
    }),

    getPettyCashStats: builder.query<PettyCashStats, void>({
      queryFn: async () => {
        await new Promise((resolve) => setTimeout(resolve, 200));

        const stats: PettyCashStats = {
          openingBalance: 10000,
          totalReceived: mockData
            .filter((pc) => pc.transactionType === 'CASH_RECEIVED')
            .reduce((sum, pc) => sum + (pc.receivedAmount || 0), 0),
          totalExpenses: mockData
            .filter((pc) => pc.transactionType === 'EXPENSE')
            .reduce((sum, pc) => sum + (pc.expenseAmount || 0), 0),
          currentBalance: mockData.length > 0 ? mockData[mockData.length - 1].balance : 10000,
          transactionCount: mockData.length,
        };

        return { data: stats };
      },
      providesTags: ['PettyCashStats'],
    }),

    createPettyCashTransaction: builder.mutation<PettyCash, PettyCashFormData>({
      queryFn: async (formData) => {
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Calculate new balance
        const lastTransaction = mockData.length > 0 ? mockData[mockData.length - 1] : null;
        const currentBalance = lastTransaction ? lastTransaction.balance : 0;

        let newBalance = currentBalance;
        if (formData.transactionType === 'CASH_RECEIVED') {
          newBalance += formData.receivedAmount || 0;
        } else {
          newBalance -= formData.expenseAmount || 0;
        }

        const newTransaction: PettyCash = {
          id: `${nextId++}`,
          ...formData,
          balance: newBalance,
          companyId: 'comp-1',
          divisionId: 'div-1',
          createdBy: 'user-1',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        mockData.push(newTransaction);
        return { data: newTransaction };
      },
      invalidatesTags: ['PettyCash', 'PettyCashStats'],
    }),

    updatePettyCashTransaction: builder.mutation<PettyCash, { id: string } & Partial<PettyCashFormData>>({
      queryFn: async ({ id, ...updates }) => {
        await new Promise((resolve) => setTimeout(resolve, 500));

        const index = mockData.findIndex((pc) => pc.id === id);
        if (index === -1) {
          return { error: { status: 404, data: 'Petty cash transaction not found' } };
        }

        const updatedTransaction = {
          ...mockData[index],
          ...updates,
          updatedAt: new Date().toISOString(),
        };

        mockData[index] = updatedTransaction;

        // Recalculate balances for all transactions after this one
        for (let i = index; i < mockData.length; i++) {
          if (i === 0) {
            mockData[i].balance =
              mockData[i].transactionType === 'CASH_RECEIVED'
                ? mockData[i].receivedAmount || 0
                : -(mockData[i].expenseAmount || 0);
          } else {
            const prevBalance = mockData[i - 1].balance;
            mockData[i].balance =
              mockData[i].transactionType === 'CASH_RECEIVED'
                ? prevBalance + (mockData[i].receivedAmount || 0)
                : prevBalance - (mockData[i].expenseAmount || 0);
          }
        }

        return { data: updatedTransaction };
      },
      invalidatesTags: ['PettyCash', 'PettyCashStats'],
    }),

    deletePettyCashTransaction: builder.mutation<void, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 300));

        const index = mockData.findIndex((pc) => pc.id === id);
        if (index === -1) {
          return { error: { status: 404, data: 'Petty cash transaction not found' } };
        }

        mockData.splice(index, 1);

        // Recalculate balances
        for (let i = index; i < mockData.length; i++) {
          if (i === 0) {
            mockData[i].balance =
              mockData[i].transactionType === 'CASH_RECEIVED'
                ? mockData[i].receivedAmount || 0
                : -(mockData[i].expenseAmount || 0);
          } else {
            const prevBalance = mockData[i - 1].balance;
            mockData[i].balance =
              mockData[i].transactionType === 'CASH_RECEIVED'
                ? prevBalance + (mockData[i].receivedAmount || 0)
                : prevBalance - (mockData[i].expenseAmount || 0);
          }
        }

        return { data: undefined };
      },
      invalidatesTags: ['PettyCash', 'PettyCashStats'],
    }),
  }),
});

export const {
  useGetPettyCashTransactionsQuery,
  useGetPettyCashByIdQuery,
  useGetPettyCashStatsQuery,
  useCreatePettyCashTransactionMutation,
  useUpdatePettyCashTransactionMutation,
  useDeletePettyCashTransactionMutation,
} = pettyCashApi;
