/**
 * Audit Log - Complete history of all authorization actions
 */

import { useState, useEffect } from 'react';
import { toast } from 'sonner@2.0.3';
import { 
  History, 
  Filter,
  Search,
  Download,
  User,
  Clock,
  FileText
} from 'lucide-react';
import { TraditionalCard } from '../../../components/TraditionalCard';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Badge } from '../../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { authorizationApi } from '../api/authorizationApi';
import { AuditLogEntry } from '../types/authorizationTypes';

export function AuditLog() {
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAction, setSelectedAction] = useState<string>('all');

  useEffect(() => {
    loadAuditLog();
  }, []);

  const loadAuditLog = async () => {
    try {
      setLoading(true);
      const data = await authorizationApi.getAuditLog();
      setLogs(data);
    } catch (error: any) {
      toast.error('Failed to load audit log', {
        description: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  const getActionConfig = (action: AuditLogEntry['action']) => {
    switch (action) {
      case 'created':
        return { label: 'Created', color: 'bg-gray-100 text-gray-700' };
      case 'submitted':
        return { label: 'Submitted', color: 'bg-royal-blue/20 text-royal-blue' };
      case 'approved':
        return { label: 'Approved', color: 'bg-forest-green/10 text-forest-green' };
      case 'rejected':
        return { label: 'Rejected', color: 'bg-destructive/10 text-destructive' };
      case 'sent_back':
        return { label: 'Sent Back', color: 'bg-warm-amber/20 text-warm-amber' };
      case 'posted':
        return { label: 'Posted', color: 'bg-forest-green/20 text-forest-green' };
      case 'modified':
        return { label: 'Modified', color: 'bg-gray-100 text-gray-700' };
    }
  };

  const filteredLogs = logs.filter(log => {
    if (selectedAction !== 'all' && log.action !== selectedAction) return false;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        log.transactionNumber.toLowerCase().includes(query) ||
        log.performedByName.toLowerCase().includes(query) ||
        log.comments?.toLowerCase().includes(query)
      );
    }
    return true;
  });

  const handleExport = () => {
    toast.info('Export functionality coming soon');
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <TraditionalCard 
        title="Authorization Audit Log"
        icon={<History className="h-5 w-5" />}
      >
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Complete audit trail of all authorization actions for compliance and tracking
          </p>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm">Action Type</label>
              <Select value={selectedAction} onValueChange={setSelectedAction}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Actions</SelectItem>
                  <SelectItem value="created">Created</SelectItem>
                  <SelectItem value="submitted">Submitted</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="sent_back">Sent Back</SelectItem>
                  <SelectItem value="posted">Posted</SelectItem>
                  <SelectItem value="modified">Modified</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm">Search</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by transaction, user, or comments..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button 
                  variant="outline"
                  onClick={handleExport}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </div>
        </div>
      </TraditionalCard>

      {/* Audit Log Entries */}
      {loading ? (
        <div className="text-center py-12 text-muted-foreground">
          Loading audit log...
        </div>
      ) : filteredLogs.length === 0 ? (
        <div className="text-center py-12">
          <History className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No audit entries found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredLogs.map((log) => {
            const actionConfig = getActionConfig(log.action);

            return (
              <TraditionalCard key={log.id} className="hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  {/* Timeline Dot */}
                  <div className="flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full ${actionConfig.color}`} />
                    <div className="w-0.5 h-full bg-border mt-2" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3 flex-wrap">
                        <Badge className={actionConfig.color}>
                          {actionConfig.label}
                        </Badge>
                        <span className="font-medium">{log.transactionNumber}</span>
                        <Badge variant="outline" className="capitalize">
                          {log.transactionType.replace('_', ' ')}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {formatTimestamp(log.timestamp)}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <User className="h-3 w-3" />
                      <span>{log.performedByName}</span>
                      <Badge variant="outline" className="text-xs capitalize">
                        {log.performedByRole}
                      </Badge>
                    </div>

                    {/* Status Change */}
                    {log.oldStatus && log.newStatus && (
                      <div className="text-sm text-muted-foreground mb-2">
                        Status changed: 
                        <span className="font-medium ml-1 capitalize">{log.oldStatus}</span>
                        <span className="mx-1">→</span>
                        <span className="font-medium capitalize">{log.newStatus}</span>
                      </div>
                    )}

                    {/* Comments */}
                    {log.comments && (
                      <div className="bg-cream/30 p-3 rounded-lg text-sm mt-2">
                        <FileText className="h-3 w-3 inline mr-1 text-muted-foreground" />
                        {log.comments}
                      </div>
                    )}

                    {/* IP Address */}
                    {log.ipAddress && (
                      <div className="text-xs text-muted-foreground mt-2">
                        IP: {log.ipAddress}
                      </div>
                    )}
                  </div>
                </div>
              </TraditionalCard>
            );
          })}
        </div>
      )}

      {/* Summary */}
      {!loading && filteredLogs.length > 0 && (
        <TraditionalCard>
          <div className="text-center text-sm text-muted-foreground">
            Showing {filteredLogs.length} audit entries
            {searchQuery || selectedAction !== 'all' ? ' (filtered)' : ''}
          </div>
        </TraditionalCard>
      )}
    </div>
  );
}
