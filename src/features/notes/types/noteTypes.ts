export interface DebitNote {
  id: string;
  noteNumber: string;
  noteDate: string;
  supplierId: string;
  supplierName?: string;
  referenceNumber?: string;
  items: NoteItem[];
  total: number;
  reason: string;
  status: 'pending' | 'approved';
  createdAt: string;
  updatedAt: string;
}

export interface CreditNote {
  id: string;
  noteNumber: string;
  noteDate: string;
  customerId: string;
  customerName?: string;
  referenceNumber?: string;
  items: NoteItem[];
  total: number;
  reason: string;
  status: 'pending' | 'approved';
  createdAt: string;
  updatedAt: string;
}

export interface NoteItem {
  id: string;
  productId: string;
  productName?: string;
  quantity: number;
  rate: number;
  amount: number;
}
