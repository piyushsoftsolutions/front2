export interface BankReconciliationEntry {
  id: string;
  date: string;
  voucherNumber: string;
  voucherType: 'Payment' | 'Receipt' | 'Contra' | 'Journal';
  particulars: string;
  withdrawals: number;
  deposits: number;
  balance: number;
  chequeNumber?: string;
  chequeDate?: string;
  bankDate?: string;
  status: 'unreconciled' | 'reconciled' | 'cleared' | 'cancelled';
  reconciliationDate?: string;
  remarks?: string;
}

export interface BankReconciliation {
  id: string;
  bankAccountId: string;
  bankAccountName: string;
  statementDate: string;
  statementBalance: number;
  bookBalance: number;
  difference: number;
  entries: BankReconciliationEntry[];
  unreconciledWithdrawals: number;
  unreconciledDeposits: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'in-progress' | 'completed' | 'reviewed';
}

export interface BankReconciliationFormData {
  bankAccountId: string;
  statementDate: Date;
  statementBalance: number;
  fromDate: Date;
  toDate: Date;
  remarks?: string;
}

export interface BankReconciliationMatch {
  entryId: string;
  bankDate: string;
  reconciled: boolean;
  remarks?: string;
}

export interface BankStatement {
  id: string;
  date: string;
  description: string;
  chequeNumber?: string;
  withdrawals: number;
  deposits: number;
  balance: number;
  matched: boolean;
  matchedVoucherId?: string;
}
