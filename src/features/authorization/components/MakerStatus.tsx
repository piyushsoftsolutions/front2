/**
 * Maker Status View - View all submitted requests and their status
 */

import { useState, useEffect } from 'react';
import { toast } from 'sonner@2.0.3';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Send,
  Filter,
  Search
} from 'lucide-react';
import { TraditionalCard } from '../../../components/TraditionalCard';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Badge } from '../../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { authorizationApi } from '../api/authorizationApi';
import { AuthorizationRequest, AuthorizationStatus, TransactionType } from '../types/authorizationTypes';
import { formatCurrency } from '../../../utils/formatters';

export function MakerStatus() {
  const [requests, setRequests] = useState<AuthorizationRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      setLoading(true);
      const data = await authorizationApi.getMakerRequests('user-001'); // TODO: Get from auth
      setRequests(data);
    } catch (error: any) {
      toast.error('Failed to load requests', {
        description: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusConfig = (status: AuthorizationStatus) => {
    switch (status) {
      case 'draft':
        return { label: 'Draft', icon: FileText, color: 'bg-gray-100 text-gray-700' };
      case 'submitted':
      case 'pending_approval':
        return { label: 'Pending Approval', icon: Clock, color: 'bg-warm-amber/20 text-warm-amber' };
      case 'approved':
        return { label: 'Approved', icon: CheckCircle, color: 'bg-forest-green/10 text-forest-green' };
      case 'rejected':
        return { label: 'Rejected', icon: XCircle, color: 'bg-destructive/10 text-destructive' };
      case 'sent_back':
        return { label: 'Sent Back', icon: AlertCircle, color: 'bg-royal-blue/20 text-royal-blue' };
      case 'posted':
        return { label: 'Posted', icon: CheckCircle, color: 'bg-forest-green/20 text-forest-green' };
    }
  };

  const filteredRequests = requests.filter(req => {
    if (selectedStatus !== 'all' && req.status !== selectedStatus) return false;
    if (selectedType !== 'all' && req.transactionType !== selectedType) return false;
    if (searchQuery && !req.transactionNumber.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const getDaysSince = (date: string) => {
    const days = Math.floor((Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <TraditionalCard 
        title="My Authorization Requests"
        icon={<Send className="h-5 w-5" />}
      >
        <div className="space-y-4">
          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm">Status</label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="pending_approval">Pending Approval</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="sent_back">Sent Back</SelectItem>
                  <SelectItem value="posted">Posted</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm">Transaction Type</label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="invoice">Invoice</SelectItem>
                  <SelectItem value="purchase">Purchase</SelectItem>
                  <SelectItem value="voucher">Voucher</SelectItem>
                  <SelectItem value="expense">Expense</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Transaction number..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </div>
      </TraditionalCard>

      {/* Requests List */}
      {loading ? (
        <div className="text-center py-12 text-muted-foreground">
          Loading requests...
        </div>
      ) : filteredRequests.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No requests found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRequests.map((request) => {
            const statusConfig = getStatusConfig(request.status);
            const StatusIcon = statusConfig.icon;

            return (
              <TraditionalCard key={request.id}>
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-medium">{request.transactionNumber}</h3>
                        <Badge className={statusConfig.color}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {statusConfig.label}
                        </Badge>
                        <Badge variant="outline" className="capitalize">
                          {request.transactionType.replace('_', ' ')}
                        </Badge>
                      </div>
                      <p className="text-2xl text-saffron">
                        {formatCurrency(request.amount)}
                      </p>
                    </div>
                    <div className="text-right text-sm text-muted-foreground">
                      <div>Submitted {getDaysSince(request.submittedAt || request.createdAt)}</div>
                    </div>
                  </div>

                  {/* Comments */}
                  {request.makerComments && (
                    <div className="bg-cream/30 p-3 rounded-lg">
                      <p className="text-sm"><span className="font-medium">Your Comments:</span> {request.makerComments}</p>
                    </div>
                  )}

                  {/* Checker Response */}
                  {request.checkerComments && (
                    <div className="bg-forest-green/10 p-3 rounded-lg border border-forest-green/20">
                      <p className="text-sm font-medium text-forest-green mb-1">
                        Checker Response ({request.checkerName})
                      </p>
                      <p className="text-sm">{request.checkerComments}</p>
                    </div>
                  )}

                  {/* Rejection Reason */}
                  {request.rejectionReason && (
                    <div className="bg-destructive/10 p-3 rounded-lg border border-destructive/20">
                      <p className="text-sm font-medium text-destructive mb-1">
                        Rejection Reason ({request.checkerName})
                      </p>
                      <p className="text-sm">{request.rejectionReason}</p>
                    </div>
                  )}

                  {/* Send Back Reason */}
                  {request.sendBackReason && (
                    <div className="bg-royal-blue/10 p-3 rounded-lg border border-royal-blue/20">
                      <p className="text-sm font-medium text-royal-blue mb-1">
                        Needs Revision ({request.checkerName})
                      </p>
                      <p className="text-sm">{request.sendBackReason}</p>
                    </div>
                  )}

                  {/* Actions for Sent Back */}
                  {request.status === 'sent_back' && (
                    <div className="flex gap-2 pt-2">
                      <Button 
                        size="sm" 
                        className="bg-saffron hover:bg-saffron/90"
                        onClick={() => toast.info('Resubmit functionality coming soon')}
                      >
                        Revise & Resubmit
                      </Button>
                    </div>
                  )}
                </div>
              </TraditionalCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
