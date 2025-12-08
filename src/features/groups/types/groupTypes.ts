/**
 * Groups feature types
 */

export interface Group {
  id: string;
  code: string;
  name: string;
  type: 'Asset' | 'Liability' | 'Equity' | 'Income' | 'Expense';
  parent?: string;
  description?: string;
  isActive: boolean;
}

export interface GroupFormData {
  code: string;
  name: string;
  type: 'Asset' | 'Liability' | 'Equity' | 'Income' | 'Expense';
  parent?: string;
  description?: string;
  isActive: boolean;
}