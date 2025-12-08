/**
 * Maker-Checker Authorization System Types
 * Complete type definitions for authorization workflow
 */

// Authorization Status Flow
export type AuthorizationStatus = 
  | 'draft' 
  | 'submitted' 
  | 'pending_approval'
  | 'approved' 
  | 'rejected' 
  | 'sent_back'
  | 'posted';

// User Roles
export type AuthorizationRole = 'maker' | 'checker' | 'admin';

// Transaction Types that can be authorized
export type TransactionType = 
  | 'invoice'
  | 'purchase'
  | 'voucher'
  | 'sales_order'
  | 'purchase_order'
  | 'expense'
  | 'journal'
  | 'payment'
  | 'receipt'
  | 'debit_note'
  | 'credit_note';

// Risk Level for auto-posting rules
export type RiskLevel = 'low' | 'medium' | 'high';

// Authorization Request
export interface AuthorizationRequest {
  id: string;
  transactionType: TransactionType;
  transactionId: string;
  transactionNumber: string;
  amount: number;
  currency: string;
  status: AuthorizationStatus;
  riskLevel: RiskLevel;
  
  // Maker Details
  makerId: string;
  makerName: string;
  makerEmail: string;
  createdAt: string;
  submittedAt?: string;
  
  // Checker Details
  checkerId?: string;
  checkerName?: string;
  checkerEmail?: string;
  reviewedAt?: string;
  
  // Comments & History
  makerComments?: string;
  checkerComments?: string;
  rejectionReason?: string;
  sendBackReason?: string;
  
  // Approval Details
  approvalLimit?: number;
  requiresHigherApproval?: boolean;
  approvalLevel?: number;
  
  // Metadata
  companyId: string;
  divisionId: string;
  financialYear: string;
  
  // Attachments
  attachments?: string[];
  
  // Transaction Details (JSON)
  transactionData: any;
}

// Approval Limit Configuration
export interface ApprovalLimit {
  id: string;
  transactionType: TransactionType;
  minAmount: number;
  maxAmount: number;
  requiredRole: AuthorizationRole;
  approvalLevel: number;
  active: boolean;
}

// Auto-Posting Rule
export interface AutoPostingRule {
  id: string;
  name: string;
  description: string;
  transactionType: TransactionType;
  riskLevel: RiskLevel;
  enabled: boolean;
  conditions: {
    maxAmount?: number;
    specificCustomers?: string[];
    specificSuppliers?: string[];
    specificAccounts?: string[];
    timeRange?: {
      from: string;
      to: string;
    };
  };
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

// Audit Log Entry
export interface AuditLogEntry {
  id: string;
  authorizationRequestId: string;
  transactionType: TransactionType;
  transactionNumber: string;
  action: 'created' | 'submitted' | 'approved' | 'rejected' | 'sent_back' | 'posted' | 'modified';
  performedBy: string;
  performedByName: string;
  performedByRole: AuthorizationRole;
  timestamp: string;
  comments?: string;
  oldStatus?: AuthorizationStatus;
  newStatus?: AuthorizationStatus;
  ipAddress?: string;
  metadata?: any;
}

// Exception Report Entry
export interface ExceptionEntry {
  id: string;
  authorizationRequestId: string;
  transactionType: TransactionType;
  transactionNumber: string;
  exceptionType: 'rejected' | 'overdue' | 'stuck' | 'limit_exceeded' | 'multiple_rejections';
  severity: 'low' | 'medium' | 'high' | 'critical';
  makerId: string;
  makerName: string;
  amount: number;
  submittedAt: string;
  daysPending: number;
  reasonDetails: string;
  actionRequired: string;
}

// Notification
export interface AuthorizationNotification {
  id: string;
  recipientId: string;
  recipientRole: AuthorizationRole;
  type: 'pending_approval' | 'approved' | 'rejected' | 'sent_back' | 'overdue' | 'escalation';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  title: string;
  message: string;
  authorizationRequestId: string;
  transactionType: TransactionType;
  transactionNumber: string;
  amount: number;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

// Authorization Statistics
export interface AuthorizationStats {
  totalPending: number;
  totalApproved: number;
  totalRejected: number;
  totalSentBack: number;
  totalPosted: number;
  avgApprovalTime: number; // in hours
  overdueCount: number;
  byTransactionType: Record<TransactionType, {
    pending: number;
    approved: number;
    rejected: number;
  }>;
  byRiskLevel: Record<RiskLevel, number>;
}

// User Authorization Profile
export interface UserAuthorizationProfile {
  userId: string;
  userName: string;
  email: string;
  roles: AuthorizationRole[];
  approvalLimits: {
    [key in TransactionType]?: number;
  };
  canApproveOwnTransactions: boolean;
  notificationPreferences: {
    email: boolean;
    inApp: boolean;
    sms: boolean;
  };
  delegatedTo?: string; // User ID of delegate when on leave
  delegationActive?: boolean;
  delegationFrom?: string;
  delegationTo?: string;
}

// Checker Dashboard Filter
export interface CheckerDashboardFilter {
  status?: AuthorizationStatus[];
  transactionType?: TransactionType[];
  riskLevel?: RiskLevel[];
  dateFrom?: string;
  dateTo?: string;
  amountFrom?: number;
  amountTo?: number;
  makerId?: string;
  searchQuery?: string;
}

// Maker Status Filter
export interface MakerStatusFilter {
  status?: AuthorizationStatus[];
  transactionType?: TransactionType[];
  dateFrom?: string;
  dateTo?: string;
}

// API Response Types
export interface AuthorizationApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedAuthorizationResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    totalPages: number;
    totalRecords: number;
  };
}
