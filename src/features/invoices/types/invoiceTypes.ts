/**
 * Invoices feature types
 * Invoice-related interfaces and types
 */

import type { Invoice, InvoiceLineItem } from '../../../app/types';

export type { Invoice, InvoiceLineItem };

export interface InvoiceFormData {
  invoiceNumber: string;
  invoiceDate: Date;
  customerId: string;
  divisionId?: string;
  invoiceType: 'Regular' | 'Export' | 'SEZ' | 'Deemed Export';
  referenceNumber?: string;
  referenceDate?: Date;
  dueDate?: Date;
  salespersonId?: string;
  brokerId?: string;
  transportId?: string;
  lrNumber?: string;
  lrDate?: Date;
  vehicleNumber?: string;
  eWayBillNumber?: string;
  lineItems: InvoiceLineItem[];
  narration?: string;
  totalAmount: number;
  taxAmount: number;
  grandTotal: number;
  roundOff?: number;
  status: 'Draft' | 'Pending' | 'Approved' | 'Paid' | 'Cancelled';
}

export interface ExportInvoiceFields {
  portOfLoading?: string;
  portOfDischarge?: string;
  countryOfDestination?: string;
  shipmentMode?: string;
  containerNumber?: string;
  blNumber?: string;
  blDate?: Date;
  exchangeRate?: number;
  currency?: string;
}
