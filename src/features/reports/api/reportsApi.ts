import { createApi } from '@reduxjs/toolkit/query/react';
import { createAuthBaseQuery } from '../../../services/apiUtils';

// ==================== TYPE DEFINITIONS ====================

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

export interface BalanceSheetFilters {
  asOnDate?: string;
  companyId?: string;
  divisionId?: string;
}

export interface BalanceSheetResponse {
  assets: {
    fixedAssets: Array<{ name: string; amount: number }>;
    currentAssets: Array<{ name: string; amount: number }>;
    totalFixedAssets: number;
    totalCurrentAssets: number;
    totalAssets: number;
  };
  liabilities: {
    capital: Array<{ name: string; amount: number }>;
    loans: Array<{ name: string; amount: number }>;
    currentLiabilities: Array<{ name: string; amount: number }>;
    totalCapital: number;
    totalLoans: number;
    totalCurrentLiabilities: number;
    totalLiabilities: number;
  };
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

export interface OutstandingReportFilters {
  asOnDate?: string;
  partyType?: 'customer' | 'supplier' | 'all';
}

export interface OutstandingData {
  partyCode: string;
  partyName: string;
  partyType: string;
  totalInvoiceAmount: number;
  totalPaidAmount: number;
  outstandingAmount: number;
  days0to30: number;
  days31to60: number;
  days61to90: number;
  daysAbove90: number;
}

export interface OutstandingReportResponse {
  data: OutstandingData[];
  totals: {
    totalOutstanding: number;
    days0to30: number;
    days31to60: number;
    days61to90: number;
    daysAbove90: number;
  };
}

export interface DayBookFilters {
  date: string;
}

export interface DayBookEntry {
  voucherNumber: string;
  voucherType: string;
  partyName: string;
  narration: string;
  debitAmount: number;
  creditAmount: number;
}

export interface DayBookResponse {
  date: string;
  entries: DayBookEntry[];
  totalDebit: number;
  totalCredit: number;
}

export interface CashBankBookFilters {
  accountId: string;
  fromDate?: string;
  toDate?: string;
}

export interface CashBankBookEntry {
  date: string;
  voucherNumber: string;
  voucherType: string;
  particular: string;
  receipt: number;
  payment: number;
  balance: number;
}

export interface CashBankBookResponse {
  accountName: string;
  openingBalance: number;
  entries: CashBankBookEntry[];
  closingBalance: number;
  totalReceipts: number;
  totalPayments: number;
}

// ==================== API DEFINITION ====================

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
    getBalanceSheet: builder.query<BalanceSheetResponse, BalanceSheetFilters>({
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
    getOutstandingReport: builder.query<OutstandingReportResponse, OutstandingReportFilters>({
      query: (filters) => ({
        url: '/reports/outstanding',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== DAY BOOK ====================
    getDayBook: builder.query<DayBookResponse, DayBookFilters>({
      query: (filters) => ({
        url: '/reports/day-book',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== CASH/BANK BOOK ====================
    getCashBankBook: builder.query<CashBankBookResponse, CashBankBookFilters>({
      query: (filters) => ({
        url: '/reports/cash-bank-book',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== STOCK MOVEMENT ====================
    getStockMovement: builder.query<any, { itemId: string; fromDate?: string; toDate?: string }>({
      query: (filters) => ({
        url: '/reports/stock-movement',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== AGEING ANALYSIS ====================
    getAgeingAnalysis: builder.query<any, { asOnDate?: string; partyType?: string }>({
      query: (filters) => ({
        url: '/reports/ageing-analysis',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== SALES REGISTER ====================
    getSalesRegister: builder.query<any, { fromDate?: string; toDate?: string }>({
      query: (filters) => ({
        url: '/reports/sales-register',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== PURCHASE REGISTER ====================
    getPurchaseRegister: builder.query<any, { fromDate?: string; toDate?: string }>({
      query: (filters) => ({
        url: '/reports/purchase-register',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== TDS REPORT ====================
    getTDSReport: builder.query<any, { fromDate?: string; toDate?: string; section?: string }>({
      query: (filters) => ({
        url: '/reports/tds-report',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== TDS PENDENCY REPORT ====================
    getTDSPendency: builder.query<any, { fromDate?: string; toDate?: string; section?: string; quarter?: string; status?: string }>({
      query: (filters) => ({
        url: '/reports/tds-pendency',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== TDS PAYMENT ====================
    createTDSPayment: builder.mutation<any, any>({
      query: (data) => ({
        url: '/tds/payment',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Reports'],
    }),

    getTDSPayments: builder.query<any, { fromDate?: string; toDate?: string }>({
      query: (filters) => ({
        url: '/tds/payments',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== TDS RETURN GENERATION ====================
    generateTDSReturn: builder.mutation<any, any>({
      query: (data) => ({
        url: '/tds/generate-return',
        method: 'POST',
        body: data,
      }),
    }),

    downloadTDSReturn: builder.mutation<any, any>({
      query: (data) => ({
        url: '/tds/download-return',
        method: 'POST',
        body: data,
        responseHandler: (response) => response.blob(),
      }),
    }),

    // ==================== BANK RECONCILIATION ====================
    getBankReconciliation: builder.query<any, { accountId: string; asOnDate?: string }>({
      query: (filters) => ({
        url: '/reports/bank-reconciliation',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== COST CENTRE REPORT ====================
    getCostCentreReport: builder.query<any, { costCentreId?: string; fromDate?: string; toDate?: string }>({
      query: (filters) => ({
        url: '/reports/cost-centre',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== GROUP SUMMARY ====================
    getGroupSummary: builder.query<any, { groupId?: string; asOnDate?: string }>({
      query: (filters) => ({
        url: '/reports/group-summary',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== RATIO ANALYSIS ====================
    getRatioAnalysis: builder.query<any, { asOnDate?: string }>({
      query: (filters) => ({
        url: '/reports/ratio-analysis',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== CASH FLOW ====================
    getCashFlow: builder.query<any, { fromDate?: string; toDate?: string }>({
      query: (filters) => ({
        url: '/reports/cash-flow',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),

    // ==================== FUND FLOW ====================
    getFundFlow: builder.query<any, { fromDate?: string; toDate?: string }>({
      query: (filters) => ({
        url: '/reports/fund-flow',
        params: filters,
      }),
      providesTags: ['Reports'],
    }),
  }),
});

// ==================== EXPORT HOOKS ====================

export const {
  // Trial Balance
  useGetTrialBalanceQuery,
  useLazyGetTrialBalanceQuery,
  
  // Ledger
  useGetLedgerReportQuery,
  useLazyGetLedgerReportQuery,
  
  // Profit & Loss
  useGetProfitLossQuery,
  useLazyGetProfitLossQuery,
  
  // Balance Sheet
  useGetBalanceSheetQuery,
  useLazyGetBalanceSheetQuery,
  
  // Stock Summary
  useGetStockSummaryQuery,
  useLazyGetStockSummaryQuery,
  
  // GST Report
  useGetGSTReportQuery,
  useLazyGetGSTReportQuery,
  
  // Outstanding Report
  useGetOutstandingReportQuery,
  useLazyGetOutstandingReportQuery,
  
  // Day Book
  useGetDayBookQuery,
  useLazyGetDayBookQuery,
  
  // Cash/Bank Book
  useGetCashBankBookQuery,
  useLazyGetCashBankBookQuery,
  
  // Stock Movement
  useGetStockMovementQuery,
  useLazyGetStockMovementQuery,
  
  // Ageing Analysis
  useGetAgeingAnalysisQuery,
  useLazyGetAgeingAnalysisQuery,
  
  // Sales Register
  useGetSalesRegisterQuery,
  useLazyGetSalesRegisterQuery,
  
  // Purchase Register
  useGetPurchaseRegisterQuery,
  useLazyGetPurchaseRegisterQuery,
  
  // TDS Report
  useGetTDSReportQuery,
  useLazyGetTDSReportQuery,
  
  // TDS Pendency
  useGetTDSPendencyQuery,
  useLazyGetTDSPendencyQuery,
  
  // TDS Payment
  useCreateTDSPaymentMutation,
  useGetTDSPaymentsQuery,
  useLazyGetTDSPaymentsQuery,
  
  // TDS Return Generation
  useGenerateTDSReturnMutation,
  useDownloadTDSReturnMutation,
  
  // Bank Reconciliation
  useGetBankReconciliationQuery,
  useLazyGetBankReconciliationQuery,
  
  // Cost Centre
  useGetCostCentreReportQuery,
  useLazyGetCostCentreReportQuery,
  
  // Group Summary
  useGetGroupSummaryQuery,
  useLazyGetGroupSummaryQuery,
  
  // Ratio Analysis
  useGetRatioAnalysisQuery,
  useLazyGetRatioAnalysisQuery,
  
  // Cash Flow
  useGetCashFlowQuery,
  useLazyGetCashFlowQuery,
  
  // Fund Flow
  useGetFundFlowQuery,
  useLazyGetFundFlowQuery,
} = reportsApi;