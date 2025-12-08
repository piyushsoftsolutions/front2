/**
 * Trucks feature types
 */

export interface Truck {
  id: string;
  code: string;
  registrationNumber: string;
  vehicleType: string;
  capacity: number;
  capacityUnit: 'Ton' | 'KG' | 'Cubic Meter';
  transportId?: string;
  ownerName?: string;
  ownerPhone?: string;
  insuranceNumber?: string;
  insuranceExpiry?: string;
  pucNumber?: string;
  pucExpiry?: string;
  permitNumber?: string;
  fitnessExpiry?: string;
  lastServiceDate?: string;
  isActive: boolean;
}

export interface TruckFormData {
  code: string;
  registrationNumber: string;
  vehicleType: string;
  capacity: number;
  capacityUnit: 'Ton' | 'KG' | 'Cubic Meter';
  transportId?: string;
  ownerName?: string;
  ownerPhone?: string;
  insuranceNumber?: string;
  insuranceExpiry?: string;
  pucNumber?: string;
  pucExpiry?: string;
  permitNumber?: string;
  fitnessExpiry?: string;
  lastServiceDate?: string;
  isActive: boolean;
}