/**
 * Suppliers feature types
 * Supplier-related interfaces and types
 */

export interface Supplier {
  id: string;
  code: string;
  name: string;
  displayName: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  phone: string;
  email?: string;
  gstin?: string;
  pan?: string;
  category: string;
  creditLimit?: number;
  creditDays?: number;
  accountId: string;
  isActive: boolean;
}

export interface SupplierFormData {
  code: string;
  name: string;
  displayName: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  phone: string;
  email?: string;
  gstin?: string;
  pan?: string;
  category: string;
  creditLimit?: number;
  creditDays?: number;
  accountId: string;
  isActive: boolean;
}
