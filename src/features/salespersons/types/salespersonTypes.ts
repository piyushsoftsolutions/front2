/**
 * Salespersons feature types
 */

export interface Salesperson {
  id: string;
  code: string;
  name: string;
  phone: string;
  email?: string;
  designation?: string;
  department?: string;
  targetAmount?: number;
  commission?: number;
  isActive: boolean;
}

export interface SalespersonFormData {
  code: string;
  name: string;
  phone: string;
  email?: string;
  designation?: string;
  department?: string;
  targetAmount?: number;
  commission?: number;
  isActive: boolean;
}
