/**
 * Support Ticket System Types
 * For users to report issues, bugs, feature requests to development team
 */

export type TicketType = 'bug' | 'feature' | 'issue' | 'change_request' | 'question' | 'other';
export type TicketPriority = 'low' | 'medium' | 'high' | 'critical';
export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed' | 'pending';

export interface VoiceRecording {
  id: string;
  blob: Blob;
  url: string;
  duration: number;
  timestamp: string;
  size: number;
}

export interface Screenshot {
  id: string;
  dataUrl: string;
  filename: string;
  timestamp: string;
  size: number;
  width: number;
  height: number;
}

export interface Attachment {
  id: string;
  filename: string;
  url: string;
  type: string;
  size: number;
  uploadedAt: string;
}

export interface TicketComment {
  id: string;
  ticketId: string;
  userId: string;
  userName: string;
  userRole: 'user' | 'developer' | 'admin';
  content: string;
  attachments?: Attachment[];
  createdAt: string;
  isInternal?: boolean; // Only visible to dev team
}

export interface Ticket {
  id: string;
  ticketNumber: string; // e.g., "TKT-001234"
  
  // User info
  userId: string;
  userName: string;
  userEmail: string;
  userPhone?: string;
  
  // Ticket details
  type: TicketType;
  priority: TicketPriority;
  status: TicketStatus;
  subject: string;
  description: string;
  
  // Context
  module?: string; // Which module (Invoice, Expense, etc.)
  url?: string; // Current page URL when ticket was created
  browserInfo?: string;
  deviceInfo?: string;
  
  // Attachments
  screenshots: Screenshot[];
  voiceRecordings: VoiceRecording[];
  attachments: Attachment[];
  
  // Timestamps
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  closedAt?: string;
  
  // Assignment
  assignedTo?: string;
  assignedToName?: string;
  
  // Comments
  comments?: TicketComment[];
  
  // Metadata
  tags?: string[];
  estimatedResolutionTime?: number; // in hours
  actualResolutionTime?: number;
}

export interface TicketFormData {
  type: TicketType;
  priority: TicketPriority;
  subject: string;
  description: string;
  module?: string;
  screenshots: Screenshot[];
  voiceRecordings: VoiceRecording[];
  attachments: File[];
}

export interface TicketStats {
  total: number;
  open: number;
  inProgress: number;
  resolved: number;
  closed: number;
  avgResolutionTime: number; // in hours
  byType: Record<TicketType, number>;
  byPriority: Record<TicketPriority, number>;
}

export interface TicketFilter {
  type?: TicketType[];
  priority?: TicketPriority[];
  status?: TicketStatus[];
  dateFrom?: string;
  dateTo?: string;
  searchQuery?: string;
  assignedTo?: string;
  createdBy?: string;
}
