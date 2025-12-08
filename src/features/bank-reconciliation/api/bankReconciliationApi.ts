import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { BankReconciliation, BankReconciliationEntry, BankStatement } from '../types/bankReconciliationTypes';
import type { AutocompleteOption } from '../../../app/types';

// Mock data for bank reconciliation
const mockBankReconciliations: BankReconciliation[] = [
  {
    id: '1',
    bankAccountId: 'BANK001',
    bankAccountName: 'HDFC Bank - Current Account',
    statementDate: '2025-01-31',
    statementBalance: 250000,
    bookBalance: 248500,
    difference: -1500,
    entries: [
      {
        id: 'E1',
        date: '2025-01-28',
        voucherNumber: 'PMT-001',
        voucherType: 'Payment',
        particulars: 'Payment to ABC Suppliers',
        withdrawals: 50000,
        deposits: 0,
        balance: 248500,
        chequeNumber: 'CHQ123456',
        chequeDate: '2025-01-28',
        status: 'cleared',
        bankDate: '2025-01-30',
        reconciliationDate: '2025-01-31',
      },
      {
        id: 'E2',
        date: '2025-01-29',
        voucherNumber: 'RCT-002',
        voucherType: 'Receipt',
        particulars: 'Receipt from Customer XYZ',
        withdrawals: 0,
        deposits: 75000,
        balance: 323500,
        status: 'unreconciled',
      },
    ],
    unreconciledWithdrawals: 0,
    unreconciledDeposits: 75000,
    createdBy: 'admin',
    createdAt: '2025-01-31T10:00:00Z',
    updatedAt: '2025-01-31T10:00:00Z',
    status: 'in-progress',
  },
];

const mockBankStatements: BankStatement[] = [
  {
    id: 'BS1',
    date: '2025-01-30',
    description: 'CHQ No. 123456 - ABC Suppliers',
    chequeNumber: 'CHQ123456',
    withdrawals: 50000,
    deposits: 0,
    balance: 250000,
    matched: true,
    matchedVoucherId: 'PMT-001',
  },
  {
    id: 'BS2',
    date: '2025-01-31',
    description: 'NEFT Transfer - Customer ABC',
    withdrawals: 0,
    deposits: 100000,
    balance: 350000,
    matched: false,
  },
];

let bankReconciliationsData = [...mockBankReconciliations];
let bankStatementsData = [...mockBankStatements];

export const bankReconciliationApi = createApi({
  reducerPath: 'bankReconciliationApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['BankReconciliation', 'BankStatement'],
  endpoints: (builder) => ({
    getBankReconciliations: builder.query<BankReconciliation[], void>({
      queryFn: async () => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return { data: bankReconciliationsData };
      },
      providesTags: ['BankReconciliation'],
    }),

    getBankReconciliationById: builder.query<BankReconciliation, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 200));
        const reconciliation = bankReconciliationsData.find((r) => r.id === id);
        if (!reconciliation) {
          return { error: { status: 404, data: 'Bank Reconciliation not found' } };
        }
        return { data: reconciliation };
      },
      providesTags: (_result, _error, id) => [{ type: 'BankReconciliation', id }],
    }),

    getBankReconciliationEntries: builder.query<BankReconciliationEntry[], {
      bankAccountId: string;
      fromDate: string;
      toDate: string;
    }>({
      queryFn: async ({ bankAccountId, fromDate, toDate }) => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        // In real implementation, fetch vouchers from the specified date range
        const reconciliation = bankReconciliationsData.find((r) => r.bankAccountId === bankAccountId);
        return { data: reconciliation?.entries || [] };
      },
      providesTags: ['BankReconciliation'],
    }),

    getBankStatements: builder.query<BankStatement[], string>({
      queryFn: async (bankAccountId) => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        // Filter statements by bank account
        return { data: bankStatementsData };
      },
      providesTags: ['BankStatement'],
    }),

    createBankReconciliation: builder.mutation<BankReconciliation, Partial<BankReconciliation>>({
      queryFn: async (newReconciliation) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const reconciliation: BankReconciliation = {
          id: String(bankReconciliationsData.length + 1),
          bankAccountId: newReconciliation.bankAccountId || '',
          bankAccountName: newReconciliation.bankAccountName || '',
          statementDate: newReconciliation.statementDate || new Date().toISOString().split('T')[0],
          statementBalance: newReconciliation.statementBalance || 0,
          bookBalance: newReconciliation.bookBalance || 0,
          difference: (newReconciliation.statementBalance || 0) - (newReconciliation.bookBalance || 0),
          entries: newReconciliation.entries || [],
          unreconciledWithdrawals: newReconciliation.unreconciledWithdrawals || 0,
          unreconciledDeposits: newReconciliation.unreconciledDeposits || 0,
          createdBy: 'admin',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          status: newReconciliation.status || 'draft',
        };
        bankReconciliationsData.push(reconciliation);
        return { data: reconciliation };
      },
      invalidatesTags: ['BankReconciliation'],
    }),

    updateBankReconciliation: builder.mutation<BankReconciliation, { id: string } & Partial<BankReconciliation>>({
      queryFn: async ({ id, ...updates }) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const index = bankReconciliationsData.findIndex((r) => r.id === id);
        if (index === -1) {
          return { error: { status: 404, data: 'Bank Reconciliation not found' } };
        }
        const updatedReconciliation = {
          ...bankReconciliationsData[index],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        bankReconciliationsData[index] = updatedReconciliation;
        return { data: updatedReconciliation };
      },
      invalidatesTags: (_result, _error, { id }) => [
        'BankReconciliation',
        { type: 'BankReconciliation', id },
      ],
    }),

    reconcileEntry: builder.mutation<void, {
      reconciliationId: string;
      entryId: string;
      bankDate: string;
      remarks?: string;
    }>({
      queryFn: async ({ reconciliationId, entryId, bankDate, remarks }) => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        const reconciliation = bankReconciliationsData.find((r) => r.id === reconciliationId);
        if (reconciliation) {
          const entry = reconciliation.entries.find((e) => e.id === entryId);
          if (entry) {
            entry.status = 'reconciled';
            entry.bankDate = bankDate;
            entry.reconciliationDate = new Date().toISOString().split('T')[0];
            entry.remarks = remarks;
          }
        }
        return { data: undefined };
      },
      invalidatesTags: ['BankReconciliation'],
    }),

    unreconcileEntry: builder.mutation<void, {
      reconciliationId: string;
      entryId: string;
    }>({
      queryFn: async ({ reconciliationId, entryId }) => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        const reconciliation = bankReconciliationsData.find((r) => r.id === reconciliationId);
        if (reconciliation) {
          const entry = reconciliation.entries.find((e) => e.id === entryId);
          if (entry) {
            entry.status = 'unreconciled';
            entry.bankDate = undefined;
            entry.reconciliationDate = undefined;
            entry.remarks = undefined;
          }
        }
        return { data: undefined };
      },
      invalidatesTags: ['BankReconciliation'],
    }),

    importBankStatement: builder.mutation<BankStatement[], {
      bankAccountId: string;
      statements: Partial<BankStatement>[];
    }>({
      queryFn: async ({ bankAccountId, statements }) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const newStatements: BankStatement[] = statements.map((s, index) => ({
          id: `BS${bankStatementsData.length + index + 1}`,
          date: s.date || '',
          description: s.description || '',
          chequeNumber: s.chequeNumber,
          withdrawals: s.withdrawals || 0,
          deposits: s.deposits || 0,
          balance: s.balance || 0,
          matched: false,
        }));
        bankStatementsData.push(...newStatements);
        return { data: newStatements };
      },
      invalidatesTags: ['BankStatement'],
    }),

    deleteBankReconciliation: builder.mutation<void, string>({
      queryFn: async (id) => {
        await new Promise((resolve) => setTimeout(resolve, 300));
        const index = bankReconciliationsData.findIndex((r) => r.id === id);
        if (index === -1) {
          return { error: { status: 404, data: 'Bank Reconciliation not found' } };
        }
        bankReconciliationsData.splice(index, 1);
        return { data: undefined };
      },
      invalidatesTags: ['BankReconciliation'],
    }),
  }),
});

export const {
  useGetBankReconciliationsQuery,
  useGetBankReconciliationByIdQuery,
  useGetBankReconciliationEntriesQuery,
  useGetBankStatementsQuery,
  useCreateBankReconciliationMutation,
  useUpdateBankReconciliationMutation,
  useReconcileEntryMutation,
  useUnreconcileEntryMutation,
  useImportBankStatementMutation,
  useDeleteBankReconciliationMutation,
} = bankReconciliationApi;
