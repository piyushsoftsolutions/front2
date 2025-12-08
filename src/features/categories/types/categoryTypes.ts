/**
 * Categories feature types
 */

export interface Category {
  id: string;
  code: string;
  name: string;
  type: 'Product' | 'Service' | 'Expense' | 'Asset';
  parent?: string;
  description?: string;
  isActive: boolean;
}

export interface CategoryFormData {
  code: string;
  name: string;
  type: 'Product' | 'Service' | 'Expense' | 'Asset';
  parent?: string;
  description?: string;
  isActive: boolean;
}
