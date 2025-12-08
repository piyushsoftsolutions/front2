/**
 * Divisions feature types
 * Division-related interfaces and types
 */

import type { Division, AutocompleteOption } from '../../../app/types';

export type { Division };

export interface DivisionFormData {
  code: string;
  name: string;
  displayName: string;
  companyId: string;
  address1?: string;
  address2?: string;
  city?: string;
  state?: string;
  pincode?: string;
  country?: string;
  phone?: string;
  email?: string;
  gstin?: string;
  isActive: boolean;
}

export interface DivisionOption extends AutocompleteOption {
  code?: string;
  companyId?: string;
  city?: string;
  state?: string;
}
