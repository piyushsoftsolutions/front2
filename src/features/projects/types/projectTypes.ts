export interface Project {
  id: string;
  name: string;
  code: string;
  description?: string;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed' | 'on-hold';
  budget?: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectFormData {
  name: string;
  code: string;
  description?: string;
  startDate: string;
  endDate?: string;
  budget?: number;
}
