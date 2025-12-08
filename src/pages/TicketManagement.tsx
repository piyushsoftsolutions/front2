import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  SortAsc,
  SortDesc,
  RefreshCw,
  Download,
  Plus,
  Calendar,
  User,
  Tag,
  Clock,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  XCircle,
} from 'lucide-react';
import { Ticket, TicketStatus, TicketPriority, TicketCategory } from '../types/ticket';
import { TicketStatusBadge } from '../components/tickets/TicketStatusBadge';
import { TicketPriorityBadge } from '../components/tickets/TicketPriorityBadge';
import { TicketCategoryBadge } from '../components/tickets/TicketCategoryBadge';
import { TicketDetailsDialog } from '../components/tickets/TicketDetailsDialog';
import { mockTickets } from '../utils/mockTicketData';

export default function TicketManagement() {
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<TicketStatus[]>([]);
  const [priorityFilter, setPriorityFilter] = useState<TicketPriority[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<TicketCategory[]>([]);
  const [assignedToFilter, setAssignedToFilter] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'priority' | 'status'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sort tickets
  const filteredTickets = useMemo(() => {
    let filtered = tickets.filter((ticket) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          ticket.ticketNumber.toLowerCase().includes(query) ||
          ticket.title.toLowerCase().includes(query) ||
          ticket.description.toLowerCase().includes(query) ||
          ticket.reportedBy.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Status filter
      if (statusFilter.length > 0 && !statusFilter.includes(ticket.status)) {
        return false;
      }

      // Priority filter
      if (priorityFilter.length > 0 && !priorityFilter.includes(ticket.priority)) {
        return false;
      }

      // Category filter
      if (categoryFilter.length > 0 && !categoryFilter.includes(ticket.category)) {
        return false;
      }

      // Assigned to filter
      if (assignedToFilter && ticket.assignedTo !== assignedToFilter) {
        return false;
      }

      return true;
    });

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case 'date':
          comparison = new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
          break;
        case 'priority': {
          const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
          comparison = priorityOrder[b.priority] - priorityOrder[a.priority];
          break;
        }
        case 'status': {
          const statusOrder = { open: 1, 'in-progress': 2, 'on-hold': 3, resolved: 4, closed: 5 };
          comparison = statusOrder[a.status] - statusOrder[b.status];
          break;
        }
      }

      return sortOrder === 'asc' ? -comparison : comparison;
    });

    return filtered;
  }, [tickets, searchQuery, statusFilter, priorityFilter, categoryFilter, assignedToFilter, sortBy, sortOrder]);

  // Calculate statistics
  const stats = useMemo(() => {
    const total = tickets.length;
    const open = tickets.filter((t) => t.status === 'open').length;
    const inProgress = tickets.filter((t) => t.status === 'in-progress').length;
    const resolved = tickets.filter((t) => t.status === 'resolved').length;
    const critical = tickets.filter((t) => t.priority === 'critical').length;

    return { total, open, inProgress, resolved, critical };
  }, [tickets]);

  const handleUpdateTicket = (ticketId: string, updates: Partial<Ticket>) => {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === ticketId
          ? { ...ticket, ...updates }
          : ticket
      )
    );
    // Update selected ticket if it's the one being updated
    if (selectedTicket?.id === ticketId) {
      setSelectedTicket((prev) => (prev ? { ...prev, ...updates } : null));
    }
  };

  const toggleFilter = <T,>(filter: T[], value: T, setFilter: React.Dispatch<React.SetStateAction<T[]>>) => {
    setFilter((prev) =>
      prev.includes(value) ? prev.filter((f) => f !== value) : [...prev, value]
    );
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const getUniqueAssignees = () => {
    const assignees = new Set<string>();
    tickets.forEach((ticket) => {
      if (ticket.assignedTo) assignees.add(ticket.assignedTo);
    });
    return Array.from(assignees);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl mb-1">Ticket Management System</h1>
              <p className="text-orange-100 text-sm">
                Developer Portal - Manage and Resolve Support Tickets
              </p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-white text-orange-600 rounded-lg hover:bg-orange-50 transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </button>
              <button className="px-4 py-2 bg-orange-700 text-white rounded-lg hover:bg-orange-800 transition-colors flex items-center gap-2">
                <Plus className="w-4 h-4" />
                New Ticket
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="max-w-7xl mx-auto px-6 -mt-4 mb-6">
        <div className="grid grid-cols-5 gap-4">
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Tickets</p>
                <p className="text-2xl text-gray-900 mt-1">{stats.total}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Open</p>
                <p className="text-2xl text-gray-900 mt-1">{stats.open}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-yellow-500" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">In Progress</p>
                <p className="text-2xl text-gray-900 mt-1">{stats.inProgress}</p>
              </div>
              <Clock className="w-8 h-8 text-orange-500" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Resolved</p>
                <p className="text-2xl text-gray-900 mt-1">{stats.resolved}</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-500" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Critical</p>
                <p className="text-2xl text-gray-900 mt-1">{stats.critical}</p>
              </div>
              <XCircle className="w-8 h-8 text-red-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-8">
        <div className="bg-white rounded-lg shadow-lg">
          {/* Search and Filter Bar */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tickets by number, title, description, or reporter..."
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`px-4 py-2.5 border rounded-lg flex items-center gap-2 transition-colors ${
                  showFilters
                    ? 'bg-orange-600 text-white border-orange-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Filter className="w-4 h-4" />
                Filters
                {(statusFilter.length + priorityFilter.length + categoryFilter.length > 0) && (
                  <span className="bg-white text-orange-600 px-2 py-0.5 rounded-full text-xs">
                    {statusFilter.length + priorityFilter.length + categoryFilter.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
                className="px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                {sortOrder === 'asc' ? <SortAsc className="w-4 h-4" /> : <SortDesc className="w-4 h-4" />}
                Sort
              </button>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'date' | 'priority' | 'status')}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="date">By Date</option>
                <option value="priority">By Priority</option>
                <option value="status">By Status</option>
              </select>
              <button className="p-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <RefreshCw className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Filter Panel */}
            {showFilters && (
              <div className="grid grid-cols-4 gap-6 pt-4 border-t border-gray-200">
                {/* Status Filter */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Status</label>
                  <div className="space-y-2">
                    {(['open', 'in-progress', 'on-hold', 'resolved', 'closed'] as TicketStatus[]).map((status) => (
                      <label key={status} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={statusFilter.includes(status)}
                          onChange={() => toggleFilter(statusFilter, status, setStatusFilter)}
                          className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                        />
                        <TicketStatusBadge status={status} />
                      </label>
                    ))}
                  </div>
                </div>

                {/* Priority Filter */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Priority</label>
                  <div className="space-y-2">
                    {(['critical', 'high', 'medium', 'low'] as TicketPriority[]).map((priority) => (
                      <label key={priority} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={priorityFilter.includes(priority)}
                          onChange={() => toggleFilter(priorityFilter, priority, setPriorityFilter)}
                          className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                        />
                        <TicketPriorityBadge priority={priority} />
                      </label>
                    ))}
                  </div>
                </div>

                {/* Category Filter */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Category</label>
                  <div className="space-y-2">
                    {(['bug', 'feature', 'support', 'enhancement', 'documentation'] as TicketCategory[]).map((category) => (
                      <label key={category} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={categoryFilter.includes(category)}
                          onChange={() => toggleFilter(categoryFilter, category, setCategoryFilter)}
                          className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                        />
                        <TicketCategoryBadge category={category} />
                      </label>
                    ))}
                  </div>
                </div>

                {/* Assigned To Filter */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Assigned To</label>
                  <select
                    value={assignedToFilter}
                    onChange={(e) => setAssignedToFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="">All Developers</option>
                    {getUniqueAssignees().map((assignee) => (
                      <option key={assignee} value={assignee}>
                        {assignee}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => {
                      setStatusFilter([]);
                      setPriorityFilter([]);
                      setCategoryFilter([]);
                      setAssignedToFilter('');
                    }}
                    className="mt-3 text-sm text-orange-600 hover:text-orange-700"
                  >
                    Clear All Filters
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Tickets List */}
          <div className="divide-y divide-gray-200">
            {filteredTickets.length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                <AlertCircle className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p>No tickets found matching your criteria</p>
              </div>
            ) : (
              filteredTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  onClick={() => setSelectedTicket(ticket)}
                  className="p-6 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600">#{ticket.ticketNumber}</span>
                      <TicketStatusBadge status={ticket.status} />
                      <TicketPriorityBadge priority={ticket.priority} />
                      <TicketCategoryBadge category={ticket.category} />
                    </div>
                    <div className="text-sm text-gray-500 flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDate(ticket.createdAt)}
                      </span>
                      {ticket.assignedTo && (
                        <span className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {ticket.assignedTo}
                        </span>
                      )}
                    </div>
                  </div>
                  <h3 className="text-gray-900 mb-2">{ticket.title}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{ticket.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {ticket.reportedBy}
                    </span>
                    <span>•</span>
                    <span>{ticket.module}</span>
                    {ticket.tags.length > 0 && (
                      <>
                        <span>•</span>
                        <span className="flex items-center gap-2">
                          <Tag className="w-4 h-4" />
                          {ticket.tags.slice(0, 3).map((tag, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-gray-100 rounded text-xs">
                              {tag}
                            </span>
                          ))}
                          {ticket.tags.length > 3 && (
                            <span className="text-xs text-gray-400">+{ticket.tags.length - 3}</span>
                          )}
                        </span>
                      </>
                    )}
                    {ticket.comments.length > 0 && (
                      <>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          💬 {ticket.comments.length}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {filteredTickets.length > 0 && (
            <div className="p-4 border-t border-gray-200 bg-gray-50 text-center text-sm text-gray-600">
              Showing {filteredTickets.length} of {tickets.length} tickets
            </div>
          )}
        </div>
      </div>

      {/* Ticket Details Dialog */}
      {selectedTicket && (
        <TicketDetailsDialog
          ticket={selectedTicket}
          onClose={() => setSelectedTicket(null)}
          onUpdate={handleUpdateTicket}
        />
      )}
    </div>
  );
}
