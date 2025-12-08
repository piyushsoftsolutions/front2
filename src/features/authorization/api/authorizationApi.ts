/**
 * Authorization API - Mock implementation with backend integration hooks
 */

import { 
  AuthorizationRequest, 
  AuditLogEntry, 
  ExceptionEntry,
  AuthorizationNotification,
  ApprovalLimit,
  AutoPostingRule,
  AuthorizationStats,
  UserAuthorizationProfile,
  CheckerDashboardFilter,
  MakerStatusFilter,
  AuthorizationStatus,
  TransactionType,
  AuthorizationRole
} from '../types/authorizationTypes';

// Mock data for development
let mockAuthorizationRequests: AuthorizationRequest[] = [
  {
    id: 'auth-001',
    transactionType: 'invoice',
    transactionId: 'inv-001',
    transactionNumber: 'INV-2024-001',
    amount: 125000,
    currency: 'INR',
    status: 'pending_approval',
    riskLevel: 'medium',
    makerId: 'user-001',
    makerName: 'Rajesh Kumar',
    makerEmail: 'rajesh@example.com',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    makerComments: 'Urgent delivery order for premium client',
    companyId: 'comp-001',
    divisionId: 'div-001',
    financialYear: '2024-25',
    approvalLimit: 150000,
    requiresHigherApproval: false,
    approvalLevel: 1,
    transactionData: {}
  },
  {
    id: 'auth-002',
    transactionType: 'purchase',
    transactionId: 'pur-001',
    transactionNumber: 'PUR-2024-045',
    amount: 350000,
    currency: 'INR',
    status: 'pending_approval',
    riskLevel: 'high',
    makerId: 'user-002',
    makerName: 'Priya Sharma',
    makerEmail: 'priya@example.com',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    makerComments: 'Bulk raw material purchase for Q4 production',
    companyId: 'comp-001',
    divisionId: 'div-001',
    financialYear: '2024-25',
    approvalLimit: 300000,
    requiresHigherApproval: true,
    approvalLevel: 2,
    transactionData: {}
  },
  {
    id: 'auth-003',
    transactionType: 'voucher',
    transactionId: 'vou-001',
    transactionNumber: 'PAY-2024-078',
    amount: 75000,
    currency: 'INR',
    status: 'approved',
    riskLevel: 'low',
    makerId: 'user-001',
    makerName: 'Rajesh Kumar',
    makerEmail: 'rajesh@example.com',
    checkerId: 'user-003',
    checkerName: 'Amit Patel',
    checkerEmail: 'amit@example.com',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    submittedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    reviewedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    makerComments: 'Payment for office rent',
    checkerComments: 'Verified and approved',
    companyId: 'comp-001',
    divisionId: 'div-001',
    financialYear: '2024-25',
    approvalLimit: 100000,
    approvalLevel: 1,
    transactionData: {}
  },
  {
    id: 'auth-004',
    transactionType: 'expense',
    transactionId: 'exp-001',
    transactionNumber: 'EXP-2024-123',
    amount: 45000,
    currency: 'INR',
    status: 'sent_back',
    riskLevel: 'low',
    makerId: 'user-002',
    makerName: 'Priya Sharma',
    makerEmail: 'priya@example.com',
    checkerId: 'user-003',
    checkerName: 'Amit Patel',
    checkerEmail: 'amit@example.com',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    submittedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    reviewedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    makerComments: 'Travel expenses for client visit',
    sendBackReason: 'Please attach travel vouchers and hotel receipts',
    companyId: 'comp-001',
    divisionId: 'div-001',
    financialYear: '2024-25',
    approvalLevel: 1,
    transactionData: {}
  }
];

let mockAuditLog: AuditLogEntry[] = [];
let mockNotifications: AuthorizationNotification[] = [];
let mockApprovalLimits: ApprovalLimit[] = [
  {
    id: 'limit-001',
    transactionType: 'invoice',
    minAmount: 0,
    maxAmount: 150000,
    requiredRole: 'checker',
    approvalLevel: 1,
    active: true
  },
  {
    id: 'limit-002',
    transactionType: 'invoice',
    minAmount: 150001,
    maxAmount: 500000,
    requiredRole: 'admin',
    approvalLevel: 2,
    active: true
  }
];

let mockAutoPostingRules: AutoPostingRule[] = [
  {
    id: 'rule-001',
    name: 'Low Value Invoices Auto-Post',
    description: 'Automatically post invoices below ₹50,000',
    transactionType: 'invoice',
    riskLevel: 'low',
    enabled: true,
    conditions: {
      maxAmount: 50000
    },
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Helper function to create audit log entry
const createAuditLog = (
  request: AuthorizationRequest,
  action: AuditLogEntry['action'],
  performedBy: string,
  performedByName: string,
  performedByRole: AuthorizationRole,
  comments?: string,
  oldStatus?: AuthorizationStatus,
  newStatus?: AuthorizationStatus
): AuditLogEntry => {
  const entry: AuditLogEntry = {
    id: `audit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    authorizationRequestId: request.id,
    transactionType: request.transactionType,
    transactionNumber: request.transactionNumber,
    action,
    performedBy,
    performedByName,
    performedByRole,
    timestamp: new Date().toISOString(),
    comments,
    oldStatus,
    newStatus
  };
  
  mockAuditLog.push(entry);
  return entry;
};

// Helper function to create notification
const createNotification = (
  recipientId: string,
  recipientRole: AuthorizationRole,
  type: AuthorizationNotification['type'],
  priority: AuthorizationNotification['priority'],
  title: string,
  message: string,
  request: AuthorizationRequest
): AuthorizationNotification => {
  const notification: AuthorizationNotification = {
    id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    recipientId,
    recipientRole,
    type,
    priority,
    title,
    message,
    authorizationRequestId: request.id,
    transactionType: request.transactionType,
    transactionNumber: request.transactionNumber,
    amount: request.amount,
    read: false,
    createdAt: new Date().toISOString(),
    actionUrl: `/authorization/checker-dashboard/${request.id}`
  };
  
  mockNotifications.push(notification);
  return notification;
};

// API Functions

export const authorizationApi = {
  // Maker: Create draft authorization request
  createDraft: async (data: Partial<AuthorizationRequest>): Promise<AuthorizationRequest> => {
    const request: AuthorizationRequest = {
      id: `auth-${Date.now()}`,
      status: 'draft',
      createdAt: new Date().toISOString(),
      ...data
    } as AuthorizationRequest;
    
    mockAuthorizationRequests.push(request);
    
    createAuditLog(
      request,
      'created',
      data.makerId!,
      data.makerName!,
      'maker',
      'Draft created'
    );
    
    return request;
  },

  // Maker: Submit for approval
  submitForApproval: async (id: string, comments?: string): Promise<AuthorizationRequest> => {
    const request = mockAuthorizationRequests.find(r => r.id === id);
    if (!request) throw new Error('Request not found');
    
    const oldStatus = request.status;
    request.status = 'pending_approval';
    request.submittedAt = new Date().toISOString();
    if (comments) request.makerComments = comments;
    
    createAuditLog(
      request,
      'submitted',
      request.makerId,
      request.makerName,
      'maker',
      comments,
      oldStatus,
      'pending_approval'
    );
    
    // Create notification for checkers
    createNotification(
      'checker-001',
      'checker',
      'pending_approval',
      request.riskLevel === 'high' ? 'urgent' : 'medium',
      'New Approval Request',
      `${request.makerName} submitted ${request.transactionType} ${request.transactionNumber} for ₹${request.amount.toLocaleString()}`,
      request
    );
    
    return request;
  },

  // Checker: Approve request
  approve: async (
    id: string, 
    checkerId: string, 
    checkerName: string, 
    comments?: string
  ): Promise<AuthorizationRequest> => {
    const request = mockAuthorizationRequests.find(r => r.id === id);
    if (!request) throw new Error('Request not found');
    
    const oldStatus = request.status;
    request.status = 'approved';
    request.checkerId = checkerId;
    request.checkerName = checkerName;
    request.reviewedAt = new Date().toISOString();
    if (comments) request.checkerComments = comments;
    
    createAuditLog(
      request,
      'approved',
      checkerId,
      checkerName,
      'checker',
      comments,
      oldStatus,
      'approved'
    );
    
    // Notify maker
    createNotification(
      request.makerId,
      'maker',
      'approved',
      'medium',
      'Request Approved',
      `Your ${request.transactionType} ${request.transactionNumber} has been approved by ${checkerName}`,
      request
    );
    
    return request;
  },

  // Checker: Reject request
  reject: async (
    id: string, 
    checkerId: string, 
    checkerName: string, 
    rejectionReason: string
  ): Promise<AuthorizationRequest> => {
    const request = mockAuthorizationRequests.find(r => r.id === id);
    if (!request) throw new Error('Request not found');
    
    if (!rejectionReason || rejectionReason.trim() === '') {
      throw new Error('Rejection reason is mandatory');
    }
    
    const oldStatus = request.status;
    request.status = 'rejected';
    request.checkerId = checkerId;
    request.checkerName = checkerName;
    request.reviewedAt = new Date().toISOString();
    request.rejectionReason = rejectionReason;
    
    createAuditLog(
      request,
      'rejected',
      checkerId,
      checkerName,
      'checker',
      rejectionReason,
      oldStatus,
      'rejected'
    );
    
    // Notify maker
    createNotification(
      request.makerId,
      'maker',
      'rejected',
      'high',
      'Request Rejected',
      `Your ${request.transactionType} ${request.transactionNumber} has been rejected by ${checkerName}`,
      request
    );
    
    return request;
  },

  // Checker: Send back for revision
  sendBack: async (
    id: string, 
    checkerId: string, 
    checkerName: string, 
    sendBackReason: string
  ): Promise<AuthorizationRequest> => {
    const request = mockAuthorizationRequests.find(r => r.id === id);
    if (!request) throw new Error('Request not found');
    
    if (!sendBackReason || sendBackReason.trim() === '') {
      throw new Error('Send back reason is mandatory');
    }
    
    const oldStatus = request.status;
    request.status = 'sent_back';
    request.checkerId = checkerId;
    request.checkerName = checkerName;
    request.reviewedAt = new Date().toISOString();
    request.sendBackReason = sendBackReason;
    
    createAuditLog(
      request,
      'sent_back',
      checkerId,
      checkerName,
      'checker',
      sendBackReason,
      oldStatus,
      'sent_back'
    );
    
    // Notify maker
    createNotification(
      request.makerId,
      'maker',
      'sent_back',
      'medium',
      'Request Sent Back',
      `Your ${request.transactionType} ${request.transactionNumber} needs revision`,
      request
    );
    
    return request;
  },

  // Admin/System: Post transaction
  post: async (id: string, postedBy: string, postedByName: string): Promise<AuthorizationRequest> => {
    const request = mockAuthorizationRequests.find(r => r.id === id);
    if (!request) throw new Error('Request not found');
    
    if (request.status !== 'approved') {
      throw new Error('Only approved requests can be posted');
    }
    
    const oldStatus = request.status;
    request.status = 'posted';
    
    createAuditLog(
      request,
      'posted',
      postedBy,
      postedByName,
      'admin',
      'Transaction posted to books',
      oldStatus,
      'posted'
    );
    
    return request;
  },

  // Get requests by status (for Maker)
  getMakerRequests: async (
    makerId: string, 
    filter?: MakerStatusFilter
  ): Promise<AuthorizationRequest[]> => {
    let requests = mockAuthorizationRequests.filter(r => r.makerId === makerId);
    
    if (filter?.status && filter.status.length > 0) {
      requests = requests.filter(r => filter.status!.includes(r.status));
    }
    
    if (filter?.transactionType && filter.transactionType.length > 0) {
      requests = requests.filter(r => filter.transactionType!.includes(r.transactionType));
    }
    
    if (filter?.dateFrom) {
      requests = requests.filter(r => r.createdAt >= filter.dateFrom!);
    }
    
    if (filter?.dateTo) {
      requests = requests.filter(r => r.createdAt <= filter.dateTo!);
    }
    
    return requests.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  // Get pending approvals (for Checker)
  getPendingApprovals: async (filter?: CheckerDashboardFilter): Promise<AuthorizationRequest[]> => {
    let requests = mockAuthorizationRequests.filter(r => r.status === 'pending_approval');
    
    if (filter?.transactionType && filter.transactionType.length > 0) {
      requests = requests.filter(r => filter.transactionType!.includes(r.transactionType));
    }
    
    if (filter?.riskLevel && filter.riskLevel.length > 0) {
      requests = requests.filter(r => filter.riskLevel!.includes(r.riskLevel));
    }
    
    if (filter?.amountFrom !== undefined) {
      requests = requests.filter(r => r.amount >= filter.amountFrom!);
    }
    
    if (filter?.amountTo !== undefined) {
      requests = requests.filter(r => r.amount <= filter.amountTo!);
    }
    
    if (filter?.dateFrom) {
      requests = requests.filter(r => r.submittedAt && r.submittedAt >= filter.dateFrom!);
    }
    
    if (filter?.dateTo) {
      requests = requests.filter(r => r.submittedAt && r.submittedAt <= filter.dateTo!);
    }
    
    if (filter?.searchQuery) {
      const query = filter.searchQuery.toLowerCase();
      requests = requests.filter(r => 
        r.transactionNumber.toLowerCase().includes(query) ||
        r.makerName.toLowerCase().includes(query) ||
        r.makerComments?.toLowerCase().includes(query)
      );
    }
    
    return requests.sort((a, b) => 
      new Date(b.submittedAt || b.createdAt).getTime() - 
      new Date(a.submittedAt || a.createdAt).getTime()
    );
  },

  // Get single request by ID
  getRequestById: async (id: string): Promise<AuthorizationRequest | null> => {
    return mockAuthorizationRequests.find(r => r.id === id) || null;
  },

  // Get audit log
  getAuditLog: async (authorizationRequestId?: string): Promise<AuditLogEntry[]> => {
    if (authorizationRequestId) {
      return mockAuditLog.filter(log => log.authorizationRequestId === authorizationRequestId);
    }
    return mockAuditLog.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  },

  // Get exceptions
  getExceptions: async (): Promise<ExceptionEntry[]> => {
    const exceptions: ExceptionEntry[] = [];
    const now = new Date();
    
    mockAuthorizationRequests.forEach(request => {
      // Rejected items
      if (request.status === 'rejected') {
        exceptions.push({
          id: `exc-${request.id}`,
          authorizationRequestId: request.id,
          transactionType: request.transactionType,
          transactionNumber: request.transactionNumber,
          exceptionType: 'rejected',
          severity: request.riskLevel === 'high' ? 'high' : 'medium',
          makerId: request.makerId,
          makerName: request.makerName,
          amount: request.amount,
          submittedAt: request.submittedAt!,
          daysPending: Math.floor((now.getTime() - new Date(request.submittedAt!).getTime()) / (1000 * 60 * 60 * 24)),
          reasonDetails: request.rejectionReason || 'No reason provided',
          actionRequired: 'Review and resubmit with corrections'
        });
      }
      
      // Overdue items (pending > 3 days)
      if (request.status === 'pending_approval' && request.submittedAt) {
        const daysPending = Math.floor((now.getTime() - new Date(request.submittedAt).getTime()) / (1000 * 60 * 60 * 24));
        if (daysPending > 3) {
          exceptions.push({
            id: `exc-${request.id}`,
            authorizationRequestId: request.id,
            transactionType: request.transactionType,
            transactionNumber: request.transactionNumber,
            exceptionType: 'overdue',
            severity: daysPending > 7 ? 'critical' : 'high',
            makerId: request.makerId,
            makerName: request.makerName,
            amount: request.amount,
            submittedAt: request.submittedAt,
            daysPending,
            reasonDetails: `Pending approval for ${daysPending} days`,
            actionRequired: 'Urgent checker action required'
          });
        }
      }
    });
    
    return exceptions;
  },

  // Get notifications
  getNotifications: async (userId: string, unreadOnly = false): Promise<AuthorizationNotification[]> => {
    let notifications = mockNotifications.filter(n => n.recipientId === userId);
    
    if (unreadOnly) {
      notifications = notifications.filter(n => !n.read);
    }
    
    return notifications.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  // Mark notification as read
  markNotificationRead: async (id: string): Promise<void> => {
    const notification = mockNotifications.find(n => n.id === id);
    if (notification) {
      notification.read = true;
    }
  },

  // Get statistics
  getStatistics: async (): Promise<AuthorizationStats> => {
    const stats: AuthorizationStats = {
      totalPending: 0,
      totalApproved: 0,
      totalRejected: 0,
      totalSentBack: 0,
      totalPosted: 0,
      avgApprovalTime: 0,
      overdueCount: 0,
      byTransactionType: {} as any,
      byRiskLevel: { low: 0, medium: 0, high: 0 }
    };
    
    const now = new Date();
    let totalApprovalTime = 0;
    let approvedCount = 0;
    
    mockAuthorizationRequests.forEach(request => {
      // Count by status
      if (request.status === 'pending_approval') stats.totalPending++;
      if (request.status === 'approved') stats.totalApproved++;
      if (request.status === 'rejected') stats.totalRejected++;
      if (request.status === 'sent_back') stats.totalSentBack++;
      if (request.status === 'posted') stats.totalPosted++;
      
      // Calculate approval time
      if (request.status === 'approved' && request.submittedAt && request.reviewedAt) {
        const approvalTime = (new Date(request.reviewedAt).getTime() - new Date(request.submittedAt).getTime()) / (1000 * 60 * 60);
        totalApprovalTime += approvalTime;
        approvedCount++;
      }
      
      // Count overdue
      if (request.status === 'pending_approval' && request.submittedAt) {
        const daysPending = (now.getTime() - new Date(request.submittedAt).getTime()) / (1000 * 60 * 60 * 24);
        if (daysPending > 3) stats.overdueCount++;
      }
      
      // By risk level
      stats.byRiskLevel[request.riskLevel]++;
    });
    
    if (approvedCount > 0) {
      stats.avgApprovalTime = totalApprovalTime / approvedCount;
    }
    
    return stats;
  },

  // Admin: Get approval limits
  getApprovalLimits: async (): Promise<ApprovalLimit[]> => {
    return mockApprovalLimits;
  },

  // Admin: Save approval limit
  saveApprovalLimit: async (limit: ApprovalLimit): Promise<ApprovalLimit> => {
    const index = mockApprovalLimits.findIndex(l => l.id === limit.id);
    if (index >= 0) {
      mockApprovalLimits[index] = limit;
    } else {
      mockApprovalLimits.push(limit);
    }
    return limit;
  },

  // Admin: Get auto-posting rules
  getAutoPostingRules: async (): Promise<AutoPostingRule[]> => {
    return mockAutoPostingRules;
  },

  // Admin: Save auto-posting rule
  saveAutoPostingRule: async (rule: AutoPostingRule): Promise<AutoPostingRule> => {
    const index = mockAutoPostingRules.findIndex(r => r.id === rule.id);
    if (index >= 0) {
      mockAutoPostingRules[index] = { ...rule, updatedAt: new Date().toISOString() };
    } else {
      mockAutoPostingRules.push({ ...rule, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    }
    return rule;
  }
};
