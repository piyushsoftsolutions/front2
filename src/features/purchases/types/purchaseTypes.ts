/**
 * Purchases feature types
 * Purchase-related interfaces and types
 */

import type { Purchase, PurchaseLineItem } from '../../../app/types';

export type { Purchase, PurchaseLineItem };

export interface PurchaseFormData {
  purchaseNumber: string;
  purchaseDate: Date;
  supplierId: string;
  divisionId?: string;
  billNumber?: string;
  billDate?: Date;
  dueDate?: Date;
  lineItems: PurchaseLineItem[];
  narration?: string;
  totalAmount: number;
  taxAmount: number;
  grandTotal: number;
  roundOff?: number;
  status: 'Draft' | 'Pending' | 'Approved' | 'Paid' | 'Cancelled';
}

export interface PurchaseLineFormData {
  productId: string;
  description?: string;
  quantity: number;
  unit: string;
  rate: number;
  amount: number;
  gstRate: number;
  gstAmount: number;
  total: number;
}
