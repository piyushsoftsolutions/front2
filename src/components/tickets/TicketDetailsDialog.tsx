import React, { useState } from 'react';
import { X, Clock, User, Calendar, MessageSquare, Paperclip, Save, AlertCircle } from 'lucide-react';
import { Ticket, TicketStatus, TicketPriority } from '../../types/ticket';
import { TicketStatusBadge } from './TicketStatusBadge';
import { TicketPriorityBadge } from './TicketPriorityBadge';
import { TicketCategoryBadge } from './TicketCategoryBadge';

interface TicketDetailsDialogProps {
  ticket: Ticket;
  onClose: () => void;
  onUpdate: (ticketId: string, updates: Partial<Ticket>) => void;
}

export function TicketDetailsDialog({ ticket, onClose, onUpdate }: TicketDetailsDialogProps) {
  const [status, setStatus] = useState<TicketStatus>(ticket.status);
  const [priority, setPriority] = useState<TicketPriority>(ticket.priority);
  const [assignedTo, setAssignedTo] = useState(ticket.assignedTo || '');
  const [assignedToEmail, setAssignedToEmail] = useState(ticket.assignedToEmail || '');
  const [estimatedHours, setEstimatedHours] = useState(ticket.estimatedHours?.toString() || '');
  const [actualHours, setActualHours] = useState(ticket.actualHours?.toString() || '');
  const [newComment, setNewComment] = useState('');
  const [isInternal, setIsInternal] = useState(false);

  const handleSave = () => {
    const updates: Partial<Ticket> = {
      status,
      priority,
      assignedTo: assignedTo || undefined,
      assignedToEmail: assignedToEmail || undefined,
      estimatedHours: estimatedHours ? parseFloat(estimatedHours) : undefined,
      actualHours: actualHours ? parseFloat(actualHours) : undefined,
      updatedAt: new Date(),
    };

    if (status === 'resolved' && !ticket.resolvedAt) {
      updates.resolvedAt = new Date();
    }
    if (status === 'closed' && !ticket.closedAt) {
      updates.closedAt = new Date();
    }

    onUpdate(ticket.id, updates);
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment = {
      id: `comment-${Date.now()}`,
      ticketId: ticket.id,
      authorName: 'Current Developer', // In real app, get from auth context
      authorRole: 'developer' as const,
      comment: newComment,
      isInternal,
      createdAt: new Date(),
    };

    onUpdate(ticket.id, {
      comments: [...ticket.comments, comment],
      updatedAt: new Date(),
    });

    setNewComment('');
    setIsInternal(false);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getResolutionTime = () => {
    if (!ticket.resolvedAt) return null;
    const diff = new Date(ticket.resolvedAt).getTime() - new Date(ticket.createdAt).getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    return days > 0 ? `${days}d ${hours % 24}h` : `${hours}h`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-600 text-white p-6 flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-sm opacity-90">#{ticket.ticketNumber}</span>
              <TicketStatusBadge status={status} />
              <TicketPriorityBadge priority={priority} />
              <TicketCategoryBadge category={ticket.category} />
            </div>
            <h2 className="text-xl mb-1">{ticket.title}</h2>
            <div className="text-sm opacity-90">
              <span className="mr-4">Module: {ticket.module}</span>
              {ticket.company && <span className="mr-4">Company: {ticket.company}</span>}
              {ticket.division && <span>Division: {ticket.division}</span>}
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-3 gap-6 p-6">
            {/* Left Column - Details */}
            <div className="col-span-2 space-y-6">
              {/* Description */}
              <div>
                <h3 className="text-sm text-gray-500 mb-2">Description</h3>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <p className="text-gray-700 whitespace-pre-wrap">{ticket.description}</p>
                </div>
              </div>

              {/* Comments */}
              <div>
                <h3 className="text-sm text-gray-500 mb-3 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Comments ({ticket.comments.length})
                </h3>
                <div className="space-y-3 mb-4">
                  {ticket.comments.map((comment) => (
                    <div
                      key={comment.id}
                      className={`p-4 rounded-lg border ${
                        comment.isInternal
                          ? 'bg-yellow-50 border-yellow-200'
                          : 'bg-white border-gray-200'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{comment.authorName}</span>
                          <span
                            className={`text-xs px-2 py-0.5 rounded ${
                              comment.authorRole === 'developer'
                                ? 'bg-blue-100 text-blue-700'
                                : comment.authorRole === 'admin'
                                ? 'bg-purple-100 text-purple-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {comment.authorRole}
                          </span>
                          {comment.isInternal && (
                            <span className="text-xs px-2 py-0.5 rounded bg-yellow-100 text-yellow-700">
                              Internal
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-gray-500">
                          {formatDate(comment.createdAt)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 whitespace-pre-wrap">{comment.comment}</p>
                    </div>
                  ))}
                </div>

                {/* Add Comment */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    className="w-full p-3 border border-gray-300 rounded-lg mb-3 resize-none focus:outline-none focus:ring-2 focus:ring-orange-500"
                    rows={3}
                  />
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isInternal}
                        onChange={(e) => setIsInternal(e.target.checked)}
                        className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                      />
                      Internal Note (Not visible to user)
                    </label>
                    <button
                      onClick={handleAddComment}
                      disabled={!newComment.trim()}
                      className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
                    >
                      Add Comment
                    </button>
                  </div>
                </div>
              </div>

              {/* Attachments */}
              {ticket.attachments && ticket.attachments.length > 0 && (
                <div>
                  <h3 className="text-sm text-gray-500 mb-3 flex items-center gap-2">
                    <Paperclip className="w-4 h-4" />
                    Attachments ({ticket.attachments.length})
                  </h3>
                  <div className="space-y-2">
                    {ticket.attachments.map((attachment, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg border border-gray-200"
                      >
                        <Paperclip className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-700">{attachment}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Management */}
            <div className="space-y-6">
              {/* Reporter Info */}
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <h3 className="text-sm text-gray-500 mb-3 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Reported By
                </h3>
                <div className="space-y-1 text-sm">
                  <p className="text-gray-900">{ticket.reportedBy}</p>
                  <p className="text-gray-600">{ticket.reportedByEmail}</p>
                  {ticket.reportedByPhone && (
                    <p className="text-gray-600">{ticket.reportedByPhone}</p>
                  )}
                </div>
              </div>

              {/* Status Management */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as TicketStatus)}
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="open">Open</option>
                  <option value="in-progress">In Progress</option>
                  <option value="on-hold">On Hold</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              {/* Priority */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as TicketPriority)}
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>

              {/* Assignment */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Assigned To</label>
                <input
                  type="text"
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                  placeholder="Developer name"
                  className="w-full p-2.5 border border-gray-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="email"
                  value={assignedToEmail}
                  onChange={(e) => setAssignedToEmail(e.target.value)}
                  placeholder="developer@email.com"
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              {/* Time Tracking */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">Time Tracking (Hours)</label>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <input
                      type="number"
                      value={estimatedHours}
                      onChange={(e) => setEstimatedHours(e.target.value)}
                      placeholder="Estimated"
                      step="0.5"
                      min="0"
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    <span className="text-xs text-gray-500 mt-1 block">Estimated</span>
                  </div>
                  <div>
                    <input
                      type="number"
                      value={actualHours}
                      onChange={(e) => setActualHours(e.target.value)}
                      placeholder="Actual"
                      step="0.5"
                      min="0"
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    <span className="text-xs text-gray-500 mt-1 block">Actual</span>
                  </div>
                </div>
              </div>

              {/* Timestamps */}
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 text-sm space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Created: {formatDate(ticket.createdAt)}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>Updated: {formatDate(ticket.updatedAt)}</span>
                </div>
                {ticket.resolvedAt && (
                  <div className="flex items-center gap-2 text-green-600">
                    <AlertCircle className="w-4 h-4" />
                    <span>Resolved: {formatDate(ticket.resolvedAt)}</span>
                    {getResolutionTime() && (
                      <span className="text-xs">({getResolutionTime()})</span>
                    )}
                  </div>
                )}
              </div>

              {/* Tags */}
              {ticket.tags.length > 0 && (
                <div>
                  <h3 className="text-sm text-gray-500 mb-2">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {ticket.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs border border-gray-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 bg-gray-50 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
