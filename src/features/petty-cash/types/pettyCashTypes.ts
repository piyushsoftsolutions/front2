/**
 * Petty Cash feature types
 * Petty cash book related interfaces and types
 */

export type PettyCashTransactionType = 'CASH_RECEIVED' | 'EXPENSE';

export interface PettyCashExpenseImage {
  id: string;
  name: string;
  url: string;
  size: number;
  uploadedAt: string;
}

export interface PettyCash {
  id: string;
  voucherNo: string;
  date: string;
  transactionType: PettyCashTransactionType;
  
  // For Cash Received
  receivedFrom?: string;
  receivedAmount?: number;
  
  // For Expense
  expenseCategory?: string;
  expenseDescription?: string;
  expenseAmount?: number;
  payeeName?: string;
  billNo?: string;
  images?: PettyCashExpenseImage[];
  
  // Common
  narration: string;
  balance: number;
  companyId: string;
  divisionId: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface PettyCashFormData {
  voucherNo: string;
  date: string;
  transactionType: PettyCashTransactionType;
  
  // For Cash Received
  receivedFrom?: string;
  receivedAmount?: number;
  
  // For Expense
  expenseCategory?: string;
  expenseDescription?: string;
  expenseAmount?: number;
  payeeName?: string;
  billNo?: string;
  images?: PettyCashExpenseImage[];
  
  // Common
  narration: string;
}

export interface PettyCashFilters {
  search?: string;
  transactionType?: PettyCashTransactionType | 'ALL';
  dateFrom?: string;
  dateTo?: string;
  expenseCategory?: string;
}

export interface PettyCashStats {
  openingBalance: number;
  totalReceived: number;
  totalExpenses: number;
  currentBalance: number;
  transactionCount: number;
}
