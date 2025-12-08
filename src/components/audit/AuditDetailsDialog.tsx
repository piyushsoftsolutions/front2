import React from 'react';
import { X, Calendar, User, Monitor, Globe, Shield, FileText, Activity } from 'lucide-react';
import { AuditTrailEntry } from '../../types/audit';
import { AuditActionBadge } from './AuditActionBadge';
import { AuditStatusBadge } from './AuditStatusBadge';

interface AuditDetailsDialogProps {
  entry: AuditTrailEntry;
  onClose: () => void;
}

export function AuditDetailsDialog({ entry, onClose }: AuditDetailsDialogProps) {
  const formatDateTime = (date: Date) => {
    return new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const formatValue = (value: string | number | boolean | null) => {
    if (value === null || value === undefined) return '-';
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    return String(value);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <AuditStatusBadge status={entry.status} />
              <AuditActionBadge action={entry.action} />
            </div>
            <h2 className="text-xl mb-1">Audit Trail Details</h2>
            <p className="text-sm opacity-90">{entry.module}</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-6">
              {/* User Information */}
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <h3 className="text-sm text-gray-700 mb-3 flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-600" />
                  User Information
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Name:</span>
                    <span className="text-gray-900">{entry.userName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Email:</span>
                    <span className="text-gray-900">{entry.userEmail}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Role:</span>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">
                      {entry.userRole}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">User ID:</span>
                    <span className="text-gray-900 font-mono text-xs">{entry.userId}</span>
                  </div>
                </div>
              </div>

              {/* Document Information */}
              {entry.voucherId && (
                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <h3 className="text-sm text-gray-700 mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-green-600" />
                    Document Information
                  </h3>
                  <div className="space-y-2 text-sm">
                    {entry.voucherNumber && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Voucher No:</span>
                        <span className="text-gray-900">{entry.voucherNumber}</span>
                      </div>
                    )}
                    {entry.voucherType && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Type:</span>
                        <span className="text-gray-900">{entry.voucherType}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-600">Voucher ID:</span>
                      <span className="text-gray-900 font-mono text-xs">{entry.voucherId}</span>
                    </div>
                    {entry.recordId && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Record ID:</span>
                        <span className="text-gray-900 font-mono text-xs">{entry.recordId}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Location Information */}
              {(entry.company || entry.division) && (
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                  <h3 className="text-sm text-gray-700 mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-purple-600" />
                    Location Information
                  </h3>
                  <div className="space-y-2 text-sm">
                    {entry.company && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Company:</span>
                        <span className="text-gray-900">{entry.company}</span>
                      </div>
                    )}
                    {entry.division && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Division:</span>
                        <span className="text-gray-900">{entry.division}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Session Information */}
              <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                <h3 className="text-sm text-gray-700 mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-orange-600" />
                  Session Information
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Timestamp:</span>
                    <span className="text-gray-900">{formatDateTime(entry.timestamp)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">IP Address:</span>
                    <span className="text-gray-900 font-mono text-xs">{entry.ipAddress}</span>
                  </div>
                  {entry.sessionId && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Session ID:</span>
                      <span className="text-gray-900 font-mono text-xs">
                        {entry.sessionId.substring(0, 16)}...
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Device Information */}
              {(entry.deviceInfo || entry.browserInfo) && (
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="text-sm text-gray-700 mb-3 flex items-center gap-2">
                    <Monitor className="w-4 h-4 text-gray-600" />
                    Device Information
                  </h3>
                  <div className="space-y-2 text-sm">
                    {entry.deviceInfo && (
                      <div>
                        <span className="text-gray-600 block mb-1">Device:</span>
                        <span className="text-gray-900 text-xs">{entry.deviceInfo}</span>
                      </div>
                    )}
                    {entry.browserInfo && (
                      <div>
                        <span className="text-gray-600 block mb-1">Browser:</span>
                        <span className="text-gray-900 text-xs">{entry.browserInfo}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Error Information */}
              {entry.status === 'failed' && entry.errorMessage && (
                <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                  <h3 className="text-sm text-red-700 mb-2 flex items-center gap-2">
                    <X className="w-4 h-4" />
                    Error Details
                  </h3>
                  <p className="text-sm text-red-600">{entry.errorMessage}</p>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="mt-6">
            <h3 className="text-sm text-gray-700 mb-2">Description</h3>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-700">{entry.description}</p>
            </div>
          </div>

          {/* Changes */}
          {entry.changes && entry.changes.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm text-gray-700 mb-3 flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Changes Made ({entry.changes.length})
              </h3>
              <div className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs text-gray-600">Field</th>
                      <th className="px-4 py-2 text-left text-xs text-gray-600">Old Value</th>
                      <th className="px-4 py-2 text-left text-xs text-gray-600">New Value</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {entry.changes.map((change, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900">{change.field}</td>
                        <td className="px-4 py-3 text-sm">
                          <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs">
                            {formatValue(change.oldValue)}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                            {formatValue(change.newValue)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
