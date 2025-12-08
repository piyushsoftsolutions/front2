export interface QCInspection {
  id: string;
  inspectionNumber: string;
  inspectionDate: string;
  mrnNumber?: string;
  supplierId?: string;
  supplierName?: string;
  productId?: string;
  productName?: string;
  batchNumber?: string;
  quantityInspected: number;
  quantityApproved: number;
  quantityRejected: number;
  inspectedBy: string;
  status: "pending" | "in_progress" | "approved" | "rejected" | "hold";
  remarks?: string;
  createdAt: string;
  updatedAt: string;
}
