/**
 * Companies feature types
 * Company-related interfaces and types
 */

import type { Company, AutocompleteOption } from '../../../app/types';

export type { Company };

export interface CompanyFormData {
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
  website?: string;
  gstin?: string;
  pan?: string;
  tan?: string;
  cin?: string;
  financialYearStart: Date;
  booksBeginningFrom: Date;
  isActive: boolean;
}

export interface CompanyOption extends AutocompleteOption {
  code?: string;
  city?: string;
  state?: string;
}
