/**
 * Cities feature types
 * City master-related interfaces and types
 */

export interface City {
  id: string;
  code: string;
  name: string;
  state: string;
  country: string;
  pincode?: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CityFormData {
  code: string;
  name: string;
  state: string;
  country: string;
  pincode?: string;
  isActive: boolean;
}
