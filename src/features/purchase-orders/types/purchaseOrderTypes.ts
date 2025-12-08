import type { EnhancedLineItem } from '../../../components/EnhancedLineItems';

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  orderDate: string;
  supplierId: string;
  supplierName?: string;
  items: EnhancedLineItem[]; // Use same structure as sales orders
  subtotal: number;
  tax: number;
  totalAmount: number;
  expectedDate?: string;
  deliveryDate?: string;
  paymentTerms?: string;
  status: "pending" | "approved" | "sent" | "received" | "partial" | "rejected" | "draft";
  reference?: string;
  notes?: string;
  termsConditions?: string;
  shippingAddress?: string;
  billingAddress?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PurchaseOrderItem extends EnhancedLineItem {}

export interface PurchaseOrderFormData {
  orderNumber: string;
  orderDate: Date;
  deliveryDate?: Date;
  supplierId: string;
  paymentTerms: string;
  status: string;
  reference: string;
  notes: string;
  termsConditions: string;
  shippingAddress: string;
  billingAddress: string;
  items: EnhancedLineItem[];
}
