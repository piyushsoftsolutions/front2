export interface GST {
  id: string;
  name: string;
  code: string;
  rate: number;
  cgstRate: number;
  sgstRate: number;
  igstRate: number;
  hsnCode?: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface GSTFormData {
  name: string;
  code: string;
  rate: number;
  cgstRate: number;
  sgstRate: number;
  igstRate: number;
  hsnCode?: string;
  description?: string;
}
