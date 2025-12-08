export interface OutwardChallan {
  id: string;
  challanNumber: string;
  challanDate: string;
  salesOrderId: string;
  customerId: string;
  customerName?: string;
  items: OutwardChallanItem[];
  status: 'pending' | 'dispatched' | 'delivered';
  createdAt: string;
  updatedAt: string;
}

export interface OutwardChallanItem {
  id: string;
  productId: string;
  productName?: string;
  quantity: number;
}
