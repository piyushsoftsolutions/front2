export interface PurchaseReturn {
  id: string;
  returnNumber: string;
  returnDate: string;
  purchaseOrderId?: string;
  supplierId: string;
  supplierName?: string;
  items: PurchaseReturnItem[];
  reason?: string;
  status: "pending" | "approved" | "processed" | "rejected";
  createdAt: string;
  updatedAt: string;
}

export interface PurchaseReturnItem {
  id: string;
  productId: string;
  productName?: string;
  quantity: number;
  rate: number;
  amount: number;
}
