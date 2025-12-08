export interface TDS {
  id: string;
  section: string;
  description: string;
  rate: number;
  threshold: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TDSFormData {
  section: string;
  description: string;
  rate: number;
  threshold: number;
}
