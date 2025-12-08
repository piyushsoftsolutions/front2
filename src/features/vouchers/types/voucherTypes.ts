/**
 * Vouchers feature types
 * Voucher-related interfaces and types
 */

import type { Voucher, VoucherLine, BillReference } from '../../../app/types';

export type { Voucher, VoucherLine, BillReference };

export interface ChequeDetails {
  chequeNumber: string;
  chequeDate: string;
  bankName: string;
  bankAccountId: string;
  bankAccountNumber?: string;
  ifscCode?: string;
  micrCode?: string;
  isAccountPayee: boolean;
  clearanceDate?: string;
  clearanceStatus: 'issued' | 'presented' | 'cleared' | 'bounced' | 'cancelled';
  favouringName?: string;
}

export interface VoucherFormData {
  voucherNumber: string;
  voucherDate: Date;
  voucherType: 'receipt' | 'payment' | 'contra' | 'journal' | 'expense' | 'tds-gst' | 'sales' | 'purchase';
  divisionId?: string;
  division?: string;
  referenceNumber?: string;
  referenceDate?: Date;
  lines: VoucherLine[];
  narration?: string;
  description?: string;
  numberingSeries?: string;
  contraAccount?: string;
  totalDebit: number;
  totalCredit: number;
  status: 'draft' | 'posted' | 'cancelled';
  approvalStatus?: 'pending' | 'approved' | 'rejected';
  attachments?: string[];
  isInterCompany?: boolean;
  targetCompany?: string;
  targetDivision?: string;
  linkedVoucherNumber?: string;
  
  // Cheque details for payment vouchers
  paymentMode?: 'cash' | 'cheque' | 'neft' | 'rtgs' | 'upi' | 'online';
  chequeDetails?: ChequeDetails;
}

export interface VoucherLineFormData {
  accountId: string;
  debit: number;
  credit: number;
  narration?: string;
  costCentreId?: string;
  billReferences?: BillReference[];
  // GST/TDS Master References
  gstMasterId?: string;
  gstRate?: number;
  gstAmount?: number;
  tdsMasterId?: string;
  tdsRate?: number;
  tdsAmount?: number;
  baseAmount?: number;
}
