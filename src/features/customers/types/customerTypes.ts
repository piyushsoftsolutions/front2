/**
 * Customers feature types
 * Customer-related interfaces and types
 */

import type { Customer, AutocompleteOption } from '../../../app/types';

export type { Customer };

export interface CustomerFormData {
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

export interface CustomerOption extends AutocompleteOption {
  code?: string;
  city?: string;
  state?: string;
  category?: string;
}
