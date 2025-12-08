/**
 * Data Migration & Import/Export Types
 * Supports: CSV, Excel, QuickBooks, Tally, JSON, XML
 */

export type ImportFormat = 'csv' | 'xlsx' | 'xls' | 'json' | 'xml' | 'quickbooks' | 'tally';
export type ExportFormat = 'csv' | 'xlsx' | 'json' | 'xml' | 'pdf';

export type DataEntity = 
  | 'customers'
  | 'suppliers'
  | 'products'
  | 'invoices'
  | 'expenses'
  | 'purchases'
  | 'payments'
  | 'accounts'
  | 'categories'
  | 'employees';

export interface ImportMapping {
  sourceField: string;
  targetField: string;
  transform?: (value: any) => any;
  required?: boolean;
  defaultValue?: any;
}

export interface ImportTemplate {
  id: string;
  name: string;
  entity: DataEntity;
  format: ImportFormat;
  mappings: ImportMapping[];
  sampleData?: Record<string, any>[];
  description?: string;
  createdAt?: string;
  isDefault?: boolean;
}

export interface ImportValidationError {
  row: number;
  field: string;
  value: any;
  error: string;
  severity: 'error' | 'warning';
}

export interface ImportPreview {
  totalRows: number;
  validRows: number;
  invalidRows: number;
  errors: ImportValidationError[];
  warnings: ImportValidationError[];
  sampleData: Record<string, any>[];
  detectedFields: string[];
  suggestedMappings?: ImportMapping[];
}

export interface ImportResult {
  success: boolean;
  totalRows: number;
  importedRows: number;
  skippedRows: number;
  errors: ImportValidationError[];
  duration: number;
  createdRecords: number;
  updatedRecords: number;
  summary?: string;
}

export interface ExportOptions {
  entity: DataEntity;
  format: ExportFormat;
  filters?: Record<string, any>;
  fields?: string[];
  dateRange?: {
    from: string;
    to: string;
  };
  includeRelated?: boolean;
  template?: string;
}

export interface QuickBooksMapping {
  entityType: string;
  fields: Record<string, string>;
}

export interface TallyMapping {
  voucherType: string;
  ledgers: Record<string, string>;
}

// Field Definitions for Each Entity
export interface CustomerImportData {
  name: string;
  email?: string;
  phone?: string;
  gstNumber?: string;
  panNumber?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  country?: string;
  creditLimit?: number;
  paymentTerms?: string;
  openingBalance?: number;
}

export interface ProductImportData {
  name: string;
  code?: string;
  category?: string;
  hsnCode?: string;
  description?: string;
  unit?: string;
  price?: number;
  taxRate?: number;
  stockQuantity?: number;
  reorderLevel?: number;
  barcode?: string;
}

export interface InvoiceImportData {
  invoiceNumber: string;
  invoiceDate: string;
  customerName: string;
  customerEmail?: string;
  items: Array<{
    productName: string;
    quantity: number;
    price: number;
    taxRate?: number;
  }>;
  subtotal: number;
  taxAmount: number;
  total: number;
  paymentTerms?: string;
  notes?: string;
}

export interface ExpenseImportData {
  date: string;
  category: string;
  vendor?: string;
  billNumber?: string;
  description: string;
  amount: number;
  taxAmount?: number;
  paymentMethod?: string;
  account?: string;
  reference?: string;
}

// Migration Job Tracking
export interface MigrationJob {
  id: string;
  entity: DataEntity;
  format: ImportFormat;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  totalRows: number;
  processedRows: number;
  errors: ImportValidationError[];
  startedAt: string;
  completedAt?: string;
  userId: string;
  fileName: string;
}
