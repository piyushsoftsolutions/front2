export interface MaterialReceiptLineItem {
  id: string;
  productId: string;
  productCode?: string;
  productName: string;
  description?: string;
  hsnCode?: string;
  orderedQuantity?: number; // From PO/Vehicle Entry
  receivedQuantity: number;
  acceptedQuantity?: number; // After QC
  rejectedQuantity?: number; // After QC
  unit: string;
  rate?: number;
  amount?: number;
  batchNumber?: string;
  expiryDate?: string;
  manufacturingDate?: string;
  godownLocation?: string;
  remarks?: string;
}

export interface MaterialReceipt {
  id: string;
  mrnNumber: string;
  receiptDate: string;
  
  // Linking fields - Must link to either Vehicle Entry OR Purchase Order
  linkType: 'vehicleEntry' | 'purchaseOrder'; // Required: specify which document this is linked to
  vehicleEntryId?: string; // Link to Vehicle Entry (if linkType = 'vehicleEntry')
  vehicleEntryNumber?: string;
  purchaseOrderId?: string; // Link to Purchase Order (if linkType = 'purchaseOrder')
  purchaseOrderNumber?: string;
  
  supplierId: string;
  supplierName?: string;
  supplierCode?: string;
  
  invoiceNumber: string;
  invoiceDate: string;
  
  vehicleNumber?: string;
  driverName?: string;
  transporterId?: string;
  transporterName?: string;
  
  warehouseLocation: string;
  receivedBy: string;
  
  lineItems: MaterialReceiptLineItem[];
  
  status: "draft" | "pending_qc" | "approved" | "rejected";
  remarks?: string;
  
  companyId: string;
  divisionId?: string;
  createdBy: string;
  createdAt: string;
  modifiedBy?: string;
  updatedAt: string;
}

export interface MaterialReceiptFilters {
  search?: string;
  status?: string;
  linkType?: string;
  supplierId?: string;
  dateFrom?: string;
  dateTo?: string;
}
