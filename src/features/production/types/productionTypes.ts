export interface ProductionLineItem {
  id: string;
  productId: string;
  productCode: string;
  productName: string;
  quantity: number;
  unit: string;
  rate: number;
  amount: number;
  godownId?: string;
  godownName?: string;
  batchNo?: string;
  remarks?: string;
}

export interface BOMComponent {
  id: string;
  rawMaterialId: string;
  rawMaterialCode: string;
  rawMaterialName: string;
  quantityRequired: number; // Per unit of finished product
  unit: string;
  wastagePercentage?: number;
}

export interface Production {
  id: string;
  productionNo: string;
  productionDate: string;
  batchNo: string;
  supervisorName: string;
  shiftName: 'Day' | 'Night' | 'General' | string;
  finishedProducts: ProductionLineItem[]; // Products being produced
  rawMaterialsConsumed: ProductionLineItem[]; // Raw materials consumed
  additionalItems?: ProductionLineItem[]; // Additional items like utilities, labor, etc.
  totalFinishedValue: number;
  totalRawMaterialValue: number;
  totalAdditionalValue: number;
  productionCost: number;
  remarks?: string;
  status: 'draft' | 'completed' | 'cancelled';
  divisionId?: string;
  divisionName?: string;
  projectId?: string;
  projectName?: string;
  createdBy: string;
  createdAt: string;
  updatedBy?: string;
  updatedAt?: string;
}

export interface ProductionFormData {
  productionNo: string;
  productionDate: string;
  batchNo: string;
  supervisorName: string;
  shiftName: string;
  finishedProducts: ProductionLineItem[];
  rawMaterialsConsumed: ProductionLineItem[];
  additionalItems?: ProductionLineItem[];
  remarks?: string;
  status: 'draft' | 'completed' | 'cancelled';
  divisionId?: string;
  projectId?: string;
}

export interface ProductionFilters {
  search?: string;
  status?: 'draft' | 'completed' | 'cancelled' | 'all';
  shiftName?: string;
  batchNo?: string;
  supervisorName?: string;
  dateFrom?: string;
  dateTo?: string;
  divisionId?: string;
  projectId?: string;
}

export interface ProductionStats {
  totalProductions: number;
  completedProductions: number;
  draftProductions: number;
  totalProductionValue: number;
  totalRawMaterialCost: number;
  averageProductionCost: number;
}
