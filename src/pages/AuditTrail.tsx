import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  Calendar,
  Download,
  RefreshCw,
  Eye,
  User,
  FileText,
  Activity,
  ChevronDown,
  ChevronUp,
  Shield,
} from 'lucide-react';
import { AuditTrailEntry, AuditAction, AuditModule } from '../types/audit';
import { AuditActionBadge } from '../components/audit/AuditActionBadge';
import { AuditStatusBadge } from '../components/audit/AuditStatusBadge';
import { AuditDetailsDialog } from '../components/audit/AuditDetailsDialog';
import { mockAuditTrail } from '../utils/mockAuditData';

export default function AuditTrail() {
  const [entries, setEntries] = useState<AuditTrailEntry[]>(mockAuditTrail);
  const [selectedEntry, setSelectedEntry] = useState<AuditTrailEntry | null>(null);
  
  // Filter states
  const [showFilters, setShowFilters] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [userFilter, setUserFilter] = useState('');
  const [moduleFilter, setModuleFilter] = useState<AuditModule | ''>('');
  const [actionFilter, setActionFilter] = useState<AuditAction | ''>('');
  const [voucherIdFilter, setVoucherIdFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<('success' | 'failed' | 'warning')[]>([]);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [companyFilter, setCompanyFilter] = useState('');
  const [divisionFilter, setDivisionFilter] = useState('');

  // Filtered entries
  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      // Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          entry.userName.toLowerCase().includes(query) ||
          entry.userEmail.toLowerCase().includes(query) ||
          entry.description.toLowerCase().includes(query) ||
          entry.voucherNumber?.toLowerCase().includes(query) ||
          entry.voucherId?.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // User filter
      if (userFilter && entry.userName !== userFilter) {
        return false;
      }

      // Module filter
      if (moduleFilter && entry.module !== moduleFilter) {
        return false;
      }

      // Action filter
      if (actionFilter && entry.action !== actionFilter) {
        return false;
      }

      // Voucher ID filter
      if (voucherIdFilter) {
        const voucherQuery = voucherIdFilter.toLowerCase();
        const matchesVoucher =
          entry.voucherId?.toLowerCase().includes(voucherQuery) ||
          entry.voucherNumber?.toLowerCase().includes(voucherQuery);
        if (!matchesVoucher) return false;
      }

      // Status filter
      if (statusFilter.length > 0 && !statusFilter.includes(entry.status)) {
        return false;
      }

      // Date filters
      if (dateFrom) {
        const fromDate = new Date(dateFrom);
        fromDate.setHours(0, 0, 0, 0);
        if (new Date(entry.timestamp) < fromDate) return false;
      }
      if (dateTo) {
        const toDate = new Date(dateTo);
        toDate.setHours(23, 59, 59, 999);
        if (new Date(entry.timestamp) > toDate) return false;
      }

      // Company filter
      if (companyFilter && entry.company !== companyFilter) {
        return false;
      }

      // Division filter
      if (divisionFilter && entry.division !== divisionFilter) {
        return false;
      }

      return true;
    });
  }, [
    entries,
    searchQuery,
    userFilter,
    moduleFilter,
    actionFilter,
    voucherIdFilter,
    statusFilter,
    dateFrom,
    dateTo,
    companyFilter,
    divisionFilter,
  ]);

  // Get unique values for filters
  const uniqueUsers = useMemo(() => {
    const users = new Set<string>();
    entries.forEach((e) => users.add(e.userName));
    return Array.from(users).sort();
  }, [entries]);

  const uniqueCompanies = useMemo(() => {
    const companies = new Set<string>();
    entries.forEach((e) => {
      if (e.company) companies.add(e.company);
    });
    return Array.from(companies).sort();
  }, [entries]);

  const uniqueDivisions = useMemo(() => {
    const divisions = new Set<string>();
    entries.forEach((e) => {
      if (e.division) divisions.add(e.division);
    });
    return Array.from(divisions).sort();
  }, [entries]);

  // Statistics
  const stats = useMemo(() => {
    const total = filteredEntries.length;
    const success = filteredEntries.filter((e) => e.status === 'success').length;
    const failed = filteredEntries.filter((e) => e.status === 'failed').length;
    const warning = filteredEntries.filter((e) => e.status === 'warning').length;
    const uniqueUserCount = new Set(filteredEntries.map((e) => e.userId)).size;

    return { total, success, failed, warning, uniqueUserCount };
  }, [filteredEntries]);

  const formatDateTime = (date: Date) => {
    return new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setUserFilter('');
    setModuleFilter('');
    setActionFilter('');
    setVoucherIdFilter('');
    setStatusFilter([]);
    setDateFrom('');
    setDateTo('');
    setCompanyFilter('');
    setDivisionFilter('');
  };

  const activeFilterCount = [
    searchQuery,
    userFilter,
    moduleFilter,
    actionFilter,
    voucherIdFilter,
    dateFrom,
    dateTo,
    companyFilter,
    divisionFilter,
  ].filter(Boolean).length + statusFilter.length;

  const toggleStatusFilter = (status: 'success' | 'failed' | 'warning') => {
    setStatusFilter((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
  };

  const exportToCSV = () => {
    const headers = [
      'Timestamp',
      'User',
      'Email',
      'Role',
      'Action',
      'Module',
      'Voucher ID',
      'Voucher Number',
      'Description',
      'Company',
      'Division',
      'IP Address',
      'Status',
    ];

    const csvData = filteredEntries.map((entry) => [
      formatDateTime(entry.timestamp),
      entry.userName,
      entry.userEmail,
      entry.userRole,
      entry.action,
      entry.module,
      entry.voucherId || '',
      entry.voucherNumber || '',
      entry.description,
      entry.company || '',
      entry.division || '',
      entry.ipAddress,
      entry.status,
    ]);

    const csv = [headers, ...csvData].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-trail-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl mb-1 flex items-center gap-3">
                <Shield className="w-7 h-7" />
                Audit Trail
              </h1>
              <p className="text-blue-100 text-sm">
                Complete Activity Log - Track All System Operations
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={exportToCSV}
                className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export CSV
              </button>
              <button
                onClick={() => setEntries([...mockAuditTrail])}
                className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="max-w-7xl mx-auto px-6 -mt-4 mb-6">
        <div className="grid grid-cols-5 gap-4">
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Entries</p>
                <p className="text-2xl text-gray-900 mt-1">{stats.total}</p>
              </div>
              <Activity className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Success</p>
                <p className="text-2xl text-gray-900 mt-1">{stats.success}</p>
              </div>
              <div className="text-green-500 text-2xl">✓</div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Failed</p>
                <p className="text-2xl text-gray-900 mt-1">{stats.failed}</p>
              </div>
              <div className="text-red-500 text-2xl">✗</div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Warning</p>
                <p className="text-2xl text-gray-900 mt-1">{stats.warning}</p>
              </div>
              <div className="text-yellow-500 text-2xl">⚠</div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Unique Users</p>
                <p className="text-2xl text-gray-900 mt-1">{stats.uniqueUserCount}</p>
              </div>
              <User className="w-8 h-8 text-purple-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-8">
        <div className="bg-white rounded-lg shadow-lg">
          {/* Search Bar */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by user, description, voucher number..."
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`px-4 py-2.5 border rounded-lg flex items-center gap-2 transition-colors ${
                  showFilters
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Filter className="w-4 h-4" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="bg-white text-blue-600 px-2 py-0.5 rounded-full text-xs">
                    {activeFilterCount}
                  </span>
                )}
                {showFilters ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="p-6 border-b border-gray-200 bg-gray-50">
              <div className="grid grid-cols-4 gap-4 mb-4">
                {/* User Filter */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    User
                  </label>
                  <select
                    value={userFilter}
                    onChange={(e) => setUserFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Users</option>
                    {uniqueUsers.map((user) => (
                      <option key={user} value={user}>
                        {user}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Module Filter */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Module
                  </label>
                  <select
                    value={moduleFilter}
                    onChange={(e) => setModuleFilter(e.target.value as AuditModule | '')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Modules</option>
                    <option value="Sales Invoice">Sales Invoice</option>
                    <option value="Purchase Invoice">Purchase Invoice</option>
                    <option value="Sales Order">Sales Order</option>
                    <option value="Purchase Order">Purchase Order</option>
                    <option value="Payment Voucher">Payment Voucher</option>
                    <option value="Receipt Voucher">Receipt Voucher</option>
                    <option value="Journal Voucher">Journal Voucher</option>
                    <option value="Contra Voucher">Contra Voucher</option>
                    <option value="Customer Master">Customer Master</option>
                    <option value="Supplier Master">Supplier Master</option>
                    <option value="Item Master">Item Master</option>
                    <option value="Ledger Master">Ledger Master</option>
                    <option value="Garment Production">Garment Production</option>
                    <option value="Reports">Reports</option>
                    <option value="User Management">User Management</option>
                    <option value="Settings">Settings</option>
                  </select>
                </div>

                {/* Voucher ID Filter */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Voucher ID/Number
                  </label>
                  <input
                    type="text"
                    value={voucherIdFilter}
                    onChange={(e) => setVoucherIdFilter(e.target.value)}
                    placeholder="Enter voucher ID or number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Action Filter */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    Action
                  </label>
                  <select
                    value={actionFilter}
                    onChange={(e) => setActionFilter(e.target.value as AuditAction | '')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Actions</option>
                    <option value="create">Create</option>
                    <option value="update">Update</option>
                    <option value="delete">Delete</option>
                    <option value="view">View</option>
                    <option value="print">Print</option>
                    <option value="export">Export</option>
                    <option value="approve">Approve</option>
                    <option value="reject">Reject</option>
                    <option value="cancel">Cancel</option>
                    <option value="login">Login</option>
                    <option value="logout">Logout</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {/* Date From */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Date From
                  </label>
                  <input
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Date To */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Date To
                  </label>
                  <input
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Company Filter */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Company</label>
                  <select
                    value={companyFilter}
                    onChange={(e) => setCompanyFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Companies</option>
                    {uniqueCompanies.map((company) => (
                      <option key={company} value={company}>
                        {company}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Division Filter */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Division</label>
                  <select
                    value={divisionFilter}
                    onChange={(e) => setDivisionFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Divisions</option>
                    {uniqueDivisions.map((division) => (
                      <option key={division} value={division}>
                        {division}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Status Filter */}
              <div className="mt-4">
                <label className="block text-sm text-gray-700 mb-2">Status</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={statusFilter.includes('success')}
                      onChange={() => toggleStatusFilter('success')}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <AuditStatusBadge status="success" />
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={statusFilter.includes('failed')}
                      onChange={() => toggleStatusFilter('failed')}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <AuditStatusBadge status="failed" />
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={statusFilter.includes('warning')}
                      onChange={() => toggleStatusFilter('warning')}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <AuditStatusBadge status="warning" />
                  </label>
                </div>
              </div>

              {/* Clear Filters */}
              {activeFilterCount > 0 && (
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={clearAllFilters}
                    className="text-sm text-blue-600 hover:text-blue-700 hover:underline"
                  >
                    Clear All Filters ({activeFilterCount})
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Audit Entries Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">Timestamp</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">User</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">Action</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">Module</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">Voucher</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">Description</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">Status</th>
                  <th className="px-6 py-3 text-center text-xs text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredEntries.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-gray-500">
                      <Activity className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                      <p>No audit entries found matching your criteria</p>
                    </td>
                  </tr>
                ) : (
                  filteredEntries.map((entry) => (
                    <tr key={entry.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatDateTime(entry.timestamp)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{entry.userName}</div>
                        <div className="text-xs text-gray-500">{entry.userRole}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <AuditActionBadge action={entry.action} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {entry.module}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {entry.voucherNumber ? (
                          <div>
                            <div className="text-sm text-gray-900">{entry.voucherNumber}</div>
                            <div className="text-xs text-gray-500 font-mono">{entry.voucherId}</div>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700 max-w-xs truncate">
                        {entry.description}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <AuditStatusBadge status={entry.status} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <button
                          onClick={() => setSelectedEntry(entry)}
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          {filteredEntries.length > 0 && (
            <div className="p-4 border-t border-gray-200 bg-gray-50 text-center text-sm text-gray-600">
              Showing {filteredEntries.length} of {entries.length} entries
            </div>
          )}
        </div>
      </div>

      {/* Details Dialog */}
      {selectedEntry && (
        <AuditDetailsDialog
          entry={selectedEntry}
          onClose={() => setSelectedEntry(null)}
        />
      )}
    </div>
  );
}
