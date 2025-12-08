export interface SalesReturn {
  id: string;
  returnNumber: string;
  returnDate: string;
  customerId: string;
  customerName?: string;
  invoiceId?: string;
  items: SalesReturnItem[];
  subtotal: number;
  tax: number;
  total: number;
  reason?: string;
  status: 'pending' | 'approved' | 'processed';
  createdAt: string;
  updatedAt: string;
}

export interface SalesReturnItem {
  id: string;
  productId: string;
  productName?: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface SalesReturnFormData {
  returnNumber: string;
  returnDate: Date | string;
  customerId: string;
  invoiceId?: string;
  items: SalesReturnItem[];
  reason?: string;
  notes?: string;
  status?: 'pending' | 'approved' | 'processed';
}
