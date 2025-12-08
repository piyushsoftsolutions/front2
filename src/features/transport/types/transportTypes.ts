/**
 * Transport feature types
 */

export interface Transport {
  id: string;
  code: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  gstinNumber?: string;
  isActive: boolean;
}

export interface TransportFormData {
  code: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  gstinNumber?: string;
  isActive: boolean;
}
