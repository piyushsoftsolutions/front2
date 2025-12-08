/**
 * Expenses feature types
 * Expense-related interfaces and types
 */

import type { Expense } from '../../../app/types';

export type { Expense };

export interface ExpenseFormData {
  expenseNumber: string;
  expenseDate: Date;
  accountId: string;
  supplierId?: string;
  divisionId?: string;
  category: string;
  amount: number;
  gstAmount?: number;
  tdsAmount?: number;
  totalAmount: number;
  paymentMode: 'Cash' | 'Bank' | 'Cheque' | 'NEFT' | 'RTGS' | 'UPI';
  referenceNumber?: string;
  description?: string;
  status: 'Draft' | 'Pending' | 'Approved' | 'Paid' | 'Cancelled';
}
