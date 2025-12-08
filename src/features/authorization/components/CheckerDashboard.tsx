/**
 * Checker Dashboard - Review and manage pending approvals
 */

import { useState, useEffect } from 'react';
import { toast } from 'sonner@2.0.3';
import { 
  CheckSquare, 
  AlertTriangle,
  TrendingUp,
  Clock,
  Filter,
  Search,
  Eye
} from 'lucide-react';
import { TraditionalCard } from '../../../components/TraditionalCard';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Badge } from '../../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { authorizationApi } from '../api/authorizationApi';
import { AuthorizationRequest, AuthorizationStats, RiskLevel } from '../types/authorizationTypes';
import { CheckerApprovalModal } from './CheckerApprovalModal';
import { formatCurrency } from '../../../utils/formatters';

export function CheckerDashboard() {
  const [requests, setRequests] = useState<AuthorizationRequest[]>([]);
  const [stats, setStats] = useState<AuthorizationStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<AuthorizationRequest | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Filters
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedRisk, setSelectedRisk] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [pendingRequests, statistics] = await Promise.all([
        authorizationApi.getPendingApprovals(),
        authorizationApi.getStatistics()
      ]);
      setRequests(pendingRequests);
      setStats(statistics);
    } catch (error: any) {
      toast.error('Failed to load dashboard', {
        description: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReviewClick = (request: AuthorizationRequest) => {
    setSelectedRequest(request);
    setModalOpen(true);
  };

  const handleModalClose = (needsRefresh: boolean) => {
    setModalOpen(false);
    setSelectedRequest(null);
    if (needsRefresh) {
      loadData();
    }
  };

  const filteredRequests = requests.filter(req => {
    if (selectedType !== 'all' && req.transactionType !== selectedType) return false;
    if (selectedRisk !== 'all' && req.riskLevel !== selectedRisk) return false;
    if (searchQuery && !req.transactionNumber.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const getRiskColor = (risk: RiskLevel) => {
    switch (risk) {
      case 'low': return 'bg-forest-green/10 text-forest-green border-forest-green/20';
      case 'medium': return 'bg-warm-amber/20 text-warm-amber border-warm-amber/40';
      case 'high': return 'bg-destructive/10 text-destructive border-destructive/20';
    }
  };

  const getDaysSince = (date: string) => {
    const days = Math.floor((Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  const getPriorityBadge = (request: AuthorizationRequest) => {
    const days = getDaysSince(request.submittedAt || request.createdAt);
    if (days > 7 || request.riskLevel === 'high') {
      return <Badge className="bg-destructive text-white">URGENT</Badge>;
    }
    if (days > 3 || request.riskLevel === 'medium') {
      return <Badge className="bg-warm-amber text-white">HIGH</Badge>;
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <TraditionalCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Pending Approval</p>
                <p className="text-3xl text-saffron">{stats.totalPending}</p>
              </div>
              <Clock className="h-12 w-12 text-warm-amber opacity-20" />
            </div>
          </TraditionalCard>

          <TraditionalCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Overdue</p>
                <p className="text-3xl text-destructive">{stats.overdueCount}</p>
              </div>
              <AlertTriangle className="h-12 w-12 text-destructive opacity-20" />
            </div>
          </TraditionalCard>

          <TraditionalCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg. Approval Time</p>
                <p className="text-3xl text-forest-green">
                  {stats.avgApprovalTime.toFixed(1)}h
                </p>
              </div>
              <TrendingUp className="h-12 w-12 text-forest-green opacity-20" />
            </div>
          </TraditionalCard>

          <TraditionalCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Approved Today</p>
                <p className="text-3xl text-royal-blue">{stats.totalApproved}</p>
              </div>
              <CheckSquare className="h-12 w-12 text-royal-blue opacity-20" />
            </div>
          </TraditionalCard>
        </div>
      )}

      {/* Filters */}
      <TraditionalCard 
        title="Pending Approvals"
        icon={<CheckSquare className="h-5 w-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
            <label className="text-sm">Risk Level</label>
            <Select value={selectedRisk} onValueChange={setSelectedRisk}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="low">Low Risk</SelectItem>
                <SelectItem value="medium">Medium Risk</SelectItem>
                <SelectItem value="high">High Risk</SelectItem>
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
      </TraditionalCard>

      {/* Requests List */}
      {loading ? (
        <div className="text-center py-12 text-muted-foreground">
          Loading requests...
        </div>
      ) : filteredRequests.length === 0 ? (
        <div className="text-center py-12">
          <CheckSquare className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No pending approvals</p>
          <p className="text-sm text-muted-foreground mt-2">All caught up! 🎉</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRequests.map((request) => {
            const daysPending = getDaysSince(request.submittedAt || request.createdAt);
            const isOverdue = daysPending > 3;

            return (
              <TraditionalCard 
                key={request.id}
                className={isOverdue ? 'border-destructive/30 bg-destructive/5' : ''}
              >
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="font-medium">{request.transactionNumber}</h3>
                        {getPriorityBadge(request)}
                        <Badge variant="outline" className="capitalize">
                          {request.transactionType.replace('_', ' ')}
                        </Badge>
                        <Badge className={getRiskColor(request.riskLevel)} variant="outline">
                          {request.riskLevel.toUpperCase()} RISK
                        </Badge>
                      </div>
                      <p className="text-2xl text-saffron mb-1">
                        {formatCurrency(request.amount)}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Submitted by <span className="font-medium">{request.makerName}</span>
                        {' '} • {daysPending === 0 ? 'Today' : `${daysPending} day${daysPending > 1 ? 's' : ''} ago`}
                      </p>
                    </div>
                  </div>

                  {/* Maker Comments */}
                  {request.makerComments && (
                    <div className="bg-cream/30 p-3 rounded-lg">
                      <p className="text-sm font-medium mb-1">Maker Comments:</p>
                      <p className="text-sm">{request.makerComments}</p>
                    </div>
                  )}

                  {/* Action Button */}
                  <div className="flex gap-2 pt-2">
                    <Button 
                      className="bg-saffron hover:bg-saffron/90"
                      onClick={() => handleReviewClick(request)}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Review & Decide
                    </Button>
                  </div>
                </div>
              </TraditionalCard>
            );
          })}
        </div>
      )}

      {/* Approval Modal */}
      {selectedRequest && (
        <CheckerApprovalModal
          request={selectedRequest}
          open={modalOpen}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
}
