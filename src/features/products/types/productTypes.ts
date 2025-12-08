/**
 * Products feature types
 * Product-related interfaces and types
 */

import type { Product, AutocompleteOption } from '../../../app/types';

export type { Product };

export interface BOMItem {
  id: string;
  productId: string;
  productCode: string;
  productName: string;
  quantity: number;
  unit: string;
  wastagePercentage: number;
  notes: string;
}

export interface ProductFormData {
  code: string;
  name: string;
  description?: string;
  productType?: 'RM' | 'FG' | 'Other'; // RM: Raw Material, FG: Finished Goods
  category: string;
  unit: string;
  hsnCode?: string;
  gstRate: number;
  salePrice: number;
  purchasePrice: number;
  openingStock?: number;
  reorderLevel?: number;
  isActive: boolean;
  bom?: BOMItem[]; // Bill of Materials for Finished Goods
}

export interface ProductOption extends AutocompleteOption {
  code?: string;
  category?: string;
  unit?: string;
  hsnCode?: string;
  salePrice?: number;
  purchasePrice?: number;
}
