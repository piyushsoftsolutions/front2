/**
 * Brokers feature types
 */

export interface Broker {
  id: string;
  code: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  commission?: number;
  accountId: string;
  isActive: boolean;
}

export interface BrokerFormData {
  code: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  commission?: number;
  accountId: string;
  isActive: boolean;
}
