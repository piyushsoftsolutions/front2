export type TicketStatus = 'open' | 'in-progress' | 'resolved' | 'closed' | 'on-hold';
export type TicketPriority = 'low' | 'medium' | 'high' | 'critical';
export type TicketCategory = 'bug' | 'feature' | 'support' | 'enhancement' | 'documentation';

export interface TicketComment {
  id: string;
  ticketId: string;
  authorName: string;
  authorRole: 'user' | 'developer' | 'admin';
  comment: string;
  isInternal: boolean;
  createdAt: Date;
  updatedAt?: Date;
}

export interface Ticket {
  id: string;
  ticketNumber: string;
  title: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  
  // User information
  reportedBy: string;
  reportedByEmail: string;
  reportedByPhone?: string;
  
  // Assignment
  assignedTo?: string;
  assignedToEmail?: string;
  
  // Module/Location info
  module: string;
  company?: string;
  division?: string;
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
  closedAt?: Date;
  
  // Additional info
  tags: string[];
  attachments?: string[];
  estimatedHours?: number;
  actualHours?: number;
  
  // Comments
  comments: TicketComment[];
}

export interface TicketFilters {
  status?: TicketStatus[];
  priority?: TicketPriority[];
  category?: TicketCategory[];
  assignedTo?: string;
  module?: string;
  searchQuery?: string;
  dateFrom?: Date;
  dateTo?: Date;
}
