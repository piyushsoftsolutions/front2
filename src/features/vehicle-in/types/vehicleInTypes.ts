export interface VehicleIn {
  id: string;
  entryNumber: string;
  entryDate: string;
  entryTime?: string;
  vehicleNumber: string;
  driverName: string;
  driverPhone?: string;
  transportCompany?: string;
  purpose: "material_delivery" | "material_return" | "sample" | "other";
  expectedMaterial?: string;
  supplierName?: string;
  poNumber?: string;
  gatePassNumber?: string;
  securityRemarks?: string;
  status: "pending" | "in_premises" | "completed" | "cancelled";
  createdAt: string;
  updatedAt: string;
}
