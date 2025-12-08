export type AuditAction = 
  | 'create' 
  | 'update' 
  | 'delete' 
  | 'view' 
  | 'print' 
  | 'export' 
  | 'approve' 
  | 'reject' 
  | 'cancel'
  | 'login'
  | 'logout';

export type AuditModule = 
  | 'Sales Invoice'
  | 'Purchase Invoice'
  | 'Sales Order'
  | 'Purchase Order'
  | 'Payment Voucher'
  | 'Receipt Voucher'
  | 'Journal Voucher'
  | 'Contra Voucher'
  | 'Customer Master'
  | 'Supplier Master'
  | 'Item Master'
  | 'Ledger Master'
  | 'Garment Production'
  | 'Reports'
  | 'User Management'
  | 'Settings'
  | 'Delivery Schedule'
  | 'Stock Management';

export interface AuditChange {
  field: string;
  oldValue: string | number | boolean | null;
  newValue: string | number | boolean | null;
}

export interface AuditTrailEntry {
  id: string;
  timestamp: Date;
  
  // User information
  userId: string;
  userName: string;
  userEmail: string;
  userRole: string;
  ipAddress: string;
  
  // Action details
  action: AuditAction;
  module: AuditModule;
  
  // Document/Record details
  voucherId?: string;
  voucherNumber?: string;
  voucherType?: string;
  recordId?: string;
  
  // Company/Division info
  company?: string;
  division?: string;
  
  // Change tracking
  changes?: AuditChange[];
  description: string;
  
  // Additional metadata
  deviceInfo?: string;
  browserInfo?: string;
  sessionId?: string;
  
  // Status
  status: 'success' | 'failed' | 'warning';
  errorMessage?: string;
}

export interface AuditFilters {
  userId?: string;
  userName?: string;
  module?: AuditModule;
  action?: AuditAction;
  voucherId?: string;
  voucherNumber?: string;
  dateFrom?: Date;
  dateTo?: Date;
  company?: string;
  division?: string;
  status?: ('success' | 'failed' | 'warning')[];
  searchQuery?: string;
}
